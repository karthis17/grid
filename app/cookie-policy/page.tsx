"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const navSections = [
  { id: "section-1", label: "What are Cookies", number: "01" },
  { id: "section-2", label: "Why We Use Them", number: "02" },
  { id: "section-3", label: "Types of Cookies", number: "03" },
  { id: "section-4", label: "How to Control Cookies", number: "04" },
  { id: "section-5", label: "Tracking Pixels", number: "05" },
  { id: "section-6", label: "Targeted Advertising", number: "06" },
  { id: "section-7", label: "Policy Changes", number: "07" },
  { id: "section-8", label: "Contact Us", number: "08" },
];

const cookieTypes = [
  {
    type: "Essential",
    whatItDoes:
      "Keeps the site running and secure, and remembers your cookie choices.",
    canTurnOff: "No",
    examples: "Website host (BigRock), cookie consent preferences",
    mandatory: true,
  },
  {
    type: "Performance & Functionality",
    whatItDoes:
      "Plays embedded portfolio videos and remembers settings. Without them, features such as video walkthroughs may not function.",
    canTurnOff: "Yes",
    examples: "Vimeo, video stream players",
    mandatory: false,
  },
  {
    type: "Analytics",
    whatItDoes:
      "Counts visits and shows us which pages and projects visitors engage with, in mostly aggregated, anonymous form.",
    canTurnOff: "Yes",
    examples: "Google Analytics",
    mandatory: false,
  },
  {
    type: "Advertising",
    whatItDoes:
      "Shows our architectural visuals to people who have visited our site, limits repetition, and measures campaign performance.",
    canTurnOff: "Yes",
    examples: "Meta Pixel, Google Ads",
    mandatory: false,
  },
];

export default function CookiePolicyPage() {
  const { locale } = useLanguage();

  return (
    <div className="min-h-screen bg-[#f3f1eb] text-[#111]">
      {/* Hero Header */}
      <section className="relative min-h-[50vh] sm:min-h-[55vh] overflow-hidden bg-black text-white flex flex-col justify-between px-5 pb-10 pt-32 md:px-10 lg:px-16 lg:pb-14">
        <Image
          src="/gallery/01_MOAD_Tahr_02.webp"
          alt="Lucid Dream Studio"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/90" />



        <div className="relative z-10 mt-12">
          <h1
            className={`max-w-4xl font-medium ${
              locale === "ta"
                ? "text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.15]"
                : locale === "ja"
                ? "text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1]"
                : "text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.05em]"
            }`}
          >
            Cookie Policy
          </h1>

          
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="px-5 py-12 md:px-10 lg:px-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Quick Navigation */}
          <div className="lg:col-span-4">
            
             <div className="sticky top-28 self-start space-y-8">
              <div>
                <h1
                  className={`max-w-4xl font-medium 
                        text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-0.05em]`}
                >
                  Overveiw
                </h1> 
              </div>
            </div>
          </div>

          {/* Right Column: Policy Content */}
          <div className="lg:col-span-8 space-y-16">
            {/* Preamble */}
            <div className="border-b border-black/15 pb-10">
              <p className="text-base sm:text-lg md:text-xl leading-relaxed text-black/80 font-normal">
                This Cookie Policy explains how{" "}
                <strong>Lucid Dream Studio Private Limited</strong> (&ldquo;Lucid Dream
                Studio&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;)
                uses cookies and similar technologies on our website,{" "}
                <a
                  href="https://www.luciddream.co.in"
                  className="underline underline-offset-4 hover:text-black"
                >
                  www.luciddream.co.in
                </a>
                .
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-black/70">
                It covers what these technologies are, why we use them and how you can
                control them. Please read it together with our{" "}
                <Link
                  href="/privacy-policy"
                  className="underline font-medium text-black"
                >
                  Privacy Policy
                </Link>
                .
              </p>
              <div className="mt-6 border-l-2 border-black/40 pl-4 py-2 bg-black/5 text-sm text-black/75">
                Some cookies collect information that can identify you, or that can
                identify you once combined with other information. We handle that
                information as personal data under our Privacy Policy.
              </div>
            </div>

            {/* Section 1 */}
            <div id="section-1" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                01 / Definitions
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                1. What are cookies?
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
                <p>
                  Cookies are small text files that a website saves on your computer or
                  mobile device when you visit. They help the site work smoothly,
                  remember your choices, and report on how the site is used.
                </p>
                <div className="grid gap-4 sm:grid-cols-2 pt-2">
                  <div className="border border-black/15 bg-white/70 p-5">
                    <h3 className="font-medium text-black mb-1.5 text-sm uppercase tracking-wider">
                      First-party cookies
                    </h3>
                    <p className="text-sm text-black/70">
                      Set directly by Lucid Dream Studio to support core site
                      navigation, theme, and language preferences.
                    </p>
                  </div>
                  <div className="border border-black/15 bg-white/70 p-5">
                    <h3 className="font-medium text-black mb-1.5 text-sm uppercase tracking-wider">
                      Third-party cookies
                    </h3>
                    <p className="text-sm text-black/70">
                      Set by other trusted companies, such as analytics, video hosting
                      (Vimeo), and advertising platforms.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2 */}
            <div id="section-2" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                02 / Purpose
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                2. Why we use cookies
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
                <p>
                  Some cookies are <strong>essential</strong>: the website cannot work
                  properly without them. Others help us understand how visitors use the
                  site, play our portfolio films, and show our visuals to people who
                  have visited us.
                </p>
                <p>
                  The table below outlines each specific category of cookies deployed on
                  our platform.
                </p>
              </div>
            </div>

            {/* Section 3: Cookie Table */}
            <div id="section-3" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                03 / Categories
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                3. Types of cookies we use
              </h2>

              {/* Responsive Architectural Table */}
              <div className="overflow-x-auto border-t border-b border-black/20 my-6">
                <table className="w-full text-left text-sm md:text-base min-w-[620px]">
                  <thead>
                    <tr className="border-b border-black/15 text-[11px] uppercase tracking-[0.2em] text-black/50 bg-black/[0.02]">
                      <th className="py-4 pr-6 font-semibold">Type</th>
                      <th className="py-4 px-6 font-semibold">What it does</th>
                      <th className="py-4 px-4 font-semibold text-center">Can turn off?</th>
                      <th className="py-4 pl-6 font-semibold">Examples</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10">
                    {cookieTypes.map((row) => (
                      <tr key={row.type} className="hover:bg-black/[0.015] transition-colors">
                        <td className="py-5 pr-6 font-medium text-black align-top">
                          {row.type}
                          {row.mandatory && (
                            <span className="block text-[10px] uppercase tracking-wider text-black/45 mt-0.5">
                              Required
                            </span>
                          )}
                        </td>
                        <td className="py-5 px-6 text-black/75 align-top leading-relaxed text-sm">
                          {row.whatItDoes}
                        </td>
                        <td className="py-5 px-4 text-center align-top">
                          <span
                            className={`inline-block px-2.5 py-1 text-xs font-semibold rounded ${
                              row.canTurnOff === "No"
                                ? "bg-black/10 text-black/70"
                                : "bg-black text-white"
                            }`}
                          >
                            {row.canTurnOff}
                          </span>
                        </td>
                        <td className="py-5 pl-6 text-black/70 align-top text-xs sm:text-sm">
                          {row.examples}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-black/50 italic mt-2">
                The exact cookies may change as we update our website features and
                deliverables.
              </p>
            </div>

            {/* Section 4 */}
            <div id="section-4" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                04 / Controls
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                4. How you can control cookies
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
                <p>
                  You have full authority to accept, customize, or reject cookies.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="border border-black/15 bg-white/70 p-5">
                    <h3 className="font-medium text-black text-sm uppercase tracking-wider mb-2">
                      Cookie Banner Preferences
                    </h3>
                    <p className="text-sm text-black/70 leading-relaxed">
                      When you first visit, our banner allows you to select which types
                      of cookies to permit. Non-essential cookies are not set until you
                      grant consent. You can update your choice at any time.
                    </p>
                  </div>

                  <div className="border border-black/15 bg-white/70 p-5">
                    <h3 className="font-medium text-black text-sm uppercase tracking-wider mb-2">
                      Browser Settings
                    </h3>
                    <p className="text-sm text-black/70 leading-relaxed">
                      Most web browsers permit you to block or delete cookies through
                      their preferences or settings panels. Refer to your
                      browser&apos;s documentation (Chrome, Safari, Firefox, Edge) for
                      instructions.
                    </p>
                  </div>

                  <div className="border border-black/15 bg-white/70 p-5">
                    <h3 className="font-medium text-black text-sm uppercase tracking-wider mb-2">
                      Advertising Opt-Outs
                    </h3>
                    <p className="text-sm text-black/70 leading-relaxed">
                      You can opt out of personalized marketing directly through Meta&apos;s
                      ad preferences, Google&apos;s ad settings, or industry privacy
                      initiatives including{" "}
                      <a
                        href="https://optout.aboutads.info"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-black font-medium"
                      >
                        aboutads.info/choices
                      </a>{" "}
                      and{" "}
                      <a
                        href="https://www.youronlinechoices.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-black font-medium"
                      >
                        youronlinechoices.com
                      </a>
                      .
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-black/60 italic pt-2">
                  Please note that rejecting performance or functional cookies may
                  affect certain features, such as embedded architectural videos and
                  walkthroughs.
                </p>
              </div>
            </div>

            {/* Section 5 */}
            <div id="section-5" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                05 / Web Beacons
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                5. Tracking pixels and similar technologies
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
                <p>
                  Besides cookies, we may use tracking pixels (also known as web
                  beacons). These are tiny invisible images or code snippets that
                  indicate when someone visits a page or arrives via an announcement.
                </p>
                <p>We use them to:</p>
                <ul className="space-y-2 pl-5 list-disc marker:text-black/40">
                  <li>observe how visitors navigate through our portfolio;</li>
                  <li>verify whether a visit originated from one of our announcements; and</li>
                  <li>measure how effectively our campaigns and project showcases perform.</li>
                </ul>
                <p className="text-xs sm:text-sm text-black/60">
                  Pixels frequently rely on cookies to function, meaning restricting
                  cookies in your browser will also disable corresponding pixel
                  tracking.
                </p>
              </div>
            </div>

            {/* Section 6 */}
            <div id="section-6" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                06 / Marketing
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                6. Targeted advertising
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
                <p>
                  Advertising partners (such as Meta and Google) may set cookies or
                  pixels through our website. They utilize information about your
                  interactions across websites to deliver relevant visual showcases
                  and gauge campaign reach.
                </p>
                <p className="font-medium text-black">
                  This technical information does not disclose your name, email, or
                  contact details to us or them unless you provide them directly.
                </p>
              </div>
            </div>

            {/* Section 7 */}
            <div id="section-7" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                07 / Revisions
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                7. Changes to this policy
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-black/75">
                We may revise this Cookie Policy periodically when our deployed
                technologies evolve or for regulatory updates. The &ldquo;Last
                updated&rdquo; date at the top reflects the most recent revision.
                Please check this page from time to time.
              </p>
            </div>

            {/* Section 8: Contact */}
            <div id="section-8" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                08 / Inquiries
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                8. Contact us
              </h2>

              <div className="border border-black/20 bg-black text-white p-6 sm:p-8 md:p-10">
                <p className="text-xs uppercase tracking-[0.25em] text-[#d8ff3e] mb-4">
                  Privacy Inquiries
                </p>
                <p className="text-sm text-white/70 mb-6 leading-relaxed">
                  If you have questions regarding our use of cookies or tracking
                  technologies, contact our Grievance Officer:
                </p>

                <div className="space-y-2 text-sm md:text-base border-t border-white/20 pt-6">
                  <p className="font-medium text-white text-lg">Arun Babu</p>
                  <p className="text-white/60">Grievance Officer</p>
                  <p className="text-white/80">Lucid Dream Studio Private Limited</p>
                  <p className="text-white/60">
                    Royapettah, Chennai, Tamil Nadu 600002, India
                  </p>
                  <div className="pt-2">
                    <p className="text-white/80">
                      Email:{" "}
                      <a
                        href="mailto:ar@luciddream.co.in"
                        className="text-[#d8ff3e] underline underline-offset-4 hover:opacity-80"
                      >
                        ar@luciddream.co.in
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
