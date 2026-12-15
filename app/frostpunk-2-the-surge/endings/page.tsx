import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import EndingsContent from "@/data/frostpunk-2-the-surge/endings.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Frostpunk 2: The Surge";
const gameHref = "/frostpunk-2-the-surge";
const gameUrl = `${siteUrl}${gameHref}`;
const pageUrl = `${gameUrl}/endings`;

const metadataTitle = "Frostpunk 2 The Surge Endings & Choices";
const metadataDescription =
  "Compare Dome and Titan endings, prepare both projects, understand key choices, and meet the Titan's departure requirements in Frostpunk 2 The Surge.";
const articleDescription =
  "Compare Julius's and Nellie's plans, prepare the Titan's engine and departure supplies, and see how completed or unfinished projects affect the final outcome.";

const datePublished = "2026-12-15";
const dateModified = "2026-12-15";

const imageUrls = [
  `${siteUrl}/images/frostpunk-2-the-surge/titan-wagon-restoration.webp`,
];

const toc = [
  {
    id: "opening-choices",
    label: "The Opening Decision and Factions",
  },
  {
    id: "titan-wagons",
    label: "Repair or Repurpose the Titan",
  },
  {
    id: "final-choice",
    label: "Choose the Dome, Titan or Both",
  },
  {
    id: "dome-ending",
    label: "Protect Tesla Valley with the Electric Dome",
  },
  {
    id: "titan-ending",
    label: "Prepare the Titan's Departure",
  },
  {
    id: "both-route",
    label: "How to Complete Both Projects",
  },
  {
    id: "other-choices",
    label: "Choices Involving the Machine and Grinners",
  },
  {
    id: "ending-results",
    label: "Ending Outcomes and Incomplete Objectives",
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
    href: "/frostpunk-2-the-surge/cave-diggers",
    label: "Cave Diggers & Punch Cards Guide",
  },
  {
    href: "/frostpunk-2-the-surge/whiteout",
    label: "Whiteout & Electric Dome Guide",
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
        width: 1844,
        height: 894,
        alt: "What to Do with the Titan event showing the wagon restoration and repurposing choices",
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
          name: "Titan",
        },
        {
          "@type": "Thing",
          name: "Electric Dome",
        },
        {
          "@type": "Thing",
          name: "Julius Holden",
        },
        {
          "@type": "Thing",
          name: "Nellie Monrogue",
        },
        {
          "@type": "Thing",
          name: "Highbrows",
        },
        {
          "@type": "Thing",
          name: "Rovers",
        },
        {
          "@type": "Thing",
          name: "Grinners",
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
        <EndingsContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
