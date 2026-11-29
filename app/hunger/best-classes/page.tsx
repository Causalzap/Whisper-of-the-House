import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import HungerBestClassesContent from "@/data/hunger/best-classes.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/hunger`;
const pageUrl = `${hubUrl}/best-classes`;

const metadataTitle =
  "HUNGER Best Classes: All 6 Living, Abilities & Solo Picks";

const metadataDescription =
  "Compare all six HUNGER classes, including Eva, Hugo, Gabriel, Serine, Marie, and Otto. Find the best Living for solo play, PvP, PvE, and team compositions.";

const articleTitle =
  "HUNGER Best Classes: Which Living Should You Choose?";

const articleDescription =
  "Compare character abilities, choose a Living for solo or team Expeditions, unlock additional Psyche Seeds, and develop character combinations through Prestige.";

const jsonLdDescription =
  "Compare Eva, Hugo, Gabriel, Serine, Marie, and Otto in HUNGER, including their Passive, Tactical, and Ultimate abilities, solo recommendations, PvP and PvE strengths, duo and trio compositions, Psyche Seeds, and shared character abilities.";

const modifiedAt = "2026-11-29";

const imageUrls = [
  `${siteUrl}/images/hunger/hunger-eva-abilities.webp`,
  `${siteUrl}/images/hunger/hunger-hugo-abilities.webp`,
  `${siteUrl}/images/hunger/hunger-gabriel-abilities.webp`,
  `${siteUrl}/images/hunger/hunger-serine-abilities.webp`,
  `${siteUrl}/images/hunger/hunger-marie-abilities.webp`,
  `${siteUrl}/images/hunger/hunger-otto-abilities.webp`,
];

const toc = [
  { id: "best-class-overview", label: "Best Class Overview" },
  { id: "living-abilities", label: "Living Abilities" },
  { id: "eva", label: "Eva" },
  { id: "hugo", label: "Hugo" },
  { id: "gabriel", label: "Gabriel" },
  { id: "serine", label: "Serine" },
  { id: "marie", label: "Marie" },
  { id: "otto", label: "Otto" },
  { id: "best-solo-class", label: "Best Solo Class" },
  { id: "best-team-compositions", label: "Best Duo and Trio Compositions" },
  { id: "unlock-characters", label: "Unlock More Characters" },
  { id: "shared-abilities", label: "Shared Abilities and Prestige" },
  { id: "character-selection-mistakes", label: "Character Selection Mistakes" },
];

const relatedLinks = [
  {
    href: "/hunger",
    label: "HUNGER Beginner Walkthrough",
  },
  {
    href: "/hunger#masteries",
    label: "Masteries and Character Development",
  },
  {
    href: "/hunger/professions",
    label: "Best Profession Combinations",
  },
  {
    href: "/hunger/extraction",
    label: "Extraction and Survival Mechanics",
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
          name: "Best Classes",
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

export default function HungerBestClassesPage() {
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
          <HungerBestClassesContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}