import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import HiddenChestsContent from "@/data/rayman-legends-retold/secret-chests.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Rayman Legends Retold";
const gameHref = "/rayman-legends-retold";
const gameUrl = `${siteUrl}${gameHref}`;
const pageUrl = `${gameUrl}/secret-chests`;

const metadataTitle = "Rayman Legends Retold All Hidden Keys & Chests Locations";
const metadataDescription = "Find all six hidden chests in Rayman Legends Retold, locate Golden Keys and key fragments, and unlock the Treasure Hunt achievement.";
const articleDescription = "Locations and routes for the six hidden chests and fifteen key and fragment pickups, including timed hunts in The Stinkbog and Mount Elysium and Fairy Radiance puzzles in Land of the Livid Dead.";
const publishedAt = "2026-12-07";
const updatedAt = "2026-12-07";

const imageUrls = [
  `${siteUrl}/images/rayman-legends-retold/rayman-retold-mount-elysium-chest.webp`,
];

const toc = [
  { id: "chest-checklist", label: "Hidden Chests and Costume Rewards" },
  { id: "old-teensie-kingdom", label: "Old Teensie Kingdom" },
  { id: "the-stinkbog", label: "The Stinkbog" },
  { id: "mystic-mesa", label: "Mystic Mesa" },
  { id: "the-iron-shell", label: "The Iron Shell" },
  { id: "mount-elysium", label: "Mount Elysium" },
  { id: "land-of-the-livid-dead", label: "Land of the Livid Dead" },
  { id: "treasure-hunt", label: "Treasure Hunt Achievement" },
];

const relatedLinks = [
  { href: "/rayman-legends-retold", label: "Walkthrough & Guide" },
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
        width: 1094,
        height: 902,
        alt: "Hidden chest in the Mount Elysium pavilion in front of a heart sculpture.",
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
        { "@type": "ListItem", position: 3, name: metadataTitle, item: pageUrl },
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
        { "@type": "Thing", name: "Golden Keys" },
        { "@type": "Thing", name: "Key fragments" },
        { "@type": "Thing", name: "Treasure Hunt" },
        { "@type": "Thing", name: "Costumes" },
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
        description="Three complete Golden Keys and twelve fragments unlock the six hidden chests. Find each pickup, follow the timed routes, and collect the costume rewards."
        gameTitle={gameTitle}
        gameHref={gameHref}
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt="December 7, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <HiddenChestsContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
