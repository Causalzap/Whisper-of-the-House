import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import TheSurgeContent from "@/data/frostpunk-2-the-surge/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Frostpunk 2: The Surge";
const gameHref = "/frostpunk-2-the-surge";
const gameUrl = `${siteUrl}${gameHref}`;
const pageUrl = gameUrl;

const metadataTitle = "Frostpunk 2 The Surge Walkthrough & Guide";
const metadataDescription =
  "Follow Frostpunk 2 The Surge through all three chapters, rebuild the Tesla Generator, find punch cards, survive Whiteouts and prepare the Dome or Titan.";
const articleDescription =
  "Progress through Tesla Valley from the stranded Titan to the Storm of the Century, restoring heat, rescuing passengers and preparing the final engineering projects.";

const datePublished = "2026-12-15";
const dateModified = "2026-12-15";

const imageUrls = [
  `${siteUrl}/images/frostpunk-2-the-surge/electric-dome-pillar-locations.webp`,
];

const toc = [
  {
    id: "chapter-1",
    label: "Chapter 1: Restore Heat in Tesla Valley",
  },
  {
    id: "chapter-2",
    label: "Chapter 2: Harness the Whiteout",
  },
  {
    id: "chapter-3",
    label: "Chapter 3: Storm of the Century",
  },
];

const relatedLinks = [
  {
    href: "/frostpunk-2-the-surge/tesla-generator",
    label: "Tesla Generator & Power Grid Guide",
  },
  {
    href: "/frostpunk-2-the-surge/cave-diggers",
    label: "Cave Diggers & Punch Cards Guide",
  },
  {
    href: "/frostpunk-2-the-surge/whiteout",
    label: "Whiteout & Electric Dome Guide",
  },
  {
    href: "/frostpunk-2-the-surge/endings",
    label: "Endings & Choices",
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
    title: metadataTitle,
    description: metadataDescription,
    siteName: "Whisper of the House",
    publishedTime: datePublished,
    modifiedTime: dateModified,
    images: [
      {
        url: imageUrls[0],
        width: 1680,
        height: 990,
        alt: "Build the Dome objectives and a designated Dome Pillar construction location",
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
          name: gameTitle,
          item: gameUrl,
        },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      headline: metadataTitle,
      description: articleDescription,
      url: pageUrl,
      image: imageUrls,
      inLanguage: "en",
      datePublished,
      dateModified,
      articleSection: "Frostpunk 2: The Surge Guides",
      about: [
        {
          "@type": "VideoGame",
          name: gameTitle,
          url: gameUrl,
        },
        {
          "@type": "Thing",
          name: "Tesla Valley",
        },
        {
          "@type": "Thing",
          name: "Tesla Generator",
        },
        {
          "@type": "Thing",
          name: "Cavediggers",
        },
        {
          "@type": "Thing",
          name: "Storm of the Century",
        },
        {
          "@type": "Thing",
          name: "Electric Dome",
        },
        {
          "@type": "Thing",
          name: "Titan",
        },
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
      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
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
          __html: JSON.stringify(jsonLd),
        }}
      />

      <GuideArticlePage
        title={metadataTitle}
        description={articleDescription}
        gameTitle={gameTitle}
        gameHref={gameHref}
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        hideCurrentTitleInBreadcrumb={true}
        updatedAt="December 15, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <TheSurgeContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
