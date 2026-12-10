import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/warframe-tau/perita.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Warframe: Tau";
const gameHref = "/warframe-tau";
const pageUrl = `${siteUrl}/warframe-tau/perita`;

const metadataTitle = "Warframe Perita Guide";
const metadataDescription =
  "Unlock Perita missions in order, earn Cleaving Glaive Standing, find Rare Specimens and Prime Legends relics, and collect Distilled Lashali.";
const articleDescription =
  "Progress from Olivine and World-Seeder Oasis to Garnet, compare specimen and Arcane rewards, and choose Perita missions for Prime Legends relics and crafting resources.";

const publishedTime = "2026-12-10";
const modifiedTime = "2026-12-10";
const updatedAt = "December 10, 2026";

const imageUrls = [
  `${siteUrl}/images/warframe-tau/warframe-perita-first-mission.webp`,
];

const toc = [
  { id: "unlock-perita", label: "How to Unlock Perita and the World-Seeder Oasis" },
  { id: "cleaving-glaive", label: "Cleaving Glaive Standing and Rank Unlocks" },
  { id: "rare-specimens", label: "Finding Rare Specimens and Their Standing Values" },
  { id: "perita-missions", label: "Perita Missions in Unlock Order" },
  { id: "perita-arcanes", label: "Perita Arcanes and Reward Rotations" },
  { id: "prime-legends", label: "Prime Legends Relics and Where to Farm Them" },
  { id: "distilled-lashali", label: "Distilled Lashali and Weekly Aya Bundles" },
  { id: "perita-steel-path", label: "Perita Steel Path" },
];

const relatedLinks = [
  { href: "/warframe-tau", label: "Warframe Tau Walkthrough & Guide" },
  { href: "/warframe-tau/brysko-farm", label: "Warframe Brysko Farm Guide" },
  { href: "/warframe-tau/weapons", label: "Warframe Tau Weapons & Farming Guide" },
  { href: "/warframe-tau/kullervo-prime", label: "Warframe Kullervo Prime Relics & Farming Guide" },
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
        width: 1172,
        height: 882,
        alt: "World-Seeder Oasis on the Perita Star Chart",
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
        { "@type": "Thing", name: "Perita" },
        { "@type": "Thing", name: "Cleaving Glaive" },
        { "@type": "Thing", name: "Rare Specimens" },
        { "@type": "Thing", name: "Prime Legends" },
        { "@type": "Thing", name: "Distilled Lashali" },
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
