import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/abyssal-lapidary/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/abyssal-lapidary`;
const pageUrl = gameUrl;

const metadataTitle = "Abyssal Lapidary Guide";

const metadataDescription =
  "Learn how to process ore, earn money, complete commissions, upgrade your licence, craft jewellery, and manage Awareness in Abyssal Lapidary.";

const articleDescription =
  "Run Vermilion House, choose the right tools for extracting gems, and unlock faceting, jewellery and auctions. Find the Reserve Fund solution and key progression steps.";

// Date of the current content revision. Set the publication date when the route first goes live.
const modifiedDate = "2026-12-11";
const updatedAt = "December 11, 2026";

const imageUrls = [
  `${siteUrl}/images/abyssal-lapidary/abyssal-lapidary-stress-nodule.webp`,
];

const toc = [
  { id: "getting-started", label: "Getting Started in Vermilion House" },
  { id: "ore-processing", label: "How to Process Ore Without Ruining Gems" },
  { id: "money-and-reserve-fund", label: "Money and the Reserve Fund" },
  { id: "licence-progression", label: "Licence Progression" },
  { id: "commissions", label: "Complete Commissions" },
  { id: "faceting-and-jewellery", label: "Cut Gems and Craft Jewellery" },
  { id: "auctions-and-upgrades", label: "Auctions, Skills and Daily Buffs" },
  { id: "awareness-and-anomalies", label: "Awareness, Corruption and Strange Minerals" },
  { id: "locked-doors-and-stele", label: "Locked Doors, the Colossal Atlas and the First Stele" },
];

const relatedLinks = [
  { href: "/abyssal-lapidary/ore-list", label: "Abyssal Lapidary Ore List & Mineral Database" },
  { href: "/abyssal-lapidary/merchants", label: "Abyssal Lapidary Merchants & Mineral Sources" },
  { href: "/abyssal-lapidary/achievements", label: "Abyssal Lapidary Achievements Guide" },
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
    modifiedTime: modifiedDate,
    images: [
      {
        url: imageUrls[0],
        width: 1988,
        height: 1100,
        alt: "Ore workbench with the Head Loupe, Crude Citrine appraisal and Stress Nodules tutorial",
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
          name: "Abyssal Lapidary",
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
      dateModified: modifiedDate,
      articleSection: "Abyssal Lapidary Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Abyssal Lapidary",
          url: gameUrl,
        },
        { "@type": "Thing", name: "Ore processing" },
        { "@type": "Thing", name: "Licence progression" },
        { "@type": "Thing", name: "Commissions" },
        { "@type": "Thing", name: "Jewellery crafting" },
        { "@type": "Thing", name: "Awareness" },
        { "@type": "Thing", name: "Reserve Fund" },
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
        title={metadataTitle}
        description={articleDescription}
        gameTitle="Abyssal Lapidary"
        gameHref="/abyssal-lapidary"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        hideCurrentTitleInBreadcrumb={true}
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
