import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import LostBitcoinAchievementsContent from "@/data/lost-bitcoin/achievements.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/lost-bitcoin`;
const pageUrl = `${gameUrl}/achievements`;
const metadataTitle = "Lost Bitcoin Achievements Guide";
const metadataDescription = "Unlock all 44 Lost Bitcoin achievements with an interactive checklist, hidden achievement requirements, cat shelter tips, trophies, and cleanup help.";
const articleDescription = "Track all 44 achievements, plan special challenges before buying upgrades, and work through the robot, cat shelter, trophies, manufacturing projects, and final cleanup.";
const datePublished = "2026-12-06";
const dateModified = "2026-12-06";

const imageUrls = [
  `${siteUrl}/images/lost-bitcoin/lost-bitcoin-all-five-trophies.webp`,
];

const toc = [
  { id: "achievement-checklist", label: "Lost Bitcoin Achievement Checklist" },
  { id: "special-challenges", label: "By Hand and Better Together" },
  { id: "furnace-economy", label: "Furnace, Earnings, and Ember Streak Achievements" },
  { id: "usb-treasure", label: "USB, Treasure, and Hidden Furnace Achievements" },
  { id: "robot-cat", label: "Robot and Cat Achievements" },
  { id: "exploration-trophies", label: "Exploration, Wreck Diver, and Trophy Hunter" },
  { id: "factory-upgrades", label: "Factory and Manufacturing Achievements" },
  { id: "heap-cleanup", label: "Heap Cleanup and Spotless" },
];

const relatedLinks = [
  { href: "/lost-bitcoin", label: "Lost Bitcoin Walkthrough & Guide" },
  { href: "/lost-bitcoin/usb-sticks", label: "USB Guide: How to Find Bitcoin" },
  { href: "/lost-bitcoin/upgrades", label: "Best Upgrades & Skill Tree" },
  { href: "/lost-bitcoin/factory", label: "Factory & Automation Guide" },
  { href: "/lost-bitcoin/the-maw", label: "The Maw Guide" },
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
        width: 900,
        height: 585,
        alt: "Completed trophy cabinet in Lost Bitcoin showing five of five trophies and the collection bonus",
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
        { "@type": "Thing", name: "Steam achievements" },
        { "@type": "Thing", name: "Hidden achievements" },
        { "@type": "Thing", name: "By Hand" },
        { "@type": "Thing", name: "All for Nothing" },
        { "@type": "Thing", name: "Trophy Hunter" },
        { "@type": "Thing", name: "Spotless" },
        { "@type": "Thing", name: "Cat shelter" },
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
        <LostBitcoinAchievementsContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
