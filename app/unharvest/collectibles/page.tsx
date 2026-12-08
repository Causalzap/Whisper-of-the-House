import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import UnharvestCollectiblesContent from "@/data/unharvest/collectibles.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/unharvest`;
const pageUrl = `${gameUrl}/collectibles`;

const metadataTitle = "Unharvest Collectibles & Star Locations";
const metadataDescription = "Find tablets, papers and Stars in Unharvest. Identify missing collectibles with pictures, landmark-based search tips and advice on avoiding missed items.";
const description = "Identify the three City tablets, seven Farm papers and known Cosmos Stars, then use pictures and landmarks to narrow your search before clearing each field.";
const jsonLdDescription = "Unharvest collectible identification and location tips for City tablets, Farm papers, and known Cosmos Stars, with landmarks, pictures, and advice on avoiding missed collectibles.";

const publishedAt = "2026-12-08";
const modifiedAt = "2026-12-08";

const imageUrls = [
  `${siteUrl}/images/unharvest/unharvest-cosmos-rapture-location.webp`,
];

const toc = [
  { id: "city-collectibles", label: "City collectibles" },
  { id: "farm-collectibles", label: "Farm collectibles" },
  { id: "cosmos-stars", label: "Cosmos Star locations" },
  { id: "finding-missing-stars", label: "Finding missing Stars" },
  { id: "collectibles-and-achievements", label: "Collectibles and achievements" },
  { id: "missable-collectibles", label: "Missable collectibles" },
];

const relatedLinks = [
  { href: "/unharvest", label: "Unharvest Walkthrough & Guide" },
  { href: "/unharvest/stage-3", label: "Unharvest Stage 3 & Rebirth Guide" },
  { href: "/unharvest/achievements", label: "Unharvest Achievements Guide" },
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
        width: 1724,
        height: 852,
        alt: "Standing-stone circle in the white flower field of the Cosmos",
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
        { "@type": "Thing", name: "City tablets" },
        { "@type": "Thing", name: "Farm papers" },
        { "@type": "Thing", name: "Cosmos Stars" },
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
        <UnharvestCollectiblesContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
