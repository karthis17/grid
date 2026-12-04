import type { Metadata } from "next";

const siteUrl = "https://luciddream.co.in";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Cookie Policy for Lucid Dream Studio Private Limited. Understand how and why we use cookies and tracking technologies on our website, and how you can control them.",
  keywords: [
    "Lucid Dream Cookie Policy",
    "cookies",
    "tracking technologies",
    "Lucid Dream Studio",
    "privacy and cookies",
  ],
  alternates: {
    canonical: `${siteUrl}/cookie-policy/`,
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/cookie-policy/`,
    siteName: "Lucid Dream",
    title: "Cookie Policy | Lucid Dream Studio",
    description:
      "Learn about the cookies and tracking technologies used on the Lucid Dream Studio website and how to manage your preferences.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Cookie Policy | Lucid Dream Studio",
    description:
      "Learn about the cookies and tracking technologies used on the Lucid Dream Studio website and how to manage your preferences.",
  },
};

const cookieJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/cookie-policy/#webpage`,
      url: `${siteUrl}/cookie-policy/`,
      name: "Cookie Policy | Lucid Dream Studio",
      description:
        "Cookie Policy for Lucid Dream Studio Private Limited explaining first-party, third-party, analytics, and functional cookies.",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Lucid Dream",
        url: `${siteUrl}/`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/cookie-policy/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Cookie Policy",
          item: `${siteUrl}/cookie-policy/`,
        },
      ],
    },
  ],
};

export default function CookiePolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(cookieJsonLd),
        }}
      />
      {children}
    </>
  );
}
