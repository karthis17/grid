import { Dictionary } from "../types";
import { faqEn, faqLabelsByLocale } from "@/lib/faqData";

export const en: Dictionary = {
  locale: "en",
  nav: {
    home: "Home",
    work: "Work",
    about: "About",
    contact: "Contact",
    menu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },
  contact: {
    countryCode: "Country calling code",
    send: "Send enquiry",
    sending: "Sending…",
    saved: "Thanks. We’ve received your enquiry.",
    error: "We couldn’t confirm your enquiry. Try again or email us at",
    intro: "Planning a project? Tell us what you’re working on and how we can help bring it to life through stills, films, or real-time experiences.",
    name: "Your name",
    email: "Your email",
    phone: "Phone number (optional)",
    message: "Tell us about your project",
  },
  banner: {
    scroll: "Scroll",
    loadingFrames: "Loading frames…",
    loadError: "ScrollVideo couldn't load any frames",
  },
  home: {
    brandPrefix: "We’re Lucid",
    brandSuffix: "Dream",
    introParagraph:
      "We are a CGI studio that turns architecture into stories. Founded by an architect and powered by a tight team of artists, we craft cinematic stills, films and real-time experiences that help developers, architects and designers sell their vision before a single brick is laid. From residences and hospitality to large-scale masterplans, every frame we make is built to be felt, not just seen.",
    founderName: "Arun Babu",
    founderRole: "Founder and Partner-Architect",
    clientsTrusted: "// TRUSTED ACROSS THE INDUSTRY",
    clientsHeading: "Our Clients",
  },
  about: {
    teamLabel: "Our Team",
    heroTag: "LucidDream Studio",
    heroTitleLine1: "We’re",
    heroTitleLine2: "LucidDream",
    heroDescription:
      "A multidisciplinary creative studio building compelling narratives, meaningful spaces and memorable visual experiences.",
    scrollPrompt: "Scroll to discover ↓",
    sec1Label: "01 / About",
    sec1Heading:
      "A small, talented team crafting extraordinary work across disciplines.",
    sec1P1:
      "We are a creative company working across video content, animation, real-time CG, branding, websites, design, games and strategy.",
    sec1P2:
      "Our work spans the built environment, arts and culture, events and placemaking — creating experiences with a strong sense of atmosphere, identity and occasion.",
    studioName: "LucidDream Studio",
    studioCountry: "India",
    sec2Label: "02 / What we do",
    disciplines: [
      {
        title: "Architectural Stills",
        description: "Photoreal exterior and interior images, composed with an architect’s eye and finished with in-house matte painting and post-production."
      },
      {
        title: "Architectural Films",
        description: "Cinematic walkthroughs and story-led films for launches, competitions and marketing, covering everything from script and storyboard to the final grade."
      },
      {
        title: "Concept & Competition Visuals",
        description: "Fast mood images, atmospheric studies and illustrated views that help architects sell an idea before the design is fixed."
      },
      {
        title: "Real Estate Launch Campaigns",
        description: "Hero images, films and social media content for developers, all in one consistent style from pre-launch to handover."
      },
      {
        title: "Real-time & AI-driven Visuals",
        description: "Unreal Engine walkthroughs, interactive views and AI-assisted concept films for quick exploration and engaging presentations."
      },
     
    ],
    sec3Label: "03 / Collaboration",
    collabTag: "Collab × LucidDream",
    collabHeading:
      "We transform ideas into believable spaces and visually compelling narratives.",
    collabP1:
      "Since 2012, we have collaborated with architects and agencies to create meaningful design illustrations, visual identities and immersive experiences.",
    collabP2:
      "Our work spans strategy and positioning, identity design, marketing collateral, architectural stills, animation and films.",
    ctaEyebrow: "Start a conversation",
    ctaHeading1: "Have an idea?",
    ctaHeading2: "Let’s make it real.",
    ctaButton: "Talk to us",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "- Luciddream",
    privacyPolicy: "Privacy Policy",
    cookiePolicy: "Cookie Policy",
  },
  faq: {
    label: faqLabelsByLocale.en,
    items: faqEn,
  },
};
