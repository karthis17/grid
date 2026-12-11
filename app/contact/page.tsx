import { getCountries, getCountryCallingCode } from "libphonenumber-js/min";
import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/types";
import ContactPageContent, { type CountryOption } from "./ContactPageContent";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Lucid Dream about your architectural visualization project.",
  alternates: { canonical: "/contact/" },
  openGraph: { url: "/contact/" },
};

const countries = getCountries().map((code) => ({
  code,
  dialCode: `+${getCountryCallingCode(code)}`,
  flag: String.fromCodePoint(...Array.from(code, (letter) => 0x1f1e6 + letter.charCodeAt(0) - 65)),
}));

function localizeCountries(locale: Locale): CountryOption[] {
  const names = new Intl.DisplayNames(locale, { type: "region" });
  const collator = new Intl.Collator(locale);
  return countries.map((option) => ({
    ...option,
    name: names.of(option.code) ?? option.code,
  })).sort((a, b) => collator.compare(a.name, b.name));
}

// Keep option labels and sorting identical across prerendering and hydration.
const countriesByLocale = {
  en: localizeCountries("en"),
  ta: localizeCountries("ta"),
  ja: localizeCountries("ja"),
};

export default function ContactPage() {
  return <ContactPageContent countriesByLocale={countriesByLocale} />;
}
