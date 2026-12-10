import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/warframe-tau/brysko-farm.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Warframe: Tau";
const gameHref = "/warframe-tau";
const pageUrl = `${siteUrl}/warframe-tau/brysko-farm`;

const metadataTitle = "Warframe Brysko Farm Guide";
const metadataDescription =
  "Find Brysko’s blueprint and components, compare Fornax Bounty drop rates, buy missing parts with Standing, and check every crafting material.";
const articleDescription =
  "Get Brysko’s main blueprint from the Tau quest, collect Neuroptics, Systems and Chassis from Fornax Bounties, and plan the materials and Standing needed to build him.";

const publishedTime = "2026-12-10";
const modifiedTime = "2026-12-10";
const updatedAt = "December 10, 2026";

const imageUrls = [
  `${siteUrl}/images/warframe-tau/warframe-brysko-neuroptics-bounties.webp`,
];

const toc = [
  { id: "brysko-blueprint-locations", label: "Where to Get Brysko's Blueprints" },
  { id: "farm-brysko-parts", label: "How to Farm Brysko Neuroptics, Systems and Chassis" },
  { id: "brysko-drop-rates", label: "Brysko Drop Rates and Bounty Difficulty" },
  { id: "buy-brysko-blueprints", label: "Buying Missing Brysko Parts with Standing" },
  { id: "craft-brysko", label: "Brysko Crafting Requirements" },
  { id: "brysko-abilities", label: "Brysko's Abilities and Laika" },
];

const relatedLinks = [
  { href: "/warframe-tau", label: "Warframe Tau Walkthrough & Guide" },
  { href: "/warframe-tau/fornax", label: "Warframe Fornax Standing & Ante Guide" },
  { href: "/warframe-tau/perita", label: "Warframe Perita Guide" },
  { href: "/warframe-tau/weapons", label: "Warframe Tau Weapons & Farming Guide" },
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
    publishedTime,
    modifiedTime,
    images: [
      {
        url: imageUrls[0],
        width: 1268,
        height: 842,
        alt: "Fornax Bounty rewards including the Brysko Neuroptics Blueprint",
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
          item: `${siteUrl}${gameHref}`,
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
      datePublished: publishedTime,
      dateModified: modifiedTime,
      articleSection: "Warframe Tau Guides",
      about: [
        { "@type": "VideoGame", name: "Warframe" },
        { "@type": "Thing", name: "Brysko" },
        { "@type": "Thing", name: "Brysko Neuroptics" },
        { "@type": "Thing", name: "Brysko Systems" },
        { "@type": "Thing", name: "Brysko Chassis" },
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
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <GuideArticlePage
        title={metadataTitle}
        description={articleDescription}
        gameTitle={gameTitle}
        gameHref={gameHref}
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt={updatedAt}
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <Content />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
