import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import BarotraumaOutpostContent from "@/data/barotrauma-home-and-harbor/outpost.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/barotrauma-home-and-harbor`;
const pageUrl = `${hubUrl}/outpost`;
const gameTitle = "Barotrauma Home & Harbor";

const metadataTitle =
  "Barotrauma Home & Harbor Outpost Guide";

const metadataDescription =
  "Claim an outpost in Barotrauma Home & Harbor, build the Admin Module, assign a manager, install devices, expand your base and prepare its defenses.";

const articleDescription =
  "Acquire your first outpost, meet its construction requirements and finish the Admin Module. Learn to place devices, obtain building supplies, return to your settlement and expand its defenses.";

const imageUrls = [
  `${siteUrl}/images/barotrauma-home-and-harbor/outpost-admin-module-construction.webp`,
];

const toc = [
  { id: "how-to-get-an-outpost", label: "Get your own outpost" },
  { id: "first-outpost-supplies", label: "First supplies" },
  { id: "build-admin-module", label: "Build the Admin Module" },
  { id: "finish-construction", label: "Finish construction" },
  { id: "assign-outpost-manager", label: "Assign a manager" },
  { id: "device-catalog", label: "Device Catalog" },
  { id: "first-research", label: "First research project" },
  { id: "construction-materials", label: "Materials for your next module" },
  { id: "outpost-expansion", label: "Which modules to build" },
  { id: "return-to-outpost", label: "Return to your outpost" },
  { id: "outpost-defense", label: "Outpost defense" },
  { id: "first-outpost-checklist", label: "First outpost checklist" },
];

const relatedLinks = [
  {
    href: "/barotrauma-home-and-harbor",
    label: "Barotrauma Home & Harbor Guide",
  },
  {
    href: "/barotrauma-home-and-harbor/outpost-economy",
    label: "Outpost Management Guide",
  },
  {
    href: "/barotrauma-home-and-harbor/research-tree",
    label: "Research Tree Guide",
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
        width: 1688,
        height: 930,
        alt: "Admin Module choices and construction layout in the Barotrauma outpost management interface",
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
          name: "Outpost ownership",
        },
        {
          "@type": "Thing",
          name: "Admin Module",
        },
        {
          "@type": "Thing",
          name: "Device Catalog",
        },
        {
          "@type": "Thing",
          name: "Outpost construction",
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
        <BarotraumaOutpostContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
