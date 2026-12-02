import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import HelaAchievementsContent from "@/data/hela-of-mice-and-magic/achievements.mdx";

import {
  helaAchievementCount,
  helaHiddenAchievementCount,
} from "@/data/checklists/hela-of-mice-and-magic/achievements";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/hela-of-mice-and-magic";
const pageUrl = `${siteUrl}${gameHref}/achievements`;
const imageBase = `${siteUrl}/images/hela-of-mice-and-magic`;

const metadataTitle =
  "Hela: of Mice & Magic Achievements Guide & Tracker";

const metadataDescription =
  `Track all ${helaAchievementCount} Hela Steam achievements, including hidden achievements, animal friendships, ability upgrades, brewing and special challenges.`;

const articleTitle =
  "Hela: of Mice & Magic Achievements: How Do You Unlock Them?";

const articleDescription =
  `Track all ${helaAchievementCount} Steam achievements, check hidden unlock requirements, and plan your remaining story, brewing, animal and exploration challenges.`;

const jsonLdDescription =
  `A Steam achievement checklist for Hela: of Mice & Magic covering ${helaAchievementCount} achievements, including ${helaHiddenAchievementCount} hidden achievements, story completion, movement abilities, stamina upgrades, animal friendships, Remedy ziplines and special challenges.`;

const imageUrls = [
  `${imageBase}/hela-brewing-mistakes-and-restart.webp`,
  `${imageBase}/hela-full-stamina-upgrade-reward.webp`,
];

const toc = [
  { id: "achievement-checklist", label: "Achievement checklist" },
  { id: "story-achievements", label: "Main story achievements" },
  { id: "ability-achievements", label: "Abilities and stamina" },
  { id: "animal-achievements", label: "Animal friendships" },
  { id: "brewing-achievements", label: "Brewing achievements" },
  { id: "remedy-ziplines", label: "Remedy ziplines" },
  { id: "ritual-and-air-challenges", label: "Ritual and movement challenges" },
  { id: "exploration-achievements", label: "Exploration achievements" },
  { id: "moose-and-mouse-achievements", label: "Moose and mouse challenges" },
];

const relatedLinks = [
  {
    href: gameHref,
    label: "Hela Walkthrough & Guide",
  },
  {
    href: `${gameHref}/brewing-recipes`,
    label: "Brewing Recipes & Remedies",
  },
  {
    href: `${gameHref}/abilities`,
    label: "Abilities & Stamina Upgrades",
  },
  {
    href: `${gameHref}/animal-friends`,
    label: "Animal Friends Unlock Guide",
  },
  {
    href: `${gameHref}/rituals`,
    label: "Rituals & Puzzle Solutions",
  },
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
    images: [
      {
        url: imageUrls[0],
        width: 1920,
        height: 1080,
        alt: "Brewing Field Guide explaining the three consecutive mistakes that spoil a brew for Toil And Trouble",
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
          name: "Hela: of Mice & Magic",
          item: `${siteUrl}${gameHref}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Achievements Guide & Tracker",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      headline: articleTitle,
      description: jsonLdDescription,
      url: pageUrl,
      image: imageUrls,
      inLanguage: "en",
      datePublished: "2026-12-02",
      dateModified: "2026-12-02",
      articleSection: "Hela: of Mice & Magic Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Hela: of Mice & Magic",
          url: `${siteUrl}${gameHref}`,
        },
        { "@type": "Thing", name: "Steam Achievements" },
        { "@type": "Thing", name: "Toil And Trouble" },
        { "@type": "Thing", name: "Little Chef" },
        { "@type": "Thing", name: "Whoosh!" },
        { "@type": "Thing", name: "Cogs Are Turning" },
        { "@type": "Thing", name: "The Great Trek" },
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
    },
  ],
};

export default function Page() {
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
          gameTitle="Hela: of Mice & Magic"
          gameHref={gameHref}
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 2, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <HelaAchievementsContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}