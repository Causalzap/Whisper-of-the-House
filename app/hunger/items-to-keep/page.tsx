import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import HungerItemsToKeepContent from "@/data/hunger/items-to-keep.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/hunger`;
const pageUrl = `${hubUrl}/items-to-keep`;

const metadataTitle =
  "HUNGER Items to Keep: Quest Items, Loot & Stash Guide";

const metadataDescription =
  "Find HUNGER quest item quantities and loot sources, including daily, weekly, and monthly requirements. Save useful keys, sell surplus, and expand your Stash.";

const articleTitle =
  "HUNGER Items to Keep: What Should You Save, Sell or Store?";

const articleDescription =
  "Find materials for current and upcoming quests, choose which loot to keep or sell, reserve useful keys, and expand your Stash with compatible equipment.";

const jsonLdDescription =
  "Check quest material quantities, suggested loot sources, daily, weekly and monthly quest supplies, key preparation, crafting ingredients, sale value, and Stash expansion in HUNGER.";

const modifiedAt = "2026-12-04";

const imageUrls = [
  `${siteUrl}/images/hunger/hunger-quest-item-indicator.webp`,
  `${siteUrl}/images/hunger/hunger-stash-reputation-lock.webp`,
  `${siteUrl}/images/hunger/hunger-stash-weapon-sling.webp`,
  `${siteUrl}/images/hunger/hunger-stash-capacity-full.webp`,
];

const toc = [
  { id: "loot-priority", label: "Which Items to Keep" },
  { id: "quest-items-to-keep", label: "Quest Item Requirements" },
  { id: "repeatable-quest-items", label: "Daily and Weekly Quest Items" },
  { id: "loot-value", label: "Loot Value and Selling" },
  { id: "keys-and-recipes", label: "Keys, Recipes and Schemas" },
  { id: "consumables-and-equipment", label: "Medicines and Equipment" },
  { id: "crafting-materials", label: "Crafting Materials" },
  { id: "stash-expansion", label: "Increase Stash Size" },
  { id: "stash-management", label: "Manage a Full Stash" },
  { id: "inventory-problems", label: "Inventory Problems" },
];

const relatedLinks = [
  {
    href: "/hunger/quests",
    label: "Quest Order and NPC Objectives",
  },
  {
    href: "/hunger/eloise-quests",
    label: "Eloise Quest Materials and Book Locations",
  },
  {
    href: "/hunger/professions",
    label: "Professions and Crafting Recipes",
  },
  {
    href: "/hunger/extraction",
    label: "Protect Loot With the Lockbox",
  },
  {
    href: "/hunger#recover-after-death",
    label: "Recover Equipment After an Unsuccessful Expedition",
  },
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
    siteName: "Whisper of the House",
    title: metadataTitle,
    description: metadataDescription,
    images: imageUrls,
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
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Whisper of the House",
      url: siteUrl,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Whisper of the House",
      url: siteUrl,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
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
          name: "HUNGER",
          item: hubUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Items to Keep",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: articleTitle,
      description: jsonLdDescription,
      image: imageUrls,
      inLanguage: "en",
      dateModified: modifiedAt,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      about: {
        "@type": "VideoGame",
        name: "HUNGER",
      },
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      author: {
        "@id": `${siteUrl}/#organization`,
      },
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ],
};

export default function HungerItemsToKeepPage() {
  return (
    <>
      <Header />

      <div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <GuideArticlePage
          title={articleTitle}
          description={articleDescription}
          gameTitle="HUNGER"
          gameHref="/hunger"
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 4, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <HungerItemsToKeepContent />
        </GuideArticlePage>
      </div>

      <Footer />
    </>
  );
}