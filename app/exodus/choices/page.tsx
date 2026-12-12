import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import ExodusChoicesContent from "@/data/exodus/choices.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/exodus`;
const pageUrl = `${gameUrl}/choices`;

const metadataTitle = "EXODUS Choices Guide: Paladin vs Immortal";
const metadataDescription =
  "Compare Paladin and Immortal choices in the EXODUS demo, including the wounded Zealot, the 500 Marks keycard and the consequences of altering Khonsu's beacons.";
const articleDescription =
  "Compare the resource costs, companion reactions and immediate consequences of the major decisions in Liberating the Kay.";

const contentUpdatedAt = "2026-12-12";
const updatedAtLabel = "December 12, 2026";

const imageUrls = [
  `${siteUrl}/images/exodus/exodus-beacons-leave-alone.webp`,
];
const imageAlt = "Leave the beacons alone and Make the alteration choices in EXODUS";

const toc = [
  { id: "paladin-vs-immortal", label: "Paladin vs Immortal" },
  { id: "wounded-zealot", label: "Give the Medkit or Refuse?" },
  { id: "construct-keycard", label: "Buy or Take the Keycard?" },
  { id: "khonsu-beacons", label: "Leave or Alter the Beacons?" },
  { id: "demo-ending", label: "Demo Ending" },
];

const relatedLinks = [
  { href: "/exodus", label: "EXODUS Demo Walkthrough & Guide" },
  { href: "/exodus/combat-guide", label: "Recycler & Gauntlet Combat Guide" },
  { href: "/exodus/kay-locations", label: "Kay Locations & Optional Objectives" },
];

export const metadata: Metadata = {
  title: metadataTitle,
  description: metadataDescription,

  alternates: {
    canonical: pageUrl,
  },

  openGraph: {
    type: "article",
    url: pageUrl,
    title: metadataTitle,
    description: metadataDescription,
    siteName: "Whisper of the House",
    modifiedTime: contentUpdatedAt,
    images: [
      {
        url: imageUrls[0],
        width: 1099,
        height: 610,
        alt: imageAlt,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: metadataTitle,
    description: metadataDescription,
    images: [{ url: imageUrls[0], alt: imageAlt }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "EXODUS",
            item: gameUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "EXODUS Choices Guide: Paladin vs Immortal",
            item: pageUrl,
          },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      headline: metadataTitle,
      description: metadataDescription,
      url: pageUrl,
      image: imageUrls,
      inLanguage: "en",
      dateModified: contentUpdatedAt,
      articleSection: "EXODUS Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "EXODUS",
          url: gameUrl,
        },
        { "@type": "Thing", name: "Paladin" },
        { "@type": "Thing", name: "Immortal" },
        { "@type": "Thing", name: "Traveler Oaths" },
        { "@type": "Thing", name: "Dying Zealot" },
        { "@type": "Thing", name: "Construct Consultant" },
        { "@type": "Thing", name: "Khonsu beacons" },
      ],
      isPartOf: {
        "@type": "WebSite",
        "@id": `${siteUrl}#website`,
        name: "Whisper of the House",
        url: siteUrl,
      },
      publisher: {
        "@type": "Organization",
        "@id": `${siteUrl}#organization`,
        name: "Whisper of the House",
        url: siteUrl,
      },
    },
  ],
};

export default function Page() {
  return (
    <>
      <Header />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <GuideArticlePage
        title={metadataTitle}
        description={articleDescription}
        gameTitle="EXODUS"
        gameHref="/exodus"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt={updatedAtLabel}
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <ExodusChoicesContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
