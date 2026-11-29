import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import HungerQuestsContent from "@/data/hunger/quests.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/hunger`;
const pageUrl = `${hubUrl}/quests`;

const metadataTitle =
  "HUNGER Quest Guide: Quest Order, NPCs & Progression";

const metadataDescription =
  "Find the HUNGER quest order for Eloise, Louis, Mr Sweet, Piro, and Reynauld. Check prerequisites, required items, Expedition maps, repeatable quests, and progression problems.";

const articleTitle =
  "HUNGER Quest Guide: Which Quests Should You Complete First?";

const articleDescription =
  "Follow the five NPC questlines, understand prerequisite objectives, combine quests on the same Expedition map, and resolve missing or unfinished tasks.";

const jsonLdDescription =
  "Follow quest progression in HUNGER for Eloise, Louis, Mr Sweet, Piro, and Reynauld. Check known quest prerequisites, required materials, map objectives, daily and weekly quests, quest turn-ins, and progression after death.";

const modifiedAt = "2026-11-29";

const imageUrls = [
  `${siteUrl}/images/hunger/hunger-early-quest-progression.webp`,
  `${siteUrl}/images/hunger/hunger-a-warm-welcome-quest.webp`,
  `${siteUrl}/images/hunger/hunger-expedition-quest-tracker.webp`,
  `${siteUrl}/images/hunger/hunger-quest-completed.webp`,
];

const toc = [
  { id: "quest-order", label: "Best Quest Order" },
  { id: "quest-givers", label: "Quest Givers" },
  { id: "quest-prerequisites", label: "Quest Prerequisites" },
  { id: "eloise-quests", label: "Eloise Quests" },
  { id: "louis-quests", label: "Louis Quests" },
  { id: "mr-sweet-quests", label: "Mr Sweet Quests" },
  { id: "piro-quests", label: "Piro Quests" },
  { id: "reynauld-quests", label: "Reynauld Quests" },
  { id: "quests-by-map", label: "Quests by Expedition Map" },
  { id: "quest-items-and-objectives", label: "Quest Items and Location Objectives" },
  { id: "repeatable-quests", label: "Daily, Weekly and Monthly Quests" },
  { id: "quest-progress-after-death", label: "Quest Progress After Death" },
  { id: "quest-turn-in", label: "Turn In Completed Quests" },
  { id: "quest-problems", label: "Quest Progression Problems" },
];

const relatedLinks = [
  {
    href: "/hunger/eloise-quests",
    label: "Eloise Quest Walkthrough and Cauldron Unlock",
  },
  {
    href: "/hunger/items-to-keep",
    label: "Quest Items to Keep and Required Quantities",
  },
  {
    href: "/hunger/extraction",
    label: "Complete a Successful Extraction",
  },
  {
    href: "/hunger/professions",
    label: "Unlock and Level Professions",
  },
  {
    href: "/hunger",
    label: "HUNGER Beginner Progression Walkthrough",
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
          name: "Quests",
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

export default function HungerQuestsPage() {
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
          <HungerQuestsContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}