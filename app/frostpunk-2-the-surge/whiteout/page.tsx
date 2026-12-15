import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import WhiteoutContent from "@/data/frostpunk-2-the-surge/whiteout.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Frostpunk 2: The Surge";
const gameHref = "/frostpunk-2-the-surge";
const gameUrl = `${siteUrl}${gameHref}`;
const pageUrl = `${gameUrl}/whiteout`;

const metadataTitle = "Frostpunk 2 The Surge Whiteout & Electric Dome Guide";
const metadataDescription =
  "Prepare for the three Whiteouts, harness wind power, build and charge the Electric Dome, and repel the Grinners in Frostpunk 2 The Surge.";
const articleDescription =
  "Prepare for each Whiteout, store electricity from wind generation, upgrade all four Dome Pillars and keep essential districts operating through the final storm.";

const datePublished = "2026-12-15";
const dateModified = "2026-12-15";

const imageUrls = [
  `${siteUrl}/images/frostpunk-2-the-surge/dome-pillar-charging-stage.webp`,
];

const toc = [
  {
    id: "first-whiteout",
    label: "Prepare for the First Whiteout",
  },
  {
    id: "second-whiteout",
    label: "Harness the Second Whiteout",
  },
  {
    id: "storm-of-the-century",
    label: "Prepare for the Storm of the Century",
  },
  {
    id: "electric-dome",
    label: "Research and Build the Electric Dome",
  },
  {
    id: "charge-dome-pillars",
    label: "Charge and Upgrade the Dome Pillars",
  },
  {
    id: "grinners-attack",
    label: "Repel the Grinners",
  },
  {
    id: "survive-final-storm",
    label: "Keep the City Alive Until the Storm Ends",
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
        width: 1172,
        height: 826,
        alt: "Dome Pillar with 15000 of 15000 Charge and an upgrade button",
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
          name: "Whiteout",
        },
        {
          "@type": "Thing",
          name: "Storm of the Century",
        },
        {
          "@type": "Thing",
          name: "Wind Turbine",
        },
        {
          "@type": "Thing",
          name: "Battery",
        },
        {
          "@type": "Thing",
          name: "Electric Dome",
        },
        {
          "@type": "Thing",
          name: "Dome Pillar",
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
        <WhiteoutContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
