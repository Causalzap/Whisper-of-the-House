import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import GameDiscoveryCta from "@/components/game-recommender/GameDiscoveryCta";

import HungerContent from "@/data/hunger/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const pageUrl = `${siteUrl}/hunger`;

const metadataTitle =
  "HUNGER Walkthrough & Beginner Guide: Quests and Progression";

const metadataDescription =
  "Start HUNGER with a complete beginner guide covering quests, classes, extraction, professions, items to keep, Masteries, Prestige, and the Cauldron unlock.";

const articleTitle =
  "HUNGER Walkthrough & Beginner Guide: How Do You Progress?";

const articleDescription =
  "Choose your first Living, survive Expeditions, complete quests, unlock professions, manage equipment, develop Masteries, and progress toward the Cauldron.";

const jsonLdDescription =
  "Learn how to progress in HUNGER from your first Expedition through character development, quests, extraction, equipment management, professions, Masteries, dungeons, and Cauldron access.";

const modifiedAt = "2026-11-29";

const imageUrls = [
  `${siteUrl}/images/hunger/hunger-mastery-tree-overview.webp`,
  `${siteUrl}/images/hunger/hunger-eva-abilities.webp`,
  `${siteUrl}/images/hunger/hunger-a-warm-welcome-quest.webp`,
  `${siteUrl}/images/hunger/hunger-extraction-timer.webp`,
  `${siteUrl}/images/hunger/hunger-level-up-rewards.webp`,
];

const toc = [
  { id: "guide-overview", label: "Choose Your Guide" },
  { id: "beginner-progression", label: "Beginner Progression" },
  { id: "choose-first-living", label: "Choose Your First Living" },
  { id: "starting-chateau", label: "Starting at the Château" },
  { id: "expedition-preparation", label: "Expedition Preparation" },
  { id: "first-expedition", label: "Your First Expedition" },
  { id: "expedition-decisions", label: "Explore or Extract?" },
  { id: "expedition-maps", label: "Expedition Maps" },
  { id: "early-unlocks", label: "Important Early Unlocks" },
  { id: "return-to-chateau", label: "Returning to the Château" },
  { id: "loot-and-stash", label: "Equipment and Stash" },
  { id: "recover-after-death", label: "Recover After Death" },
  { id: "masteries", label: "Masteries" },
  { id: "cauldron-progression", label: "Cauldron Progression" },
  { id: "advanced-expeditions", label: "Dungeons" },
  { id: "prestige", label: "Prestige" },
  { id: "progression-problems", label: "Progression Problems" },
];

const relatedLinks: { href: string; label: string }[] = [];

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

export default function HungerPage() {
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
          <HungerContent />
        </GuideArticlePage>

        <GameDiscoveryCta
          gameTitle="HUNGER"
          heading="Looking for another game after HUNGER?"
          description="Discover more extraction games, dark fantasy adventures, survival games, and cooperative experiences that match your preferred playstyle."
        />
      </main>

      <Footer />
    </>
  );
}