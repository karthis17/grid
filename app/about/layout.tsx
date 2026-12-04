import type { Metadata } from "next";
import { faqEn, generateFaqJsonLd } from "@/lib/faqData";

const siteUrl = "https://luciddream.co.in";
const aboutOgImage = `${siteUrl}/gallery/04_Perkins&Eastman_Genet_City_01.webp`;

export const metadata: Metadata = {
  title: "About Our Architectural Visualization Studio",
  description:
    "About Lucid Dream Studio, founded in 2012 by architect Arun Babu. Photorealistic CGI stills, architectural films, and real-time visualization.",
  keywords: [
    "About Lucid Dream",
    "Arun Babu architect",
    "archviz team Chennai",
    "architecture visualization India",
    "multidisciplinary CGI studio",
    "architectural storytelling",
    "3D animation studio Pune",
  ],
  alternates: {
    canonical: `${siteUrl}/about/`,
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/about/`,
    siteName: "Lucid Dream",
    title: "About Our Architectural Visualization Studio | Lucid Dream",
    description:
      "A multidisciplinary creative studio building compelling narratives, believable spaces, and memorable architectural visual experiences since 2012.",
    images: [
      {
        url: aboutOgImage,
        width: 1440,
        height: 800,
        alt: "Lucid Dream Studio — About Us",
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Our Architectural Visualization Studio | Lucid Dream",
    description:
      "A multidisciplinary creative studio building compelling narratives, believable spaces, and memorable architectural visual experiences since 2012.",
    images: [aboutOgImage],
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${siteUrl}/about/#webpage`,
      url: `${siteUrl}/about/`,
      name: "About Lucid Dream",
      description:
        "Multidisciplinary architecture visualization studio founded in 2012 by Arun Babu.",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "Lucid Dream",
        url: `${siteUrl}/`,
      },
      mainEntity: {
        "@type": "ProfessionalService",
        name: "Lucid Dream",
        url: `${siteUrl}/`,
        founder: {
          "@type": "Person",
          name: "Arun Babu",
          jobTitle: "Founder & Partner-Architect",
        },
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteUrl}/about/#breadcrumb`,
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
          name: "About",
          item: `${siteUrl}/about/`,
        },
      ],
    },
  ],
};

const faqJsonLd = generateFaqJsonLd(faqEn);

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd),
        }}
      />
      {children}
    </>
  );
}

