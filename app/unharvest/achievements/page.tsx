import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import UnharvestAchievementsContent from "@/data/unharvest/achievements.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/unharvest`;
const pageUrl = `${gameUrl}/achievements`;

const metadataTitle = "Unharvest Achievements Guide";
const metadataDescription = "Check all 20 Unharvest Steam achievements, including Breathe, Fever Dream, Reflection and the hidden cosmic entity achievement.";
const description = "Check the requirements for all 20 achievements, plan the special interactions and ability challenges, and complete the remaining goals before the final clear.";
const jsonLdDescription = "Unharvest Steam achievement requirements and strategies for the City, Farm, Cosmos, Rebirth upgrades, special abilities, and million-stalk and million-Despair milestones.";

const publishedAt = "2026-12-08";
const modifiedAt = "2026-12-08";

const imageUrls = [
  `${siteUrl}/images/unharvest/unharvest-breathe-rest-location.webp`,
];

const toc = [
  { id: "achievement-checklist", label: "Achievement checklist" },
  { id: "city-achievements", label: "City achievements" },
  { id: "farm-achievements", label: "Farm achievements" },
  { id: "cosmos-achievements", label: "Cosmos and Rebirth achievements" },
  { id: "special-achievements", label: "Special ability achievements" },
  { id: "milestones", label: "Million-stalk and Despair milestones" },
  { id: "ending-achievements", label: "Nothing Grows and Requiem" },
];

const relatedLinks = [
  { href: "/unharvest", label: "Unharvest Walkthrough & Guide" },
  { href: "/unharvest/stage-3", label: "Unharvest Stage 3 & Rebirth Guide" },
  { href: "/unharvest/collectibles", label: "Unharvest Collectibles & Star Locations" },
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
    title: metadataTitle,
    description: metadataDescription,
    siteName: "Whisper of the House",
    publishedTime: publishedAt,
    modifiedTime: modifiedAt,
    images: [
      {
        url: imageUrls[0],
        width: 1436,
        height: 964,
        alt: "Tree stump in the Farm with the E to sit interaction prompt",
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
          name: "Unharvest",
          item: gameUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: metadataTitle,
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": pageUrl,
      url: pageUrl,
      name: metadataTitle,
      description: metadataDescription,
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      isPartOf: { "@id": `${siteUrl}#website` },
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      headline: metadataTitle,
      description: jsonLdDescription,
      url: pageUrl,
      image: imageUrls,
      inLanguage: "en",
      datePublished: publishedAt,
      dateModified: modifiedAt,
      articleSection: "Unharvest Guides",
      about: [
        { "@type": "VideoGame", name: "Unharvest", url: gameUrl },
        { "@type": "Thing", name: "Steam achievements" },
        { "@type": "Thing", name: "Fever Dream" },
        { "@type": "Thing", name: "Reflection" },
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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <GuideArticlePage
        title={metadataTitle}
        description={description}
        gameTitle="Unharvest"
        gameHref="/unharvest"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt="December 8, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <UnharvestAchievementsContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
