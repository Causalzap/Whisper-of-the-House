import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import BarotraumaOutpostEconomyContent from "@/data/barotrauma-home-and-harbor/outpost-economy.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/barotrauma-home-and-harbor`;
const pageUrl = `${hubUrl}/outpost-economy`;
const gameTitle = "Barotrauma Home & Harbor";

const metadataTitle =
  "Barotrauma Home & Harbor Outpost Management Guide";

const metadataDescription =
  "Fix inactive dwellers, manage Work Shifts, food, power, oxygen and happiness, and understand resource processing, trade, taxes and expeditions.";

const articleDescription =
  "Find out why your outpost stops producing resources. Assign and equip dwellers, read the resource history, manage automatic processing and keep food, power, oxygen and happiness under control.";

const imageUrls = [
  `${siteUrl}/images/barotrauma-home-and-harbor/outpost-resource-processing-settings.webp`,
];

const toc = [
  { id: "outpost-management", label: "Outpost Management" },
  { id: "work-shifts", label: "Work Shifts" },
  { id: "recruiting-dwellers", label: "Recruit dwellers" },
  { id: "assigning-workers", label: "Assign workers" },
  { id: "dwellers-not-working", label: "Dwellers not working" },
  { id: "resource-production", label: "Resource production" },
  { id: "food-production", label: "Food production" },
  { id: "outpost-power", label: "Power and fuel" },
  { id: "outpost-oxygen", label: "Oxygen supply" },
  { id: "increase-happiness", label: "Increase happiness" },
  { id: "security-and-maintenance", label: "Security and maintenance" },
  { id: "wealth-and-taxes", label: "Wealth, trade and taxes" },
  { id: "expeditions", label: "Expeditions" },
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
        width: 1546,
        height: 682,
        alt: "Automatic outpost resource conversion recipes with ore inputs and processed material outputs",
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
          name: "Dwellers",
        },
        {
          "@type": "Thing",
          name: "Work Shifts",
        },
        {
          "@type": "Thing",
          name: "Outpost resource production",
        },
        {
          "@type": "Thing",
          name: "Outpost happiness",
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
        <BarotraumaOutpostEconomyContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
