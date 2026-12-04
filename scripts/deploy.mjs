import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const ROOT_DIR = process.cwd();
const OUT_DIR = path.join(ROOT_DIR, "out");
const ENV_DEPLOY_PATH = path.join(ROOT_DIR, ".env.deploy");

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex === -1) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

function resolveKeyPath(rawPath) {
  if (rawPath.startsWith("~/") || rawPath.startsWith("~\\")) {
    return path.join(os.homedir(), rawPath.slice(2));
  }
  return path.resolve(ROOT_DIR, rawPath);
}

function resolveRemoteDir(rawDir) {
  if (!/^[a-zA-Z0-9_./~-]+$/.test(rawDir)) {
    throw new Error(`Invalid DEPLOY_DIR value: ${rawDir}`);
  }
  if (rawDir === "~" || rawDir === "~/") return "$HOME";
  if (rawDir.startsWith("~/")) return `$HOME/${rawDir.slice(2)}`;
  if (rawDir.startsWith("/")) return rawDir;
  return `$HOME/${rawDir}`;
}

function main() {
  loadEnvFile(ENV_DEPLOY_PATH);

  const sshHost = process.env.SSH_HOST?.trim();
  const sshUser = process.env.SSH_USER?.trim();
  const sshPort = process.env.SSH_PORT?.trim() || "22";
  const rawKeyPath = process.env.SSH_KEY_PATH?.trim() || "~/.ssh/gitlab-deploy";
  const rawDeployDir = process.env.DEPLOY_DIR?.trim() || "public_html";
  const skipBuild = process.argv.includes("--skip-build");

  if (!sshHost || !sshUser) {
    console.error(
      "Missing SSH_HOST or SSH_USER. Create .env.deploy from .env.deploy.example and fill in your cPanel SSH details."
    );
    process.exit(1);
  }

  const sshKeyPath = resolveKeyPath(rawKeyPath);
  if (!fs.existsSync(sshKeyPath)) {
    console.error(`SSH private key not found at: ${sshKeyPath}`);
    process.exit(1);
  }

  const remoteTargetDir = resolveRemoteDir(rawDeployDir);

  if (!skipBuild) {
    console.log("1/4 Building static export (npm run build:export)...");
    const buildRes = spawnSync("npm run build:export", {
      cwd: ROOT_DIR,
      shell: true,
      stdio: "inherit",
    });
    if (buildRes.status !== 0) {
      process.exit(buildRes.status || 1);
    }
  }

  if (
    !fs.existsSync(path.join(OUT_DIR, "index.html")) ||
    !fs.existsSync(path.join(OUT_DIR, ".htaccess"))
  ) {
    console.error(
      "Build output in out/ is missing index.html or .htaccess. Aborting deploy."
    );
    process.exit(1);
  }

  const archiveName = `luciddream-deploy-${Date.now()}.tar.gz`;
  const localArchive = path.join(os.tmpdir(), archiveName);
  const remoteArchive = `~/${archiveName}`;
  const target = `${sshUser}@${sshHost}`;

  try {
    console.log("2/4 Packaging out/ (including .htaccess)...");
    execFileSync("tar", ["-czf", localArchive, "-C", OUT_DIR, "."], {
      stdio: "inherit",
    });

    console.log(`3/4 Uploading archive to ${target}...`);
    execFileSync(
      "scp",
      [
        "-i",
        sshKeyPath,
        "-P",
        sshPort,
        "-o",
        "StrictHostKeyChecking=accept-new",
        localArchive,
        `${target}:${remoteArchive}`,
      ],
      { stdio: "inherit" }
    );

    console.log(`4/4 Replacing files in ${rawDeployDir} (preserving .well-known & cgi-bin)...`);
    const remoteCmd = [
      "set -eu",
      `TARGET_DIR="${remoteTargetDir}"`,
      `ARCHIVE="$HOME/${archiveName}"`,
      `STAGE_DIR="$HOME/.deploy_staging_$$"`,
      'mkdir -p "$STAGE_DIR" "$TARGET_DIR"',
      'if ! tar -xzf "$ARCHIVE" -C "$STAGE_DIR" || [ ! -f "$STAGE_DIR/index.html" ] || [ ! -f "$STAGE_DIR/.htaccess" ]; then rm -f "$ARCHIVE"; rm -rf "$STAGE_DIR"; echo "ERROR: Staging verification failed." >&2; exit 1; fi',
      'rm -f "$ARCHIVE"',
      'find "$TARGET_DIR" -mindepth 1 -maxdepth 1 ! -name ".well-known" ! -name "cgi-bin" -exec rm -rf {} +',
      'cp -a "$STAGE_DIR"/. "$TARGET_DIR"/',
      'rm -rf "$STAGE_DIR"',
      'echo "Deploy complete: $TARGET_DIR updated cleanly."',
    ].join("; ");

    execFileSync(
      "ssh",
      [
        "-i",
        sshKeyPath,
        "-p",
        sshPort,
        "-o",
        "StrictHostKeyChecking=accept-new",
        target,
        remoteCmd,
      ],
      { stdio: "inherit" }
    );
  } finally {
    if (fs.existsSync(localArchive)) {
      fs.rmSync(localArchive, { force: true });
    }
  }
}

main();
