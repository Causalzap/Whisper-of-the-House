import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import WaterPurificationContent from "@/data/probably-stolen/water-purification.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/probably-stolen`;
const pageUrl = `${hubUrl}/water-purification`;

const metadataTitle =
  "How to Make Pure Water in Probably Stolen (99.9% Guide)";

const metadataDescription =
  "Make Pure Water in Probably Stolen with +100% Water Purifier Quality. Fix purity limits, remove contaminants, and compare Moisture Farms and Hydroreed.";

const articleTitle =
  "How Do You Make Pure Water in Probably Stolen?";

const articleDescription =
  "Make 99.90% or purer water, check the Water Purifier’s 99.91% ceiling at +100% Quality, remove contaminants, compare Hydroreed and Moisture Farms, and use the Gutterflow Press.";

const imageUrls = [
  `${siteUrl}/images/probably-stolen/water-scanner-contaminants.webp`,
  `${siteUrl}/images/probably-stolen/moisture-farm-output.webp`,
  `${siteUrl}/images/probably-stolen/moisture-farm-high-quality.webp`,
  `${siteUrl}/images/probably-stolen/water-purifier-module-stats.webp`,
  `${siteUrl}/images/probably-stolen/water-filter-durability.webp`,
  `${siteUrl}/images/probably-stolen/pure-water-scanner-result.webp`,
  `${siteUrl}/images/probably-stolen/water-purifier-9901-purity.webp`,
  `${siteUrl}/images/probably-stolen/water-purifier-quality-modules.webp`,
  `${siteUrl}/images/probably-stolen/water-purifier-pure-water-result.webp`,
  `${siteUrl}/images/probably-stolen/water-purifier-gutterflow-press.webp`,
];

const heroImage =
  `${siteUrl}/images/probably-stolen/water-purifier-pure-water-result.webp`;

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
    images: [
      {
        url: heroImage,
        alt: "Probably Stolen Water Purifier producing tested 99.90% Pure Water with 99.9% Max Purity",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: metadataTitle,
    description: metadataDescription,
    images: [heroImage],
  },
};

const toc = [
  { id: "starting-water", label: "Moisture Farm & Starting Water" },
  { id: "manual-filtering", label: "Filters, UV Lamp & Tablets" },
  { id: "water-purifier", label: "Water Purifier & Hydroreed" },
  { id: "gutterflow-press", label: "Gutterflow Press & Water Faucet" },
  { id: "quality-troubleshooting", label: "Fix Water Purity Problems" },
  { id: "finished-water", label: "When Pure Water Isn't Needed" },
];

const relatedLinks = [
  { href: "/probably-stolen", label: "Probably Stolen Walkthrough & Guide" },
  { href: "/probably-stolen/water-merchant-guide", label: "Water Merchant: Start to Late Game" },
  { href: "/probably-stolen/money-making", label: "Compare Production Costs & Profits" },
  { href: "/probably-stolen/aquaculture", label: "Aquaculture: Fish Breeding, RAS & Caviar" },
];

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
          name: "Probably Stolen",
          item: hubUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Water Purification",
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
      headline: articleTitle,
      description: articleDescription,
      image: imageUrls,
      inLanguage: "en",
      datePublished: "2026-10-26",
      dateModified: "2026-12-13",
      about: [
        {
          "@type": "VideoGame",
          name: "Probably Stolen",
        },
        {
          "@type": "Thing",
          name: "Pure Water production",
        },
        {
          "@type": "Thing",
          name: "Water Purifier Quality modules",
        },
        {
          "@type": "Thing",
          name: "Water Purifier Max Purity",
        },
        {
          "@type": "Thing",
          name: "99.01% High-Quality Water",
        },
        {
          "@type": "Thing",
          name: "99.9% Pure Water",
        },
        {
          "@type": "Thing",
          name: "Moisture Farm Quality upgrades",
        },
        {
          "@type": "Thing",
          name: "Hydroreed water purification",
        },
        {
          "@type": "Thing",
          name: "Water Filters and UV Lamp",
        },
        {
          "@type": "Thing",
          name: "Water Purification Tablets",
        },
        {
          "@type": "Thing",
          name: "Filter durability",
        },
        {
          "@type": "Thing",
          name: "Water mixing and contamination",
        },
        {
          "@type": "Thing",
          name: "AquaScan and Match Label",
        },
        {
          "@type": "Thing",
          name: "Gutterflow Press",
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

      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <GuideArticlePage
          title={articleTitle}
          description={articleDescription}
          gameTitle="Probably Stolen"
          gameHref="/probably-stolen"
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 13, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <WaterPurificationContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
