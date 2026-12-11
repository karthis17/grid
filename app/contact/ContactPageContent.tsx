"use client";

import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/min";
import { useRef, useState, type FormEvent } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Locale } from "@/lib/i18n/types";

const studioEmail = "info@luciddream.co.in";
const leadsEndpoint =
  process.env.NEXT_PUBLIC_CONTACT_SCRIPT_URL?.trim() ||
  "https://script.google.com/macros/s/AKfycbxgtlI8ZeQuEIaJHyarg5B8bJJJmuDBRPFBhOK8ZXpqvTG8Mq9fgCfQhwD2W0w6EMZA/exec";
const fieldClass =
  "w-full min-w-0 rounded-sm border border-black/15 bg-white/60 px-4 py-3.5 text-base placeholder:text-black/60 focus:border-black focus:outline-none";
const defaultCountry = "IN";

export type CountryOption = {
  code: CountryCode;
  dialCode: string;
  flag: string;
  name: string;
};

export default function ContactPageContent({
  countriesByLocale,
}: {
  countriesByLocale: Record<Locale, CountryOption[]>;
}) {
  const { t, locale } = useLanguage();
  const copy = t.contact;
  const submissionId = useRef<string | null>(null);
  const [status, setStatus] = useState<"idle" | "pending" | "saved" | "error">("idle");
  const [country, setCountry] = useState<CountryCode>(defaultCountry);
  const countryOptions = countriesByLocale[locale];
  const selectedCountry = countryOptions.find((option) => option.code === country)!;

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "pending") return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const phoneInput = String(fields.get("phone") ?? "").trim();
    const phone = phoneInput
      ? parsePhoneNumberFromString(phoneInput, { defaultCountry: country, extract: false })?.number
        ?? (phoneInput.startsWith("+") ? phoneInput : `${selectedCountry.dialCode} ${phoneInput}`)
      : "";
    const message = String(fields.get("message") ?? "").trim();
    try {
      submissionId.current ??= crypto.randomUUID();
      setStatus("pending");
      const response = await fetch(leadsEndpoint, {
        method: "POST",
        body: new URLSearchParams({
          submissionId: submissionId.current,
          name,
          email,
          phone,
          message,
          website: String(fields.get("website") ?? ""),
        }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok || (await response.json()).ok !== true) {
        throw new Error("Lead was not confirmed");
      }
      form.reset();
      setCountry(defaultCountry);
      submissionId.current = null;
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <section aria-labelledby="contact-title" className="bg-[#17170f] px-5 pt-28 pb-8 text-white sm:px-8 sm:pt-32 md:px-10 lg:px-16">
        <h1 id="contact-title" className="flex items-baseline gap-4 text-[calc(clamp(2.5rem,7vw,7rem)*var(--heading-scale,1))] leading-none font-bold tracking-tight">
          {t.nav.contact}
          <svg
            aria-hidden="true"
            className="size-[0.55em] shrink-0 self-center text-[#d8ff3e]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path d="M4 4 20 20M20 8v12H8" />
          </svg>
        </h1>
      </section>

      <section className="grid grid-cols-1 gap-x-12 gap-y-8 px-5 py-10 sm:px-8 md:px-10 lg:grid-cols-2 lg:gap-y-14 lg:px-16 lg:py-14">
        <p className="max-w-xl text-lg leading-relaxed sm:text-xl lg:col-start-1 lg:row-start-1">
          {copy.intro}
        </p>
        <a
          href={`mailto:${studioEmail}`}
          className="w-fit text-2xl font-bold tracking-tight break-all underline-offset-4 hover:underline sm:text-3xl xl:text-4xl lg:col-start-2 lg:row-start-1"
        >
          {studioEmail}
        </a>

        <form
          onSubmit={submitEnquiry}
          onChange={() => {
            submissionId.current = null;
            if (status !== "idle") setStatus("idle");
          }}
          aria-labelledby="contact-title"
          className="grid min-w-0 items-start gap-3 lg:col-start-2 lg:row-start-2"
        >
          <fieldset disabled={status === "pending"} className="grid min-w-0 gap-3 disabled:opacity-70">
            <div hidden>
              <input name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input name="name" autoComplete="name" aria-label={copy.name} placeholder={copy.name} required maxLength={120} className={fieldClass} />
              <input name="email" type="email" autoComplete="email" aria-label={copy.email} placeholder={copy.email} required maxLength={254} className={fieldClass} />
            </div>
            <div className="flex rounded-sm border border-black/15 bg-white/60 focus-within:border-black">
              <div className="relative flex shrink-0 items-center border-e border-black/15">
                <span aria-hidden="true" className="pointer-events-none flex items-center gap-2 px-3 text-sm tabular-nums">
                  <span className="text-base">{selectedCountry.flag}</span>
                  <span>{selectedCountry.dialCode}</span>
                  <span className="size-1.5 -translate-y-0.5 rotate-45 border-e border-b border-current" />
                </span>
                <select
                  name="phoneCountry"
                  autoComplete="country"
                  aria-label={copy.countryCode}
                  value={country}
                  onChange={(event) => setCountry(event.target.value as CountryCode)}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                >
                  {countryOptions.map((option) => (
                    <option key={option.code} value={option.code}>
                      {option.flag} {option.name} ({option.dialCode})
                    </option>
                  ))}
                </select>
              </div>
              <input name="phone" type="tel" autoComplete="tel-national" aria-label={copy.phone} placeholder={copy.phone} maxLength={35} className="min-w-0 flex-1 px-4 py-3.5 text-base placeholder:text-black/60 focus:outline-none" />
            </div>
            <textarea name="message" aria-label={copy.message} placeholder={copy.message} required maxLength={1500} rows={5} className={`${fieldClass} resize-y`} />
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
              <button type="submit" className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#d8ff3e] px-6 py-3 font-medium text-black transition-colors hover:bg-black hover:text-white disabled:cursor-wait">
                {status === "pending" ? copy.sending : copy.send}
              </button>
            </div>
          </fieldset>
          <div role="status" className="text-sm">
            {status === "saved" && <p>{copy.saved}</p>}
            {status === "error" && <p>{copy.error} <a href={`mailto:${studioEmail}`} className="underline">{studioEmail}</a></p>}
          </div>
        </form>


      </section>
    </>
  );
}
