import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/warframe-tau/weapons.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Warframe: Tau";
const gameHref = "/warframe-tau";
const pageUrl = `${siteUrl}/warframe-tau/weapons`;

const metadataTitle = "Warframe Tau Weapons & Farming Guide";
const metadataDescription =
  "Farm Vondar, Rain & Shine and Dabormu, compare blueprint drop rates and Standing prices, and check their crafting materials, stats and MR.";
const articleDescription =
  "Choose between Vondar, Rain & Shine and Dabormu, find the missions and reward rotations for missing blueprints, and work out the materials required for each weapon.";

const publishedTime = "2026-12-10";
const modifiedTime = "2026-12-10";
const updatedAt = "December 10, 2026";

const imageUrls = [
  `${siteUrl}/images/warframe-tau/warframe-rain-and-shine-standing-offerings.webp`,
];

const toc = [
  { id: "tau-weapon-stats", label: "Tau Weapon Stats and Differences" },
  { id: "vondar-farm", label: "How to Get Vondar" },
  { id: "rain-and-shine-farm", label: "How to Get Rain & Shine" },
  { id: "dabormu-farm", label: "How to Get Dabormu" },
  { id: "buy-tau-weapon-blueprints", label: "Buy Missing Blueprints from Vyathan" },
  { id: "tau-weapon-materials", label: "Total Materials for All Three Tau Weapons" },
];

const relatedLinks = [
  { href: "/warframe-tau", label: "Warframe Tau Walkthrough & Guide" },
  { href: "/warframe-tau/fornax", label: "Warframe Fornax Standing & Ante Guide" },
  { href: "/warframe-tau/fornax-spy", label: "Warframe Fornax Spy Vaults Guide" },
  { href: "/warframe-tau/perita", label: "Warframe Perita Guide" },
  { href: "/warframe-tau/tau-damage", label: "Warframe Tau Damage Guide" },
  { href: "/warframe-tau/brysko-farm", label: "Warframe Brysko Farm Guide" },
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
        width: 1832,
        height: 732,
        alt: "Vyathan’s weapon blueprint prices and Fornax Alliance rank requirements",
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
        { "@type": "Thing", name: "Vondar" },
        { "@type": "Thing", name: "Rain & Shine" },
        { "@type": "Thing", name: "Dabormu" },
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
