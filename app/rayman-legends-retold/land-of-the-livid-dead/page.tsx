import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import LividDeadContent from "@/data/rayman-legends-retold/land-of-the-livid-dead.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Rayman Legends Retold";
const gameHref = "/rayman-legends-retold";
const gameUrl = `${siteUrl}${gameHref}`;
const pageUrl = `${gameUrl}/land-of-the-livid-dead`;

const metadataTitle = "Rayman Legends Retold Land of the Livid Dead Walkthrough";
const metadataDescription = "Unlock Land of the Livid Dead, master Fairy Radiance, clear its five platforming levels, and defeat the Dread Beast in Rayman Legends Retold.";
const articleDescription = "A walkthrough of the Land of the Livid Dead, including Guardian-based unlocks, Fairy Radiance controls, five platforming levels, Dread Beast combat and the ending sequence.";
const publishedAt = "2026-12-07";
const updatedAt = "2026-12-07";

const imageUrls = [
  `${siteUrl}/images/rayman-legends-retold/rayman-retold-livid-dead-entrance.webp`,
];

const toc = [
  { id: "unlock-land-of-the-livid-dead", label: "How to Unlock Land of the Livid Dead" },
  { id: "fairy-radiance", label: "How to Use Fairy Radiance" },
  { id: "the-gates-of-the-livid-dead", label: "The Gates of the Livid Dead" },
  { id: "halo-of-hope", label: "Halo of Hope" },
  { id: "the-long-road-down", label: "The Long Road Down" },
  { id: "dive-into-darkness", label: "Dive into Darkness" },
  { id: "a-light-in-the-deep", label: "A Light in the Deep" },
  { id: "dread-beast", label: "How to Beat the Dread Beast" },
  { id: "after-the-dread-beast", label: "What to Do After Defeating the Dread Beast" },
];

const relatedLinks = [
  { href: "/rayman-legends-retold", label: "Walkthrough & Guide" },
  { href: "/rayman-legends-retold/secret-chests", label: "Hidden Keys & Chests" },
  { href: "/rayman-legends-retold/achievements", label: "Achievements & Trophy Guide" },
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
        width: 1790,
        height: 836,
        alt: "Purple portal leading from the Tree of Tranquility to Land of the Livid Dead.",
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
        { "@type": "Thing", name: "Land of the Livid Dead" },
        { "@type": "Thing", name: "Fairy Radiance" },
        { "@type": "Thing", name: "Dread Beast" },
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
        description="Return to the Land of the Livid Dead as you free the Guardians. Learn how Fairy Radiance opens corrupted paths and prepare for the Dread Beast encounter."
        gameTitle={gameTitle}
        gameHref={gameHref}
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt="December 7, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <LividDeadContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
