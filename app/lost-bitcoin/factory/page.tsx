import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import LostBitcoinFactoryContent from "@/data/lost-bitcoin/factory.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/lost-bitcoin`;
const pageUrl = `${gameUrl}/factory`;
const metadataTitle = "Lost Bitcoin Factory & Automation Guide";
const metadataDescription = "Build an automated factory in Lost Bitcoin, connect machines, sort scrap, protect USB sticks, find crafting recipes, and fix production bottlenecks.";
const articleDescription = "Set up your first selling route, expand into metal and plastic manufacturing, and keep materials moving between machines, the Tool forge, and Loading docks.";
const datePublished = "2026-12-06";
const dateModified = "2026-12-06";

const imageUrls = [
  `${siteUrl}/images/lost-bitcoin/lost-bitcoin-beginner-factory-layout.webp`,
];

const toc = [
  { id: "unlock-factory", label: "How to Unlock the Factory" },
  { id: "beginner-factory-layout", label: "Beginner Factory Layout" },
  { id: "sorting-gate", label: "How to Use the Sorting Gate" },
  { id: "vault", label: "How to Protect USB Sticks and Other Finds" },
  { id: "metal-production", label: "How to Produce Metal Ingots and Sheet Metal" },
  { id: "plastic-production", label: "How to Produce Plastic Plates and Filament" },
  { id: "factory-recipes", label: "Lost Bitcoin Factory Recipes" },
  { id: "tool-forge-supply", label: "How to Supply the Tool Forge" },
  { id: "conveyor-connections", label: "Conveyor Connections and Factory Logistics" },
  { id: "machine-costs", label: "Factory Machines and Building Costs" },
  { id: "refinery", label: "How to Use the Refinery" },
  { id: "factory-income", label: "How to Make More Money With the Factory" },
  { id: "factory-not-working", label: "Why Is Your Factory Not Working?" },
];

const relatedLinks = [
  { href: "/lost-bitcoin", label: "Lost Bitcoin Walkthrough & Guide" },
  { href: "/lost-bitcoin/upgrades", label: "Best Upgrades & Skill Tree" },
  { href: "/lost-bitcoin/the-maw", label: "The Maw Guide" },
  { href: "/lost-bitcoin/scrap-colossus", label: "Scrap Colossus Guide" },
  { href: "/lost-bitcoin/usb-sticks", label: "USB Guide: How to Find Bitcoin" },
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
        alt: "Compact factory layout with metal and plastic processing lines and a central Tool forge",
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
        { "@type": "Thing", name: "Factory automation" },
        { "@type": "Thing", name: "Factory machines" },
        { "@type": "Thing", name: "Manufacturing recipes" },
        { "@type": "Thing", name: "Sorting gate" },
        { "@type": "Thing", name: "Vault" },
        { "@type": "Thing", name: "Tool forge" },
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
        <LostBitcoinFactoryContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
