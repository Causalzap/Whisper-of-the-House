import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import KeycardsContent from "@/data/probably-stolen/keycards.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/probably-stolen`;
const pageUrl = `${hubUrl}/keycards`;

const metadataTitle =
  "Probably Stolen Keycards Guide: Supply Crates & Evidence Locker";

const metadataDescription =
  "Open Supply Crates and Evidence Lockers in Probably Stolen, use the Desequencer, unlock Ruined Machines and understand Hacked Blank Keycards.";

const articleTitle =
  "How Do You Get Keycards and Open Supply Crates in Probably Stolen?";

const articleDescription =
  "Match Disposable Keycards to department crates, use the Cryptographic Desequencer, open Evidence Lockers and Ruined Machine Card Swipers, and understand the Underground Exchange and Hacked Blank Keycard.";

const imageUrls = [
  `${siteUrl}/images/probably-stolen/keycards-command-card.webp`,
  `${siteUrl}/images/probably-stolen/keycards-security-crate-locked.webp`,
  `${siteUrl}/images/probably-stolen/keycards-thief-evidence-locker.webp`,
  `${siteUrl}/images/probably-stolen/keycards-desequencer-machine.webp`,
  `${siteUrl}/images/probably-stolen/keycards-desequencer-blank-input.webp`,
  `${siteUrl}/images/probably-stolen/keycards-security-card-output.webp`,
  `${siteUrl}/images/probably-stolen/keycards-evidence-locker-locked.webp`,
  `${siteUrl}/images/probably-stolen/keycards-underground-exchange.webp`,
  `${siteUrl}/images/probably-stolen/salvage-large-machine-card-swiper.webp`,
];

const heroImage =
  `${siteUrl}/images/probably-stolen/keycards-security-crate-locked.webp`;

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
    images: [
      {
        url: heroImage,
        alt: "A locked Security Department Supply Crate in Probably Stolen showing that an Access Keycard is required",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: metadataTitle,
    description: metadataDescription,
    images: [heroImage],
  },
};

const toc = [
  { id: "keycard-matches", label: "Which Keycard Opens Each Crate?" },
  { id: "ruined-machine-keycard", label: "Ruined Machine Card Swipers" },
  { id: "get-keycards", label: "How to Get Keycards" },
  { id: "cryptographic-desequencer", label: "Cryptographic Desequencer" },
  { id: "evidence-locker", label: "Open the Evidence Locker" },
  { id: "crate-rewards", label: "Supply Crate Rewards" },
  { id: "underground-exchange", label: "Underground Exchange" },
  { id: "hacked-blank-keycard", label: "Hacked Blank Keycard" },
  { id: "keycard-problems", label: "Keycard Problems & Fixes" },
];

const relatedLinks = [
  { href: "/probably-stolen", label: "Probably Stolen Walkthrough & Guide" },
  { href: "/probably-stolen/factions", label: "Factions & Black Market Reputation" },
  { href: "/probably-stolen/security-investigation", label: "Security Investigation & Contraband" },
  { href: "/probably-stolen/money-making", label: "Money-Making Planner" },
  { href: "/probably-stolen/water-purification", label: "Pure Water & Filtering" },
  { href: "/probably-stolen/salvage", label: "Salvage: Recycler & Deconstructor" },
  { href: "/probably-stolen/eleanor#eleanor-uncle", label: "Eleanor’s Care Package" },
];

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
          name: "Probably Stolen",
          item: hubUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Keycards",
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
      },
      headline: articleTitle,
      description: articleDescription,
      image: imageUrls,
      inLanguage: "en",
      datePublished: "2026-11-22",
      dateModified: "2026-12-13",
      about: [
        {
          "@type": "VideoGame",
          name: "Probably Stolen",
        },
        {
          "@type": "Thing",
          name: "Disposable Keycards",
        },
        {
          "@type": "Thing",
          name: "Security and Command Keycards",
        },
        {
          "@type": "Thing",
          name: "Department Supply Crates",
        },
        {
          "@type": "Thing",
          name: "Security Department Evidence Locker",
        },
        {
          "@type": "Thing",
          name: "Cryptographic Desequencer",
        },
        {
          "@type": "Thing",
          name: "Desequencer Chips and Keycard programming",
        },
        {
          "@type": "Thing",
          name: "Supply Crate rewards",
        },
        {
          "@type": "Thing",
          name: "Underground Exchange",
        },
        {
          "@type": "Thing",
          name: "Hacked Blank Keycard",
        },
        {
          "@type": "Thing",
          name: "Ruined Machine Card Swipers",
        },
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
      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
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
        title={articleTitle}
        description={articleDescription}
        gameTitle="Probably Stolen"
        gameHref="/probably-stolen"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt="December 13, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <KeycardsContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
