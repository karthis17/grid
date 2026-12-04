import type { Metadata } from "next";

const siteUrl = "https://luciddream.co.in";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Lucid Dream Studio Private Limited. Learn how we collect, use, store, and protect your personal data and project files in accordance with the Digital Personal Data Protection Act, 2023.",
  keywords: [
    "Lucid Dream Privacy Policy",
    "data protection",
    "architectural visualization confidentiality",
    "DPDP Act 2023",
    "Lucid Dream Studio",
  ],
  alternates: {
    canonical: `${siteUrl}/privacy-policy/`,
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/privacy-policy/`,
    siteName: "Lucid Dream",
    title: "Privacy Policy | Lucid Dream Studio",
    description:
      "Understand how Lucid Dream Studio Private Limited protects your personal data, client drawings, and project materials.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Privacy Policy | Lucid Dream Studio",
    description:
      "Understand how Lucid Dream Studio Private Limited protects your personal data, client drawings, and project materials.",
  },
};

const privacyJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/privacy-policy/#webpage`,
      url: `${siteUrl}/privacy-policy/`,
      name: "Privacy Policy | Lucid Dream Studio",
      description:
        "Privacy Policy for Lucid Dream Studio Private Limited explaining data collection, client confidentiality, and user rights.",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Lucid Dream",
        url: `${siteUrl}/`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/privacy-policy/#breadcrumb`,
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
          name: "Privacy Policy",
          item: `${siteUrl}/privacy-policy/`,
        },
      ],
    },
  ],
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(privacyJsonLd),
        }}
      />
      {children}
    </>
  );
}
