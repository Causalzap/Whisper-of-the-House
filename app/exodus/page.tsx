import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import ExodusContent from "@/data/exodus/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/exodus`;
const pageUrl = gameUrl;

const metadataTitle = "EXODUS Demo Walkthrough & Guide";
const metadataDescription =
  "Follow the EXODUS demo walkthrough through Khonsu Station, enter safe code 9473, solve Petrify puzzles, rescue the Kay and face Captain Irina Bruin.";
const articleDescription =
  "Follow Liberating the Kay from the supply dock to the Spawning Pools, with puzzle solutions, optional rescues and boss strategies.";

const contentUpdatedAt = "2026-12-12";
const updatedAtLabel = "December 12, 2026";

const imageUrls = [
  `${siteUrl}/images/exodus/exodus-final-boss-armor.webp`,
];
const imageAlt = "Captain Irina Bruin scan showing Invulnerable Armor and immunity to Takedowns";

const toc = [
  { id: "enter-khonsu-station", label: "Enter Khonsu Station" },
  { id: "livestone-caves", label: "Livestone Caves" },
  { id: "dying-zealot", label: "Dying Zealot" },
  { id: "find-kay-42c", label: "Find Kay 42C" },
  { id: "heat-exchange", label: "Heat Exchange and 42C" },
  { id: "neural-resonance-safe-code", label: "Neural-Resonance Safe Code" },
  { id: "unlock-petrify", label: "Unlock Petrify" },
  { id: "damaged-sector", label: "Damaged Sector" },
  { id: "plasma-beam-puzzle", label: "Plasma Beams and Platforms" },
  { id: "celestial-vault-armory", label: "Celestial Vault and Armory" },
  { id: "rescue-kay-13a", label: "Rescue 13A and Dragonscale Suit" },
  { id: "proto-matter", label: "Obtain Proto-Matter" },
  { id: "kay-prison", label: "Spawning Pools and Kay Prison" },
  { id: "captain-irina-bruin", label: "Captain Irina Bruin" },
  { id: "beacon-choice", label: "Final Beacon Choice" },
  { id: "demo-complete", label: "Demo Complete" },
];

const relatedLinks = [
  { href: "/exodus/choices", label: "Paladin vs Immortal Choices" },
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
        width: 1112,
        height: 553,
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
        { "@type": "Thing", name: "Liberating the Kay" },
        { "@type": "Thing", name: "Khonsu Station" },
        { "@type": "Thing", name: "Neural-Resonance safe" },
        { "@type": "Thing", name: "Petrify" },
        { "@type": "Thing", name: "Captain Irina Bruin" },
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
        hideCurrentTitleInBreadcrumb={true}
        updatedAt={updatedAtLabel}
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <ExodusContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
