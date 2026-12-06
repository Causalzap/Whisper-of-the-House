import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import LostBitcoinScrapColossusContent from "@/data/lost-bitcoin/scrap-colossus.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/lost-bitcoin`;
const pageUrl = `${gameUrl}/scrap-colossus`;
const metadataTitle = "Lost Bitcoin Scrap Colossus Guide";
const metadataDescription = "Build and deploy the Scrap Colossus in Lost Bitcoin with material requirements, device recipes, production planning, assembly steps, and troubleshooting.";
const articleDescription = "Plan the Colossus project, divide materials between device production and direct deliveries, then assemble and deploy the robot to collect scrap and valuable finds.";
const datePublished = "2026-12-06";
const dateModified = "2026-12-06";

const imageUrls = [
  `${siteUrl}/images/lost-bitcoin/lost-bitcoin-scrap-colossus-assembly.webp`,
];

const toc = [
  { id: "unlock-scrap-colossus", label: "How to Unlock the Scrap Colossus" },
  { id: "scrap-colossus-materials", label: "Scrap Colossus Material Requirements" },
  { id: "device-plant-recipes", label: "Mini Excavator, Arcade Machine, and Mini-Bot Recipes" },
  { id: "production-material-budget", label: "How Much Sheet Metal and Plastic Do You Really Need?" },
  { id: "colossus-factory-layout", label: "Factory Layout for the Scrap Colossus" },
  { id: "colossus-production-time", label: "How Long Does It Take to Build the Scrap Colossus?" },
  { id: "finish-colossus-production", label: "What to Do When a Material Requirement Is Complete" },
  { id: "assemble-scrap-colossus", label: "How to Assemble the Scrap Colossus" },
  { id: "deploy-scrap-colossus", label: "How to Deploy the Scrap Colossus" },
  { id: "colossus-stats", label: "Scrap Colossus Capacity and Collection Range" },
  { id: "colossus-jet-mode", label: "Scrap Colossus Jet Mode" },
  { id: "colossus-not-appearing", label: "Why Is the Scrap Colossus Not Appearing?" },
  { id: "colossus-worth-it", label: "Is the Scrap Colossus Worth Building?" },
];

const relatedLinks = [
  { href: "/lost-bitcoin", label: "Lost Bitcoin Walkthrough & Guide" },
  { href: "/lost-bitcoin/factory", label: "Factory & Automation Guide" },
  { href: "/lost-bitcoin/the-maw", label: "The Maw Guide" },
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
        width: 698,
        height: 539,
        alt: "Scrap Colossus on the workbench during rocket backpack installation",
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
        { "@type": "Thing", name: "Scrap Colossus" },
        { "@type": "Thing", name: "Tool forge" },
        { "@type": "Thing", name: "Device plant" },
        { "@type": "Thing", name: "Mini excavator" },
        { "@type": "Thing", name: "Arcade machine" },
        { "@type": "Thing", name: "Mini-Bot" },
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
        <LostBitcoinScrapColossusContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
