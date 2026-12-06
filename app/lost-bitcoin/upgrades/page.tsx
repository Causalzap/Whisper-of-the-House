import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import LostBitcoinUpgradesContent from "@/data/lost-bitcoin/upgrades.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/lost-bitcoin`;
const pageUrl = `${gameUrl}/upgrades`;
const metadataTitle = "Lost Bitcoin Best Upgrades & Skill Tree";
const metadataDescription = "Find the best upgrades in Lost Bitcoin, compare vacuum and magnet tools, earn coins faster, and choose the right upgrades for deeper exploration.";
const articleDescription = "Compare early purchases, furnace improvements, movement, search tools, and automation. Choose your next upgrade according to the material or task slowing you down.";
const datePublished = "2026-12-06";
const dateModified = "2026-12-06";

const imageUrls = [
  `${siteUrl}/images/lost-bitcoin/lost-bitcoin-sky-beam.webp`,
];

const toc = [
  { id: "best-early-upgrades", label: "Best Early-Game Upgrades" },
  { id: "make-money-fast", label: "How to Make Money Fast in Lost Bitcoin" },
  { id: "vacuum-vs-magnet", label: "Vacuum vs Magnet: Which Is Better?" },
  { id: "movement-upgrades", label: "Best Movement Upgrades for Deeper Excavation" },
  { id: "search-upgrades", label: "Best Search Upgrades" },
  { id: "automation-upgrades", label: "Collector Drone vs Scrap Miner" },
  { id: "factory-investment", label: "When Should You Unlock the Factory?" },
  { id: "maw-or-colossus", label: "Should You Build the Maw or Scrap Colossus First?" },
  { id: "late-game-upgrades", label: "Best Late-Game Upgrades" },
  { id: "upgrade-bottlenecks", label: "Which Upgrade Should You Buy Next?" },
];

const relatedLinks = [
  { href: "/lost-bitcoin", label: "Lost Bitcoin Walkthrough & Guide" },
  { href: "/lost-bitcoin/factory", label: "Factory & Automation Guide" },
  { href: "/lost-bitcoin/the-maw", label: "The Maw Guide" },
  { href: "/lost-bitcoin/usb-sticks", label: "USB Guide: How to Find Bitcoin" },
  { href: "/lost-bitcoin/scrap-colossus", label: "Scrap Colossus Guide" },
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
        width: 861,
        height: 353,
        alt: "Lost Bitcoin vacuum upgrade tree with Sky beam and Tube mail turbo",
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
        {
          "@type": "ListItem",
          position: 3,
          name: metadataTitle,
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
        { "@type": "Thing", name: "Skill tree" },
        { "@type": "Thing", name: "Furnace efficiency" },
        { "@type": "Thing", name: "Scrap vacuum" },
        { "@type": "Thing", name: "Magnet" },
        { "@type": "Thing", name: "Collection tools" },
        { "@type": "Thing", name: "Movement upgrades" },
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
        updatedAt="December 6, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <LostBitcoinUpgradesContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
