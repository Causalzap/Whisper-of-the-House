import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import HungerExtractionContent from "@/data/hunger/extraction.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/hunger`;
const pageUrl = `${hubUrl}/extraction`;

const metadataTitle =
  "HUNGER Extraction Guide: Balloons, Red Smoke & Lockbox";

const metadataDescription =
  "Learn how to extract in HUNGER, find extraction points, use balloons, understand red smoke and extraction timers, unlock hidden exits, and protect items with a Lockbox.";

const articleTitle =
  "HUNGER Extraction Guide: How Do You Extract and Keep Your Loot?";

const articleDescription =
  "Find available extraction points, complete balloon departures, understand Deadsmoke and death penalties, and protect valuable items with the Lockbox.";

const jsonLdDescription =
  "Learn how extraction works in HUNGER, including Expedition maps, balloon availability, the 30-second extraction timer, Deadsmoke, hidden extraction points, death penalties, Hidden Sherpa, and Lockbox protection.";

const modifiedAt = "2026-11-29";

const imageUrls = [
  `${siteUrl}/images/hunger/hunger-extraction-balloon.webp`,
  `${siteUrl}/images/hunger/hunger-sarlat-farm-map.webp`,
  `${siteUrl}/images/hunger/hunger-study-expedition-map.webp`,
  `${siteUrl}/images/hunger/hunger-extraction-timer.webp`,
  `${siteUrl}/images/hunger/hunger-extraction-red-smoke.webp`,
  `${siteUrl}/images/hunger/hunger-hidden-sherpa-mastery.webp`,
  `${siteUrl}/images/hunger/hunger-alternate-escape-mastery.webp`,
];

const toc = [
  { id: "how-to-extract", label: "How to Extract" },
  { id: "extraction-points", label: "Find Extraction Points" },
  { id: "extraction-timer", label: "30-Second Extraction Timer" },
  { id: "red-smoke", label: "Red Smoke and Deadsmoke" },
  { id: "when-to-extract", label: "When to Extract" },
  { id: "death-penalty", label: "What You Lose When You Die" },
  { id: "lockbox", label: "Lockbox Protection" },
  { id: "hidden-extraction", label: "Hidden Extraction Points" },
  { id: "extraction-problems", label: "Extraction Problems" },
  { id: "extraction-checklist", label: "Extraction Checklist" },
];

const relatedLinks = [
  {
    href: "/hunger",
    label: "HUNGER Beginner Walkthrough and Progression",
  },
  {
    href: "/hunger/eloise-quests",
    label: "Unlock the Silver Pocket and Cauldron",
  },
  {
    href: "/hunger/items-to-keep",
    label: "Which Items Should You Keep or Sell?",
  },
  {
    href: "/hunger/quests",
    label: "Quest Progression and Objectives After Death",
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
          name: "Extraction",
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

export default function HungerExtractionPage() {
  return (
    <>
      <Header />

      <main>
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
          updatedAt="November 29, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <HungerExtractionContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}