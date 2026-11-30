"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";

const navSections = [
  { id: "summary", label: "Summary", number: "00" },
  { id: "section-1", label: "Information We Collect", number: "01" },
  { id: "section-2", label: "How We Use Information", number: "02" },
  { id: "section-3", label: "Legal Basis", number: "03" },
  { id: "section-4", label: "Project Confidentiality", number: "04" },
  { id: "section-5", label: "Sharing Information", number: "05" },
  { id: "section-6", label: "Cookies & Tracking", number: "06" },
  { id: "section-7", label: "International Transfers", number: "07" },
  { id: "section-8", label: "Data Retention", number: "08" },
  { id: "section-9", label: "Data Security", number: "09" },
  { id: "section-10", label: "Children's Data", number: "10" },
  { id: "section-11", label: "Your Rights", number: "11" },
  { id: "section-12", label: "Do-Not-Track", number: "12" },
  { id: "section-13", label: "Policy Changes", number: "13" },
  { id: "section-14", label: "Grievance Officer", number: "14" },
];

export default function PrivacyPolicyPage() {
  const { locale } = useLanguage();

  return (
    <div className="min-h-screen  text-[#111]">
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
            Privacy Policy
          </h1>

        </div>
      </section>

      {/* Main Content Layout */}
      <section className="px-5 py-12 md:px-10 lg:px-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Table of Contents & Quick Links */}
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

          {/* Right Column: Full Policy Content */}
          <div className="lg:col-span-8 space-y-16">
            {/* Introductory Statement */}
            <div className="border-b border-black/15 pb-10">
              <p className="text-base sm:text-lg md:text-xl leading-relaxed text-black/80 font-normal">
                This Privacy Policy explains how{" "}
                <strong>Lucid Dream Studio Private Limited</strong> (&ldquo;Lucid Dream
                Studio&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;)
                collects, uses, stores, shares and protects personal data when you:
              </p>
              <ul className="mt-4 space-y-2 text-base text-black/70 pl-5 list-disc marker:text-black/40">
                <li>
                  visit our website at{" "}
                  <a
                    href="https://www.luciddream.co.in"
                    className="underline underline-offset-4 hover:text-black"
                  >
                    www.luciddream.co.in
                  </a>{" "}
                  or any page that links to this policy;
                </li>
                <li>send us an enquiry, request a quote or commission a project;</li>
                <li>share project files, drawings or briefs with us; or</li>
                <li>
                  deal with us in any other way, including sales, marketing, events
                  and recruitment.
                </li>
              </ul>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-black/70">
                We follow India&apos;s <strong>Digital Personal Data Protection Act, 2023</strong> and
                the <strong>Digital Personal Data Protection Rules, 2025</strong>, plus
                any other data protection laws that apply to our clients outside
                India.
              </p>
              <p className="mt-4 text-sm text-black/60 italic">
                If you do not agree with this policy, please do not use our website or
                services. For questions, write to{" "}
                <a
                  href="mailto:ar@luciddream.co.in"
                  className="underline text-black font-medium"
                >
                  ar@luciddream.co.in
                </a>
                .
              </p>
            </div>

            {/* Summary of Key Points */}
            <div id="summary" className="scroll-mt-28 border border-black/20 bg-white/70 p-6 sm:p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#7A4F18]">
                  {"//"} At a Glance
                </span>
                <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-black">
                  Summary of Key Points
                </h2>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-1">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-black">
                    What We Collect
                  </h3>
                  <p className="text-sm text-black/70 leading-relaxed">
                    Contact and business details you give us, project materials you
                    share, and basic technical data from your visit to our website.
                  </p>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-black">
                    Sensitive Data
                  </h3>
                  <p className="text-sm text-black/70 leading-relaxed">
                    We do not ask for or knowingly collect sensitive personal data.
                  </p>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-black">
                    Why We Use It
                  </h3>
                  <p className="text-sm text-black/70 leading-relaxed">
                    To reply to enquiries, deliver and bill projects, run and
                    improve our website, market our services (you can opt out), keep
                    things secure and follow the law.
                  </p>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-black">
                    Who We Share It With
                  </h3>
                  <p className="text-sm text-black/70 leading-relaxed">
                    Only service providers who help us operate (hosting, email, file
                    transfer, payments, analytics, advertising), and authorities
                    when required. We never sell personal data.
                  </p>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-black">
                    Your Rights
                  </h3>
                  <p className="text-sm text-black/70 leading-relaxed">
                    You can ask to see, correct, update or erase your data, withdraw
                    consent, nominate someone to act for you, and raise a grievance.
                  </p>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xs uppercase tracking-wider font-semibold text-black">
                    How to Reach Us
                  </h3>
                  <p className="text-sm text-black/70 leading-relaxed">
                    Email our Grievance Officer at{" "}
                    <a
                      href="mailto:ar@luciddream.co.in"
                      className="underline font-medium text-black"
                    >
                      ar@luciddream.co.in
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>

            {/* Section 1 */}
            <div id="section-1" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                01 / Information
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                1. What information we collect
              </h2>

              <div className="space-y-6 text-sm sm:text-base leading-relaxed text-black/75">
                <h3 className="text-lg font-medium text-black">Information you give us</h3>
                <p>
                  What we collect depends on how you deal with us. It may include:
                </p>
                <ul className="space-y-3 pl-5 list-disc marker:text-black/40">
                  <li>
                    <strong>Contact details:</strong> name, job title, company, email
                    address, phone number and postal or billing address.
                  </li>
                  <li>
                    <strong>Business and billing details:</strong> GST number, PAN or
                    company registration details needed for invoices, and payment
                    records.
                  </li>
                  <li>
                    <strong>Enquiry and project details:</strong> messages, briefs,
                    quotes, feedback and meeting notes.
                  </li>
                  <li>
                    <strong>Project materials:</strong> architectural drawings, CAD/BIM
                    files, reference images, site photos, mood boards and other files
                    you send us. These are mainly about buildings and spaces, but
                    they can include personal data such as names on title blocks,
                    contact details or people visible in photos.
                  </li>
                  <li>
                    <strong>Recruitment data:</strong> if you apply to work with us,
                    your CV, portfolio, contact details and anything else you choose
                    to send.
                  </li>
                </ul>
                <p className="text-xs sm:text-sm text-black/60 italic">
                  Please make sure the information you give us is accurate, and tell us
                  if it changes.
                </p>

                <div className="border-l-2 border-black/40 pl-4 py-1 text-sm bg-black/5 p-3">
                  <strong>Payments:</strong> We bill by invoice. Payments are made by
                  bank transfer or through accredited payment service providers, which
                  handle payment details under their own privacy policies. We do not
                  store card numbers or bank login details.
                </div>

                <h3 className="text-lg font-medium text-black pt-4">
                  Information collected automatically
                </h3>
                <p>
                  When you visit our website, our host and analytics tools may
                  automatically record:
                </p>
                <ul className="space-y-2 pl-5 list-disc marker:text-black/40">
                  <li>IP address, browser type, device type and operating system;</li>
                  <li>approximate location (city or country) based on your IP address;</li>
                  <li>pages viewed, time spent, referring website and links clicked; and</li>
                  <li>error and diagnostic logs.</li>
                </ul>
                <p>
                  We use this to keep the website secure and working, and to understand
                  how visitors use it. We do not use it to identify you personally
                  unless you also contact us.
                </p>
                <p className="text-xs sm:text-sm text-black/60">
                  <strong>Embedded media:</strong> Our portfolio videos are hosted on
                  Vimeo (and video streaming services). When you play an embedded
                  video, that platform may collect data under its own privacy policy.
                </p>
              </div>
            </div>

            {/* Section 2 */}
            <div id="section-2" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                02 / Purpose
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                2. How we use your information
              </h2>

              <div className="space-y-3 text-sm sm:text-base leading-relaxed text-black/75">
                <p>We use personal data to:</p>
                <ul className="space-y-3 pl-5 list-disc marker:text-black/40">
                  <li>
                    <strong>Reply to enquiries:</strong> answer questions, prepare
                    quotes and set up calls.
                  </li>
                  <li>
                    <strong>Deliver projects:</strong> produce renders, animations
                    and other visualisation work, share drafts and gather feedback.
                  </li>
                  <li>
                    <strong>Handle contracts and billing:</strong> issue invoices,
                    collect payments and keep financial records.
                  </li>
                  <li>
                    <strong>Communicate with you:</strong> send project updates and
                    service messages.
                  </li>
                  <li>
                    <strong>Market our services:</strong> send occasional
                    newsletters, showreels or studio news, only where you have agreed
                    to receive them or where we already have a business relationship
                    with you. You can unsubscribe at any time.
                  </li>
                  <li>
                    <strong>Improve our website:</strong> understand which pages and
                    work interest visitors, and show our work through online ads to
                    people who have visited our site.
                  </li>
                  <li>
                    <strong>Keep things secure:</strong> protect our systems, files
                    and website from misuse and fraud.
                  </li>
                  <li>
                    <strong>Hire people:</strong> review job and freelance
                    applications.
                  </li>
                  <li>
                    <strong>Follow the law:</strong> meet tax, accounting and legal
                    obligations, and respond to lawful requests from authorities.
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div id="section-3" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                03 / Lawful Processing
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                3. Legal basis for processing
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
                <p>
                  We process personal data only when we have a valid reason under
                  applicable law:
                </p>
                <ul className="space-y-3 pl-5 list-disc marker:text-black/40">
                  <li>
                    <strong>Consent:</strong> for example, when you fill in our
                    contact form or sign up for updates. You can withdraw consent at
                    any time, and withdrawing it does not affect processing done before
                    then.
                  </li>
                  <li>
                    <strong>Legitimate uses:</strong> where the law allows
                    processing without separate consent, such as when you voluntarily
                    give us data for a specific purpose, like requesting a quote.
                  </li>
                  <li>
                    <strong>Contract:</strong> to carry out a project agreement with
                    you or your organisation, or to take steps you ask for before
                    signing one.
                  </li>
                  <li>
                    <strong>Legal obligation:</strong> to comply with tax, accounting,
                    regulatory or court requirements.
                  </li>
                  <li>
                    <strong>Legitimate interests (for clients covered by GDPR or similar laws):</strong>{" "}
                    to run and promote our business, provided those interests do not
                    override your rights.
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div id="section-4" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                04 / Confidentiality
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                4. Confidentiality of project materials
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
                <p className="font-medium text-black">
                  Client drawings, designs and unreleased project details are strictly
                  confidential. We:
                </p>
                <ul className="space-y-3 pl-5 list-disc marker:text-black/40">
                  <li>use them only to deliver the work you commissioned;</li>
                  <li>
                    give access only to team members and freelancers working on your
                    project, all of whom are bound by confidentiality obligations;
                  </li>
                  <li>
                    do not show your project in our portfolio, reel or social media
                    without your written permission, and we respect any embargo or
                    launch date you set; and
                  </li>
                  <li>
                    will sign a separate non-disclosure agreement (NDA) on request.
                  </li>
                </ul>
                <p className="text-xs sm:text-sm text-black/60 italic">
                  If an NDA or project contract conflicts with this policy, the NDA or
                  contract applies to that project.
                </p>
              </div>
            </div>

            {/* Section 5 */}
            <div id="section-5" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                05 / Disclosure
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                5. When and with whom we share information
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
                <p>
                  <strong>We do not sell or rent personal data.</strong> We share it
                  only with:
                </p>
                <ul className="space-y-3 pl-5 list-disc marker:text-black/40">
                  <li>
                    <strong>Service providers</strong> that help us operate, such as
                    website hosting, email, cloud storage and file transfer, video
                    hosting, analytics, advertising platforms, accounting and
                    payment processing. They may use your data only on our
                    instructions and must protect it.
                  </li>
                  <li>
                    <strong>Freelancers and collaborators</strong> working on your
                    project, under strict confidentiality terms.
                  </li>
                  <li>
                    <strong>Professional advisers</strong> such as auditors,
                    accountants and lawyers, when needed.
                  </li>
                  <li>
                    <strong>Authorities</strong>, when the law, a court order or a
                    government request requires it, or to protect our legal rights.
                  </li>
                  <li>
                    <strong>A buyer or successor business</strong>, if Lucid Dream
                    Studio is involved in a merger, acquisition or sale of assets.
                    Your data would remain protected under this policy.
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 6 */}
            <div id="section-6" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                06 / Cookies
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                6. Cookies and tracking technologies
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
                <p>Our website may use cookies and similar technologies to:</p>
                <ul className="space-y-2 pl-5 list-disc marker:text-black/40">
                  <li>make the site work properly (essential cookies);</li>
                  <li>remember your preferences; and</li>
                  <li>measure traffic with analytics tools such as Google Analytics.</li>
                </ul>
                <p>
                  We also use advertising tools (such as Meta Pixel and Google Ads) to
                  show our ads to people who have visited our website and to measure
                  how those ads perform. You can opt out through your browser settings
                  or the ad settings of those platforms.
                </p>
                <p>
                  For complete details on our cookie practices and how to manage them,
                  please review our dedicated{" "}
                  <Link
                    href="/cookie-policy"
                    className="underline font-medium text-black"
                  >
                    Cookie Policy
                  </Link>
                  .
                </p>
              </div>
            </div>

            {/* Section 7 */}
            <div id="section-7" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                07 / Cross-Border
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                7. International transfers
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
                <p>
                  We are based in India and work with clients worldwide. Your data may
                  be stored or processed in India and in other countries where our
                  service providers operate, including the servers of our website host,
                  BigRock. We transfer data abroad only as permitted by Indian law.
                </p>
                <p>
                  For clients in the European Economic Area, the UK or other regions
                  with similar rules, we use appropriate safeguards, such as the
                  standard contractual clauses our providers offer.
                </p>
              </div>
            </div>

            {/* Section 8 */}
            <div id="section-8" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                08 / Storage
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                8. How long we keep information
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
                <p>
                  We keep personal data only for as long as we need it for the purposes
                  in this policy:
                </p>
                <ul className="space-y-3 pl-5 list-disc marker:text-black/40">
                  <li>
                    <strong>Enquiries that don&apos;t become projects:</strong> up to 2
                    years after our last contact.
                  </li>
                  <li>
                    <strong>Client and project records:</strong> for the duration of
                    the project, then as required for tax, accounting and legal
                    purposes (generally up to 8 years under Indian law).
                  </li>
                  <li>
                    <strong>Project source files:</strong> for 30 days after delivery
                    so we can help with revisions, unless you ask us to delete them
                    sooner.
                  </li>
                  <li>
                    <strong>Job applications:</strong> up to 1 year, unless you agree
                    to a longer period.
                  </li>
                </ul>
                <p className="text-xs sm:text-sm text-black/60">
                  After that, we delete or anonymise the data. If immediate deletion
                  isn&apos;t possible (for example, because data sits in backups), we
                  keep it securely and do not use it until it can be deleted.
                </p>
              </div>
            </div>

            {/* Section 9 */}
            <div id="section-9" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                09 / Protection
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                9. How we keep information safe
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
                <p>
                  We use reasonable technical and organisational measures to protect
                  personal data and project files. These include access controls,
                  password-protected systems, secure file transfer, regular backups and
                  limiting access to staff who need it.
                </p>
                <p>
                  No system is completely secure, so we cannot guarantee absolute
                  security. If a personal data breach occurs, we will notify affected
                  people and the Data Protection Board of India as required by law.
                </p>
              </div>
            </div>

            {/* Section 10 */}
            <div id="section-10" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                10 / Minors
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                10. Children&apos;s data
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
                <p>
                  Our services are meant for businesses and adults. We do not
                  knowingly collect personal data from anyone under 18. If you believe
                  we have collected a child&apos;s data by mistake, contact us and we will
                  delete it promptly.
                </p>
              </div>
            </div>

            {/* Section 11 */}
            <div id="section-11" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                11 / Rights
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                11. Your rights
              </h2>

              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-black/75">
                <p>
                  Under the <strong>Digital Personal Data Protection Act, 2023</strong>{" "}
                  you have the right to:
                </p>
                <ul className="space-y-2.5 pl-5 list-disc marker:text-black/40">
                  <li>
                    get a summary of the personal data we hold about you and how we use
                    it;
                  </li>
                  <li>correct, complete or update inaccurate or incomplete data;</li>
                  <li>
                    have your data erased when it is no longer needed, unless the law
                    requires us to keep it;
                  </li>
                  <li>withdraw your consent at any time;</li>
                  <li>
                    nominate another person to exercise your rights if you die or become
                    incapacitated; and
                  </li>
                  <li>
                    have your grievance addressed by us, and escalate it to the Data
                    Protection Board of India if you are not satisfied.
                  </li>
                </ul>
                <p>
                  If you are in the EEA, the UK or another region with similar laws, you
                  may also have the right to restrict or object to processing, to data
                  portability, and to complain to your local data protection authority.
                </p>
                <div className="border border-black/15 bg-white/70 p-5">
                  <p className="text-sm font-medium text-black">
                    To exercise any of these rights:
                  </p>
                  <p className="mt-1 text-sm text-black/70">
                    Email{" "}
                    <a
                      href="mailto:ar@luciddream.co.in"
                      className="font-medium text-black underline"
                    >
                      ar@luciddream.co.in
                    </a>
                    . We may need to verify your identity first. We aim to respond
                    within 30 days, and in any case within the time the law allows.
                  </p>
                  <p className="mt-2 text-xs text-black/60">
                    To stop marketing emails, click &ldquo;unsubscribe&rdquo; in any email
                    or write to us.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 12 */}
            <div id="section-12" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                12 / Browser Signals
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                12. Do-Not-Track signals
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-black/75">
                Some browsers can send a &ldquo;Do-Not-Track&rdquo; (DNT) signal. There
                is no agreed standard for how websites should respond, so our website
                does not currently respond to DNT signals. If a standard is adopted,
                we will update this policy.
              </p>
            </div>

            {/* Section 13 */}
            <div id="section-13" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                13 / Updates
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                13. Changes to this policy
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-black/75">
                We may update this policy from time to time. The &ldquo;Last
                updated&rdquo; date at the top shows when it last changed. If we make
                significant changes, we will post a notice on our website or contact
                you directly.
              </p>
            </div>

            {/* Section 14 */}
            <div id="section-14" className="scroll-mt-28 border-t border-black/20 pt-8">
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-black/40">
                14 / Grievance Officer
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-black mt-2 mb-6">
                14. Contact us and Grievance Officer
              </h2>

              <div className="border border-black/20 bg-black text-white p-6 sm:p-8 md:p-10">
                <p className="text-xs uppercase tracking-[0.25em] text-[#d8ff3e] mb-4">
                  Official Contact
                </p>
                <p className="text-sm text-white/70 mb-6 leading-relaxed">
                  For questions, requests or complaints about this policy or your
                  personal data, contact our designated Grievance Officer:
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

                <p className="mt-8 text-xs text-white/50 border-t border-white/10 pt-4">
                  We will acknowledge your grievance promptly and resolve it within a
                  reasonable time, and no later than 90 days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}
