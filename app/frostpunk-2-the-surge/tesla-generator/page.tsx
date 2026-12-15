import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import TeslaGeneratorContent from "@/data/frostpunk-2-the-surge/tesla-generator.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Frostpunk 2: The Surge";
const gameHref = "/frostpunk-2-the-surge";
const gameUrl = `${siteUrl}${gameHref}`;
const pageUrl = `${gameUrl}/tesla-generator`;

const metadataTitle = "Frostpunk 2 Tesla Generator & Power Grid Guide";
const metadataDescription =
  "Rebuild the Tesla Generator, connect your power grid, fix mast overloads, and use wind turbines, batteries and district electrification in Frostpunk 2.";
const articleDescription =
  "Get the Tesla Generator running, trace electricity through Tesla Masts and expand generation, storage and district electrification without overloading the grid.";

const datePublished = "2026-12-15";
const dateModified = "2026-12-15";

const imageUrls = [
  `${siteUrl}/images/frostpunk-2-the-surge/tesla-mast-load-overlay.webp`,
];

const toc = [
  {
    id: "rebuild-tesla-generator",
    label: "Rebuild the Tesla Generator",
  },
  {
    id: "electricity-and-heat",
    label: "How Electricity and Heat Work",
  },
  {
    id: "connect-power-grid",
    label: "How to Connect a Power Grid",
  },
  {
    id: "mast-overloads",
    label: "Fix Tesla Mast Overloads and Power Shortages",
  },
  {
    id: "power-sources-and-storage",
    label: "Power Sources and Storage",
  },
  {
    id: "district-electrification",
    label: "Electrify Districts and Automate Production",
  },
  {
    id: "copper-and-research",
    label: "Copper and Electricity Research",
  },
  {
    id: "utopia-builder",
    label: "Tesla Generator in Utopia Builder",
  },
];

const relatedLinks = [
  {
    href: "/frostpunk-2-the-surge",
    label: "The Surge Walkthrough & Guide",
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
        width: 1524,
        height: 962,
        alt: "Electricity Overlay displaying Power Plant output and Tesla Mast loads",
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
          name: "Tesla Generator",
        },
        {
          "@type": "Thing",
          name: "Power Plant",
        },
        {
          "@type": "Thing",
          name: "Tesla Mast",
        },
        {
          "@type": "Thing",
          name: "Copper",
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
          name: "District Electrification",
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
        <TeslaGeneratorContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
