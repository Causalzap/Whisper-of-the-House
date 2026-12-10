import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/warframe-tau/fornax.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Warframe: Tau";
const gameHref = "/warframe-tau";
const pageUrl = `${siteUrl}/warframe-tau/fornax`;

const metadataTitle = "Warframe Fornax Standing & Ante Guide";
const metadataDescription =
  "Earn Fornax Alliance Standing, exchange Portau Cards, complete Bounties, and choose upgrades from all 15 Fornax Ante challenges.";
const articleDescription =
  "Build Standing with the Fornax Alliance, choose Bounties and regional rewards, and unlock Ante bonuses through the challenges in Lastbloom Lounge, Manifold 90-BF and Elder Rustgarden.";

const publishedTime = "2026-12-10";
const modifiedTime = "2026-12-10";
const updatedAt = "December 10, 2026";

const imageUrls = [
  `${siteUrl}/images/warframe-tau/warframe-fornax-ante-upgrades.webp`,
];

const toc = [
  { id: "fornax-districts", label: "Where to Go in Fornax" },
  { id: "fornax-standing", label: "Fornax Alliance Ranks and Unlocks" },
  { id: "fornax-bounties", label: "Bounty Locations and Mission Choices" },
  { id: "fornax-ante", label: "How the Fornax Ante Works" },
  { id: "ante-challenge-tips", label: "Three-Eyed Jesters, Rainseeds and Portau" },
  { id: "fornax-resources", label: "Chips, Bits and Fornax Crafting Materials" },
  { id: "fornax-arcanes", label: "Fornax Arcanes and Steel Path Bounties" },
];

const relatedLinks = [
  { href: "/warframe-tau", label: "Warframe Tau Walkthrough & Guide" },
  { href: "/warframe-tau/brysko-farm", label: "Warframe Brysko Farm Guide" },
  { href: "/warframe-tau/fornax-spy", label: "Warframe Fornax Spy Vaults Guide" },
  { href: "/warframe-tau/tau-damage", label: "Warframe Tau Damage Guide" },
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
        width: 1484,
        height: 970,
        alt: "Lastbloom Lounge Ante challenge and its two upgrade choices",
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
        { "@type": "Thing", name: "Fornax Alliance" },
        { "@type": "Thing", name: "Fornax Ante" },
        { "@type": "Thing", name: "Portau Cards" },
        { "@type": "Thing", name: "Fornax Bounties" },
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
