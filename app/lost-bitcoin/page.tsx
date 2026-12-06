import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import LostBitcoinContent from "@/data/lost-bitcoin/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/lost-bitcoin`;
const pageUrl = gameUrl;
const metadataTitle = "Lost Bitcoin Walkthrough & Guide";
const metadataDescription = "Progress through Lost Bitcoin from your first scrap collection to the Bitcoin wallet, with factory tips, deep-layer tools, wreck exploration, and cleanup.";
const articleDescription = "Start with basic collection tools, develop your income, and work through the heap toward the Bitcoin wallet. Factory manufacturing and endgame cleanup are optional goals.";
const datePublished = "2026-12-06";
const dateModified = "2026-12-06";

const imageUrls = [
  `${siteUrl}/images/lost-bitcoin/lost-bitcoin-beginner-factory-layout.webp`,
];

const toc = [
  { id: "how-progression-works", label: "How Progression Works in Lost Bitcoin" },
  { id: "getting-started", label: "Getting Started: Your First Scrap and Upgrades" },
  { id: "early-treasure-and-robot", label: "Find Crates and Repair the Robot" },
  { id: "mid-game-collection", label: "Progress Into Heavier Scrap" },
  { id: "unlock-the-factory", label: "Unlock and Build Your First Factory" },
  { id: "build-the-maw", label: "Build the Maw to Improve Your Vacuum" },
  { id: "deep-heap-exploration", label: "Explore the Deeper Layers of the Heap" },
  { id: "wreck-exploration", label: "Find and Explore the Buried Wrecks" },
  { id: "find-bitcoin", label: "Find the Real Bitcoin Wallet" },
  { id: "bitcoin-ending", label: "What Happens When You Find Bitcoin?" },
  { id: "scrap-colossus", label: "Should You Build the Scrap Colossus?" },
  { id: "late-game-cleanup", label: "Clear the Rest of the Junkyard" },
  { id: "last-pieces", label: "What If Only a Few Pieces of Scrap Remain?" },
  { id: "completion-goals", label: "Bitcoin, Rock Bottom, and 100% Completion" },
  { id: "co-op-progression", label: "Playing Lost Bitcoin in Co-op" },
];

const relatedLinks = [
  { href: "/lost-bitcoin/upgrades", label: "Best Upgrades & Skill Tree" },
  { href: "/lost-bitcoin/factory", label: "Factory & Automation Guide" },
  { href: "/lost-bitcoin/the-maw", label: "The Maw Guide" },
  { href: "/lost-bitcoin/scrap-colossus", label: "Scrap Colossus Guide" },
  { href: "/lost-bitcoin/usb-sticks", label: "USB Guide: How to Find Bitcoin" },
  { href: "/lost-bitcoin/achievements", label: "Achievements Guide" },
];

export const metadata: Metadata = {
  title: metadataTitle,
  description: metadataDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "article",
    url: pageUrl,
    title: metadataTitle,
    description: metadataDescription,
    siteName: "Whisper of the House",
    publishedTime: datePublished,
    modifiedTime: dateModified,
    images: [
      {
        url: imageUrls[0],
        width: 1920,
        height: 1080,
        alt: "Metal and plastic production lines around the Tool forge in Lost Bitcoin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: metadataTitle,
    description: metadataDescription,
    images: [imageUrls[0]],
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
          name: "Lost Bitcoin",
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
      },
      headline: metadataTitle,
      description: articleDescription,
      url: pageUrl,
      image: imageUrls,
      inLanguage: "en",
      datePublished,
      dateModified,
      articleSection: "Lost Bitcoin Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Lost Bitcoin",
          url: gameUrl,
        },
        { "@type": "Thing", name: "Game progression" },
        { "@type": "Thing", name: "Scrap collection" },
        { "@type": "Thing", name: "Factory automation" },
        { "@type": "Thing", name: "Buried wrecks" },
        { "@type": "Thing", name: "Bitcoin stick" },
        { "@type": "Thing", name: "Heap cleanup" },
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
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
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
        gameTitle="Lost Bitcoin"
        gameHref="/lost-bitcoin"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        hideCurrentTitleInBreadcrumb
        updatedAt="December 6, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <LostBitcoinContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
