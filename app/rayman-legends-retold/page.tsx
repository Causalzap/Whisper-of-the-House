import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import RaymanLegendsRetoldContent from "@/data/rayman-legends-retold/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Rayman Legends Retold";
const gameHref = "/rayman-legends-retold";
const gameUrl = `${siteUrl}${gameHref}`;
const pageUrl = gameUrl;

const metadataTitle = "Rayman Legends Retold Walkthrough & Guide";
const metadataDescription = "Progress through all six realms, free the five Guardians, unlock Fairy Radiance, and find hidden chests, music stages, and challenges.";
const articleDescription = "Follow the six realms of Rayman Legends Retold, including Guardian encounters, Dragon Rides, Teensie Gates, Fairy Radiance, musical stages, and post-game collection goals.";
const publishedAt = "2026-12-07";
const updatedAt = "2026-12-07";

const imageUrls = [
  `${siteUrl}/images/rayman-legends-retold/rayman-retold-first-guardian-progression-choice.webp`,
];

const toc = [
  { id: "world-progression", label: "World Progression and Unlocks" },
  { id: "old-teensie-kingdom", label: "Old Teensie Kingdom" },
  { id: "the-stinkbog", label: "The Stinkbog" },
  { id: "mystic-mesa", label: "Mystic Mesa" },
  { id: "the-iron-shell", label: "The Iron Shell" },
  { id: "mount-elysium", label: "Mount Elysium" },
  { id: "land-of-the-livid-dead", label: "Land of the Livid Dead" },
  { id: "post-game", label: "Post-Game and 100% Completion" },
];

const relatedLinks = [
  { href: "/rayman-legends-retold/secret-chests", label: "Hidden Keys & Chests" },
  { href: "/rayman-legends-retold/achievements", label: "Achievements & Trophy Guide" },
  { href: "/rayman-legends-retold/land-of-the-livid-dead", label: "Land of the Livid Dead Walkthrough" },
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
    publishedTime: publishedAt,
    modifiedTime: updatedAt,
    images: [
      {
        url: imageUrls[0],
        width: 1824,
        height: 962,
        alt: "Bubble Dreamer offers the choice to confront Grunderbite or explore the Stinkbog.",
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
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: gameTitle, item: gameUrl },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      headline: metadataTitle,
      description: articleDescription,
      url: pageUrl,
      image: imageUrls,
      inLanguage: "en",
      datePublished: publishedAt,
      dateModified: updatedAt,
      articleSection: "Rayman Legends Retold Guides",
      about: [
        { "@type": "VideoGame", name: gameTitle, url: gameUrl },
        { "@type": "Thing", name: "Guardian progression" },
        { "@type": "Thing", name: "Tree of Tranquility" },
        { "@type": "Thing", name: "Teensie Gates" },
        { "@type": "Thing", name: "Dragon Rides" },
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
          __html: JSON.stringify(jsonLd),
        }}
      />

      <GuideArticlePage
        title={metadataTitle}
        description="Free the five Guardians, decide when to move on to the next realm, and unlock the final battle. Find the route through all six worlds and the activities worth returning for."
        gameTitle={gameTitle}
        gameHref={gameHref}
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        hideCurrentTitleInBreadcrumb={true}
        updatedAt="December 7, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <RaymanLegendsRetoldContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
