import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/warframe-tau/kullervo-prime.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Warframe: Tau";
const gameHref = "/warframe-tau";
const pageUrl = `${siteUrl}/warframe-tau/kullervo-prime`;

const metadataTitle = "Warframe Kullervo Prime Relics & Farming Guide";
const metadataDescription =
  "Find Kullervo Prime, Rauta Prime and Vitrica Prime relics, compare farming rotations and refinement chances, and check crafting requirements.";
const articleDescription =
  "Farm the current Prime Access relics in the Origin System or Tau, refine them for the parts you need, and collect the materials to craft Kullervo Prime, Rauta Prime and Vitrica Prime.";

const publishedTime = "2026-12-10";
const modifiedTime = "2026-12-10";
const updatedAt = "December 10, 2026";

const imageUrls = [
  `${siteUrl}/images/warframe-tau/warframe-tau-quest-start.webp`,
];

const toc = [
  { id: "kullervo-prime-relics", label: "All Kullervo Prime Relics and Drop Chances" },
  { id: "relic-farming-locations", label: "Where to Farm Kullervo Prime Relics" },
  { id: "tau-relic-farming", label: "Farming Prime Relics in Tau" },
  { id: "relic-packs", label: "Buying Relic Packs Before Farming Missions" },
  { id: "open-relics", label: "How to Open Relics and Get the Parts Faster" },
  { id: "craft-kullervo-prime", label: "Kullervo Prime Crafting Requirements" },
  { id: "rauta-vitrica-prime", label: "Rauta Prime and Vitrica Prime Relics" },
];

const relatedLinks = [
  { href: "/warframe-tau", label: "Warframe Tau Walkthrough & Guide" },
  { href: "/warframe-tau/perita", label: "Warframe Perita Guide" },
  { href: "/warframe-tau/fornax-spy", label: "Warframe Fornax Spy Vaults Guide" },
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
        width: 1436,
        height: 776,
        alt: "Warframe Star Chart with the Tau quest available",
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
        { "@type": "Thing", name: "Kullervo Prime" },
        { "@type": "Thing", name: "Rauta Prime" },
        { "@type": "Thing", name: "Vitrica Prime" },
        { "@type": "Thing", name: "Void Relics" },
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
