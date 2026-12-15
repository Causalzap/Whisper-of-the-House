import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import CaveDiggersContent from "@/data/frostpunk-2-the-surge/cave-diggers.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Frostpunk 2: The Surge";
const gameHref = "/frostpunk-2-the-surge";
const gameUrl = `${siteUrl}${gameHref}`;
const pageUrl = `${gameUrl}/cave-diggers`;

const metadataTitle = "Frostpunk 2 The Surge Cave Diggers & Punch Cards Guide";
const metadataDescription =
  "Train Cavediggers, rescue Titan's missing passengers, explore digging sites, and recover punch cards to unlock the Machine's advanced research.";
const articleDescription =
  "Find the missing passengers beneath Wagon 6, manage excavation risks and recover the punch cards needed to advance the Machine's research.";

const datePublished = "2026-12-15";
const dateModified = "2026-12-15";

const imageUrls = [
  `${siteUrl}/images/frostpunk-2-the-surge/tesla-house-digging-site.webp`,
];

const toc = [
  {
    id: "train-cave-diggers",
    label: "Train Cavediggers",
  },
  {
    id: "rescue-wagons",
    label: "Rescue Titan Wagons 4 and 5",
  },
  {
    id: "wagon-6",
    label: "Investigate Titan Wagon 6",
  },
  {
    id: "digging-sites",
    label: "Manage Digging Site Risks",
  },
  {
    id: "tesla-vault",
    label: "Open Tesla Vault and Wake the Machine",
  },
  {
    id: "tesla-house-punch-cards",
    label: "Find the Punch Cards at Tesla's House",
  },
  {
    id: "machine-stage-three",
    label: "Later Punch Cards and Machine Stage 3",
  },
  {
    id: "digging-site-rewards",
    label: "Frostland Locations and Rewards",
  },
  {
    id: "machine-research-progression",
    label: "Machine Research Progression",
  },
];

const relatedLinks = [
  {
    href: "/frostpunk-2-the-surge",
    label: "The Surge Walkthrough & Guide",
  },
  {
    href: "/frostpunk-2-the-surge/tesla-generator",
    label: "Tesla Generator & Power Grid Guide",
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
        width: 1670,
        height: 1024,
        alt: "The Hole to Tesla's House excavation progress and risk of failure",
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
        {
          "@type": "ListItem",
          position: 3,
          name: metadataTitle,
          item: pageUrl,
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
          name: "Cavediggers",
        },
        {
          "@type": "Thing",
          name: "Titan Wagon 6",
        },
        {
          "@type": "Thing",
          name: "Grinners",
        },
        {
          "@type": "Thing",
          name: "The Hole to Tesla's House",
        },
        {
          "@type": "Thing",
          name: "Punch Cards",
        },
        {
          "@type": "Thing",
          name: "Machine",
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
        updatedAt="December 15, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <CaveDiggersContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
