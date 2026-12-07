import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import AchievementsContent from "@/data/rayman-legends-retold/achievements.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Rayman Legends Retold";
const gameHref = "/rayman-legends-retold";
const gameUrl = `${siteUrl}${gameHref}`;
const pageUrl = `${gameUrl}/achievements`;

const metadataTitle = "Rayman Legends Retold Achievements & Trophy Guide";
const metadataDescription = "Track all 50 Rayman Legends Retold achievements, including hidden trophies, Teensies, medals, dragon rides, Kung Foot, and special unlock requirements.";
const articleDescription = "An achievement checklist and completion advice for Rayman Legends Retold, covering 50 Steam achievements, hidden objectives, Teensie rescues, medals, musical rewards, Dragon Rides, Kung Foot and the Cave of Trials.";
const publishedAt = "2026-12-07";
const updatedAt = "2026-12-07";

const imageUrls = [
  `${siteUrl}/images/rayman-legends-retold/rayman-retold-invaded-teensie-rescue.webp`,
];

const toc = [
  { id: "achievement-checklist", label: "All 50 Achievements Checklist" },
  { id: "story-achievements", label: "Story and World Map Achievements" },
  { id: "collection-achievements", label: "Teensies, Cups, and Lum Medals" },
  { id: "music-achievements", label: "Musical Level Achievements" },
  { id: "dragon-ride-achievements", label: "Dragon Ride Achievements" },
  { id: "challenge-achievements", label: "Kung Foot and Cave of Trials Achievements" },
  { id: "chest-costume-achievements", label: "Hidden Chests and Costume Achievements" },
  { id: "special-achievements", label: "Special Actions and Hidden Achievements" },
];

const relatedLinks = [
  { href: "/rayman-legends-retold", label: "Walkthrough & Guide" },
  { href: "/rayman-legends-retold/secret-chests", label: "Hidden Keys & Chests" },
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
        width: 1024,
        height: 1008,
        alt: "Three rescued Teensies and their reward cups at the end of an Invaded level.",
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
        { "@type": "Thing", name: "Steam achievements" },
        { "@type": "Thing", name: "PlayStation trophies" },
        { "@type": "Thing", name: "Teensie rescues" },
        { "@type": "Thing", name: "Cave of Trials" },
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
        description="Check all 50 Steam achievements, track unfinished objectives, and work toward the remaining collection rewards, musical stages, challenges, and special actions."
        gameTitle={gameTitle}
        gameHref={gameHref}
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt="December 7, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <AchievementsContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
