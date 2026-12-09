import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import Content from "@/data/drunken-goddess-reflux/cards.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/drunken-goddess-reflux";
const pageUrl = `${siteUrl}/drunken-goddess-reflux/cards`;
const gameTitle = "Drunken Goddess Reflux";

const metadataTitle = "Drunken Goddess Reflux Cards & Souls Guide";
const metadataDescription = "Compare card levels, Intoxication requirements, soul upgrades, liquor ABV and Femme’s rules. Plan stronger combinations and Overkill victories.";
const articleDescription = "Card effects and activation thresholds, soul purchases, liquor strengths, Femme’s Deception rules, upgrade priorities and calculations for safer selections and Overkill combinations.";
const pageDescription = "Look up Drunken Deception cards, find their associated souls and liquors, and decide which upgrades and combinations help your next showdown.";

const publishedAt = "2026-12-09";
const modifiedAt = "2026-12-09";
const updatedAt = "December 9, 2026";

const imageUrls = [
  `${siteUrl}/images/drunken-goddess-reflux/drunken-goddess-reflux-match-interface.webp`,
];

const toc = [
  { id: "card-list", label: "Drunken Deception Card List" },
  { id: "required-intoxication", label: "Required Intoxication and Card Levels" },
  { id: "soul-unlocks", label: "Seven Deadly Sins: Souls, Liquor and Cards" },
  { id: "hells-liquor", label: "Hell's Liquor and Special Drink Effects" },
  { id: "information-cards", label: "Check, Resetting Shot and Breakthrough" },
  { id: "attack-cards", label: "Demon's Blessing, Bell of Confusion and Double-Fist" },
  { id: "heaven-or-hell", label: "Heaven or Hell" },
  { id: "defensive-cards", label: "Cool Off, Doping and Demon's Liver" },
  { id: "pukey-kiss", label: "Pukey Kiss" },
  { id: "best-cards", label: "Best Cards and Soul Upgrade Priorities" },
  { id: "overkill", label: "How to Calculate Overkill" },
  { id: "card-combos", label: "Strong Card Combinations" },
  { id: "femmes-deception", label: "Femme's Deception and Rule Changes" },
  { id: "cursed-souls", label: "Cursed Souls" },
  { id: "coins", label: "How to Spend Coins Efficiently" },
];

const relatedLinks = [
  { href: "/drunken-goddess-reflux", label: "Walkthrough & Guide" },
  { href: "/drunken-goddess-reflux/endings", label: "Endings Guide" },
  { href: "/drunken-goddess-reflux/achievements", label: "Achievements Guide" },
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
    publishedTime: publishedAt,
    modifiedTime: modifiedAt,
    images: [
      {
        url: imageUrls[0],
        width: 1822,
        height: 1006,
        alt: "Check Lv.1 card with its Required Intoxication and the showdown interface",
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
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: gameTitle,
          item: `${siteUrl}${gameHref}`,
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
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      headline: metadataTitle,
      description: articleDescription,
      url: pageUrl,
      image: imageUrls,
      inLanguage: "en",
      datePublished: publishedAt,
      dateModified: modifiedAt,
      articleSection: "Drunken Goddess Reflux Guides",
      about: [
        {
          "@type": "VideoGame",
          name: gameTitle,
          alternateName: "PUKEY GODDESS SHOT TRICK",
          url: "https://store.steampowered.com/app/4150720/",
        },
        { "@type": "Thing", name: "Drunken Deception" },
        { "@type": "Thing", name: "Seven Deadly Sins" },
        { "@type": "Thing", name: "Hell’s Liquor" },
        { "@type": "Thing", name: "Femme’s Deception" },
        { "@type": "Thing", name: "Overkill" },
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
        description={pageDescription}
        gameTitle={gameTitle}
        gameHref={gameHref}
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt={updatedAt}
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <Content />
      </GuideArticlePage>
      <Footer />
    </>
  );
}
