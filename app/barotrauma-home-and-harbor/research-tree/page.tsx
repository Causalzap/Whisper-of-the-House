import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import BarotraumaResearchTreeContent from "@/data/barotrauma-home-and-harbor/research-tree.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/barotrauma-home-and-harbor`;
const pageUrl = `${hubUrl}/research-tree`;
const gameTitle = "Barotrauma Home & Harbor";

const metadataTitle =
  "Barotrauma Home & Harbor Research Tree Guide";

const metadataDescription =
  "Compare technology costs, earn Research Points, unlock advanced research, and find or craft Construction Materials and Computer Systems.";

const articleDescription =
  "Choose technologies for your settlement, compare research facilities and plan advanced research. Find merchant locations and fabrication requirements for Construction Materials and Computer Systems.";

const imageUrls = [
  `${siteUrl}/images/barotrauma-home-and-harbor/research-power-grid-active-project.webp`,
];

const toc = [
  { id: "how-to-start-research", label: "Start research" },
  { id: "research-points", label: "Get Research Points" },
  { id: "research-tree", label: "Research tree and branches" },
  { id: "best-research", label: "What to research first" },
  { id: "advanced-research", label: "Unlock advanced research" },
  { id: "construction-materials", label: "Construction Materials" },
  { id: "computer-systems", label: "Computer Systems" },
  { id: "descendants-research-station", label: "Descendants Research Station" },
  { id: "descendant-technologies", label: "Advanced weapons and cybernetics" },
];

const relatedLinks = [
  {
    href: "/barotrauma-home-and-harbor",
    label: "Barotrauma Home & Harbor Guide",
  },
  {
    href: "/barotrauma-home-and-harbor/outpost",
    label: "Outpost Guide",
  },
  {
    href: "/barotrauma-home-and-harbor/outpost-economy",
    label: "Outpost Management Guide",
  },
  {
    href: "/barotrauma-home-and-harbor/descendants",
    label: "Descendants Guide",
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
    publishedTime: "2026-12-03",
    modifiedTime: "2026-12-03",
    images: [
      {
        url: imageUrls[0],
        width: 1455,
        height: 611,
        alt: "Power Grid selected as the active research project with zero of two Research Points",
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
          item: hubUrl,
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
      datePublished: "2026-12-03",
      dateModified: "2026-12-03",
      articleSection: "Barotrauma Home & Harbor Guides",
      about: [
        {
          "@type": "VideoGame",
          name: gameTitle,
        },
        {
          "@type": "Thing",
          name: "Research Points",
        },
        {
          "@type": "Thing",
          name: "Research Station",
        },
        {
          "@type": "Thing",
          name: "Construction Materials",
        },
        {
          "@type": "Thing",
          name: "Computer Systems",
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
        gameHref="/barotrauma-home-and-harbor"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt="December 3, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <BarotraumaResearchTreeContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
