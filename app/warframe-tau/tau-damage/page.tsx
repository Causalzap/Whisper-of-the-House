import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/warframe-tau/tau-damage.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Warframe: Tau";
const gameHref = "/warframe-tau";
const pageUrl = `${siteUrl}/warframe-tau/tau-damage`;

const metadataTitle = "Warframe Tau Damage Guide";
const metadataDescription =
  "Create Bind, Marrow and Rend with Tau and physical damage Mods. Find Sensate Mod pairings, enemy drops and status effects.";
const articleDescription =
  "Choose a Tau damage combination for your weapon, find compatible Sensate and physical damage Mods, and compare their effects and drop chances.";

const publishedTime = "2026-12-10";
const modifiedTime = "2026-12-10";
const updatedAt = "December 10, 2026";

const imageUrls = [
  `${siteUrl}/images/warframe-tau/warframe-tau-quest-start.webp`,
];

const toc = [
  { id: "tau-damage", label: "How Tau Damage Works" },
  { id: "damage-combinations", label: "Tau Damage Combinations: Bind, Marrow and Rend" },
  { id: "how-to-combine-tau-damage", label: "How to Create Bind, Marrow and Rend" },
  { id: "sensate-mods", label: "All Seven Sensate Mods and Where to Get Them" },
  { id: "ips-mod-changes", label: "How the IPS Mod Rework Affects Tau Builds" },
  { id: "fornax-bonuses", label: "Fornax Ante Bonuses for Bind, Marrow and Rend" },
  { id: "choosing-tau-damage", label: "Which Tau Damage Type Should You Use?" },
];

const relatedLinks = [
  { href: "/warframe-tau", label: "Warframe Tau Walkthrough & Guide" },
  { href: "/warframe-tau/fornax", label: "Warframe Fornax Standing & Ante Guide" },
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
        { "@type": "Thing", name: "Tau damage" },
        { "@type": "Thing", name: "Bind" },
        { "@type": "Thing", name: "Marrow" },
        { "@type": "Thing", name: "Rend" },
        { "@type": "Thing", name: "Sensate Mods" },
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
