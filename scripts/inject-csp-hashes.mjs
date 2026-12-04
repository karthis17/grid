import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const OUT_DIR = path.resolve("out");
const HTACCESS_PATH = path.join(OUT_DIR, ".htaccess");

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkHtml(full));
    } else if (entry.name.endsWith(".html")) {
      results.push(full);
    }
  }
  return results;
}

function collectScriptHashes(htmlFiles) {
  const hashes = new Set();
  const scriptRegex =
    /<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/gi;

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, "utf8");
    let match;
    while ((match = scriptRegex.exec(html)) !== null) {
      const content = match[1];
      if (!content) continue;
      const hash = crypto.createHash("sha256").update(content).digest("base64");
      hashes.add(`'sha256-${hash}'`);
    }
  }
  return [...hashes];
}

function main() {
  if (!fs.existsSync(HTACCESS_PATH)) {
    console.warn("out/.htaccess not found; skipping CSP hash injection.");
    return;
  }

  const htmlFiles = walkHtml(OUT_DIR);
  const hashes = collectScriptHashes(htmlFiles);

  if (hashes.length === 0) {
    console.warn("No inline scripts found in out/; leaving CSP unchanged.");
    return;
  }

  const htaccess = fs.readFileSync(HTACCESS_PATH, "utf8");
  const updated = htaccess.replace(
    /script-src 'self' 'unsafe-inline'/,
    `script-src 'self' ${hashes.join(" ")}`
  );

  if (updated === htaccess) {
    console.warn("Could not find script-src 'self' 'unsafe-inline' in out/.htaccess.");
    return;
  }

  fs.writeFileSync(HTACCESS_PATH, updated, "utf8");
  console.log(
    `Injected ${hashes.length} SHA-256 script hashes into out/.htaccess (removed 'unsafe-inline' from script-src).`
  );
}

main();
