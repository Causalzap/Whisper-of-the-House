import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import LostBitcoinUsbSticksContent from "@/data/lost-bitcoin/usb-sticks.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/lost-bitcoin`;
const pageUrl = `${gameUrl}/usb-sticks`;
const metadataTitle = "Lost Bitcoin USB Guide: How to Find Bitcoin";
const metadataDescription = "Find the Bitcoin wallet in Lost Bitcoin, protect and read USB sticks, search buried wrecks, open safes, and automate collection with the robot.";
const articleDescription = "Use Stick finder to distinguish the genuine Bitcoin stick, protect recovered USB sticks from the furnace, and find unread sticks in your automated collection systems.";
const datePublished = "2026-12-06";
const dateModified = "2026-12-06";

const imageUrls = [
  `${siteUrl}/images/lost-bitcoin/lost-bitcoin-wallet-found.webp`,
];

const toc = [
  { id: "find-the-real-bitcoin", label: "How to Find the Real Bitcoin Stick" },
  { id: "bitcoin-wreck-locations", label: "Where to Search for the Bitcoin Wallet" },
  { id: "identify-real-bitcoin-stick", label: "How to Tell If You Found the Real Bitcoin" },
  { id: "read-usb-sticks", label: "How to Read USB Sticks" },
  { id: "encrypted-usb-sticks", label: "Encrypted USB Sticks and Cracked" },
  { id: "protect-usb-sticks", label: "How to Stop USB Sticks From Being Burned" },
  { id: "burned-bitcoin-stick", label: "What Happens If You Burn the Real Bitcoin Stick?" },
  { id: "usb-search-upgrades", label: "Best Upgrades for Finding USB Sticks" },
  { id: "usb-reader-upgrades", label: "How to Read USB Sticks Faster" },
  { id: "crates-and-safes", label: "How to Open Crates and Safes" },
  { id: "robot-parts", label: "How to Find All Robot Parts" },
  { id: "robot-usb-automation", label: "How to Make the Robot Collect and Read USB Sticks" },
  { id: "automated-usb-collection", label: "Where Automatically Collected USB Sticks Go" },
  { id: "bitcoin-not-found", label: "What to Check If You Still Cannot Find Bitcoin" },
];

const relatedLinks = [
  { href: "/lost-bitcoin", label: "Lost Bitcoin Walkthrough & Guide" },
  { href: "/lost-bitcoin/upgrades", label: "Best Upgrades & Skill Tree" },
  { href: "/lost-bitcoin/factory", label: "Factory & Automation Guide" },
  { href: "/lost-bitcoin/scrap-colossus", label: "Scrap Colossus Guide" },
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
        width: 692,
        height: 540,
        alt: "Bitcoin wallet completion screen with reward, excavation statistics, and Keep playing option",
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
        { "@type": "Thing", name: "Bitcoin stick" },
        { "@type": "Thing", name: "Stick finder" },
        { "@type": "Thing", name: "USB reader" },
        { "@type": "Thing", name: "Stick guard" },
        { "@type": "Thing", name: "Robot repair parts" },
        { "@type": "Thing", name: "Stick scanner" },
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
        <LostBitcoinUsbSticksContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
