import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import HelaBrewingRecipesContent from "@/data/hela-of-mice-and-magic/brewing-recipes.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/hela-of-mice-and-magic";
const pageUrl = `${siteUrl}${gameHref}/brewing-recipes`;
const imageBase = `${siteUrl}/images/hela-of-mice-and-magic`;

const metadataTitle =
  "Hela: of Mice & Magic Brewing Recipes & Remedies";

const metadataDescription =
  "Learn Hela brewing recipes, ingredient counts, potion instructions, Tailwind, Recollector, Matchmaker, and how to restart failed brews.";

const articleTitle =
  "Hela: of Mice & Magic Brewing Recipes: How Do You Brew Potions and Remedies?";

const articleDescription =
  "Prepare ability brews and villager Remedies, follow the correct kitchen operations, and recover from brewing mistakes.";

const jsonLdDescription =
  "Find ingredients and brewing instructions for Arctic Tonic, Flying Soup, Jump Mixture, Plunge Boost, Stamina Sip, Tailwind, Recollector and Matchmaker, plus Stamina Slurp collection requirements and brewing failure recovery.";

const imageUrls = [
  `${imageBase}/hela-stamina-sip-brew-complete.webp`,
  `${imageBase}/hela-jump-mixture-recipe-page-1.webp`,
  `${imageBase}/hela-tailwind-recipe-page-1.webp`,
  `${imageBase}/hela-recollector-recipe-page-2.webp`,
  `${imageBase}/hela-matchmaker-recipe-page-2.webp`,
  `${imageBase}/hela-brewing-mistakes-and-restart.webp`,
];

const toc = [
  { id: "how-to-brew", label: "How to brew" },
  { id: "brewing-recipes", label: "Brewing recipes" },
  { id: "arctic-tonic", label: "Arctic Tonic" },
  { id: "flying-soup", label: "Flying Soup" },
  { id: "jump-mixture", label: "Jump Mixture" },
  { id: "plunge-boost", label: "Plunge Boost" },
  { id: "stamina-sip", label: "Stamina Sip" },
  { id: "stamina-slurp", label: "Stamina Slurp" },
  { id: "tailwind", label: "Tailwind" },
  { id: "recollector", label: "Recollector" },
  { id: "matchmaker", label: "Matchmaker" },
  { id: "finding-ingredients", label: "Finding ingredients" },
  { id: "brew-failed", label: "Brewing failures" },
];

const relatedLinks = [
  {
    href: `${gameHref}/abilities`,
    label: "Abilities & Stamina Upgrades",
  },
  {
    href: `${gameHref}/rituals`,
    label: "Rituals & Puzzle Solutions",
  },
  {
    href: `${gameHref}/animal-friends`,
    label: "Animal Friends Unlock Guide",
  },
  {
    href: `${gameHref}/achievements`,
    label: "Achievements Guide & Tracker",
  },
  {
    href: gameHref,
    label: "Hela Walkthrough & Guide",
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
        alt: "Stamina Sip Brew Complete notification at the Witch's brewing station",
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
          name: "Brewing Recipes & Remedies",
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
        { "@type": "Thing", name: "Brewing" },
        { "@type": "Thing", name: "Recipe Book" },
        { "@type": "Thing", name: "Glimmer" },
        { "@type": "Thing", name: "Tailwind" },
        { "@type": "Thing", name: "Recollector" },
        { "@type": "Thing", name: "Matchmaker" },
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
          <HelaBrewingRecipesContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}