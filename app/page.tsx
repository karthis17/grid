import type { Metadata } from "next";
import GalleryGrid from "@/components/GalleryGrid";
import { galleryItems, galleryRows } from "@/lib/GalleryItems";
import { ClientsList } from "@/lib/ClientList";
import Clients from "@/components/Clients";
import ScrollVideo from "@/components/ScrollingBanner";
import HomeIntro from "@/components/HomeIntro";

const siteUrl = "https://luciddream.co.in";
const ogImage = `${siteUrl}${galleryItems[0].src}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    absolute: "Lucid Dream — 3D Architectural Visualization & CGI Studio",
  },
  description:
    "Chennai-based architectural visualization studio crafting photorealistic CGI stills, 3D animations, and real-time experiences for architects & developers.",
  keywords: [
    "architecture visualization",
    "3D rendering studio",
    "CGI architecture",
    "real-time CG",
    "archviz India",
    "architectural animation",
    "Lucid Dream studio",
    "architecture films Chennai",
    "3D visualization Pune",
    "design branding studio",
  ],
  authors: [{ name: "Arun Babu", url: siteUrl }],
  creator: "Lucid Dream",
  publisher: "Lucid Dream",
  applicationName: "Lucid Dream",
  category: "Architecture & Design",

  openGraph: {
    type: "website",
    url: `${siteUrl}/`,
    siteName: "Lucid Dream",
    title: "Lucid Dream — 3D Architectural Visualization & CGI Studio",
    description:
      "A creative studio crafting compelling architectural visuals — CGI stills, animation, real-time rendering, and brand identity for architects since 2012.",
    images: [
      {
        url: ogImage,
        width: 1400,
        height: 900,
        alt: "Lucid Dream — architecture visualization work",
      },
    ],
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "Lucid Dream — 3D Architectural Visualization & CGI Studio",
    description:
      "Architecture visualization, CGI, and animation studio working with architects across India since 2012.",
    images: [ogImage],
  },

  alternates: {
    canonical: `${siteUrl}/`,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "Lucid Dream",
  url: `${siteUrl}/`,
  description:
    "Architecture visualization, CGI stills, films, and real-time studio for architects across India.",
  publisher: {
    "@type": "Organization",
    name: "Lucid Dream",
    logo: `${siteUrl}/LogoWhite.png`,
  },
};

export default function DPage() {
  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      <ScrollVideo />
      <section className="relative z-10">
        <GalleryGrid rows={galleryRows} />
        <Clients clients={ClientsList} />
        <HomeIntro />
      </section>
    </div>
  );
}
