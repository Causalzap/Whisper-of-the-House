import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import HungerProfessionsContent from "@/data/hunger/professions.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/hunger`;
const pageUrl = `${hubUrl}/professions`;

const metadataTitle =
  "HUNGER Professions Guide: Best Combinations & Crafting";

const metadataDescription =
  "Unlock professions in HUNGER, compare all nine gathering and crafting professions, choose the best combinations, level your trades, and learn new recipes.";

const articleTitle =
  "HUNGER Professions Guide: Which Professions Should You Choose?";

const articleDescription =
  "Complete Making Dough, learn complementary gathering and crafting professions, develop trade skills, unlock recipes, and produce useful equipment and supplies.";

const jsonLdDescription =
  "Compare HUNGER professions, including Scavenger, Naturalist, Conservator, Metallurgist, Outfitter, Cook, Physician, Artificer, and Gunsmith. Learn how profession slots, training ranks, gathering requirements, recipes, and crafting progression work.";

const modifiedAt = "2026-11-29";

const imageUrls = [
  `${siteUrl}/images/hunger/hunger-professions-overview.webp`,
  `${siteUrl}/images/hunger/hunger-learn-profession.webp`,
  `${siteUrl}/images/hunger/hunger-gathering-resource-node.webp`,
  `${siteUrl}/images/hunger/hunger-crafting-profession-requirements.webp`,
];

const toc = [
  { id: "unlock-professions", label: "Unlock Professions" },
  { id: "gathering-professions", label: "Gathering Professions" },
  { id: "crafting-professions", label: "Crafting Professions" },
  { id: "best-profession-combinations", label: "Best Profession Combinations" },
  { id: "solo-and-team-professions", label: "Solo and Team Professions" },
  { id: "gathering-and-refining", label: "Gathering and Refining" },
  { id: "profession-leveling", label: "Profession Leveling" },
  { id: "crafting-recipes", label: "Crafting Recipes" },
  { id: "forget-profession", label: "Change or Forget Professions" },
  { id: "profession-problems", label: "Profession and Crafting Problems" },
];

const relatedLinks = [
  {
    href: "/hunger",
    label: "HUNGER Beginner Progression Guide",
  },
  {
    href: "/hunger/eloise-quests#making-dough",
    label: "Complete Making Dough and Unlock Professions",
  },
  {
    href: "/hunger/items-to-keep",
    label: "Crafting Materials and Quest Items to Keep",
  },
  {
    href: "/hunger/best-classes",
    label: "Best Living for Solo and Team Expeditions",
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
          name: "Professions",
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

export default function HungerProfessionsPage() {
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
          <HungerProfessionsContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}