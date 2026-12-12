import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import ExodusKayLocationsContent from "@/data/exodus/kay-locations.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/exodus`;
const pageUrl = `${gameUrl}/kay-locations`;

const metadataTitle = "EXODUS Demo Kay Locations & Optional Objectives";
const metadataDescription =
  "Find Kay 42C, 62D, 13A and 13C in the EXODUS demo, unlock the hidden Celestial Outlet shop and obtain the Dragonscale Suit.";
const articleDescription =
  "Locate imprisoned Kay and their rescue objectives, find useful equipment and visit the hidden merchant before the final encounter.";

const contentUpdatedAt = "2026-12-12";
const updatedAtLabel = "December 12, 2026";

const imageUrls = [
  `${siteUrl}/images/exodus/exodus-hidden-kay-merchant-shop.webp`,
];
const imageAlt = "Kay 13C's Celestial Outlet showing the Resupply module and its salvage costs";

const toc = [
  { id: "kay-locations", label: "Kay Locations and Rescue Rewards" },
  { id: "kay-42c", label: "Kay 42C — Heat Exchange" },
  { id: "kay-62d", label: "Kay 62D — Hidden Room" },
  { id: "kay-13a", label: "Kay 13A — Battery and Lusinchi" },
  { id: "dragonscale-suit", label: "Dragonscale Suit" },
  { id: "kay-13c", label: "Kay 13C — Hidden Merchant" },
  { id: "optional-objectives", label: "Other Optional Objectives" },
];

const relatedLinks = [
  { href: "/exodus", label: "EXODUS Demo Walkthrough & Guide" },
  { href: "/exodus/choices", label: "Paladin vs Immortal Choices" },
  { href: "/exodus/combat-guide", label: "Recycler & Gauntlet Combat Guide" },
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
    modifiedTime: contentUpdatedAt,
    images: [
      {
        url: imageUrls[0],
        width: 1242,
        height: 627,
        alt: imageAlt,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: metadataTitle,
    description: metadataDescription,
    images: [{ url: imageUrls[0], alt: imageAlt }],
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
            name: "EXODUS",
            item: gameUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "EXODUS Demo Kay Locations & Optional Objectives",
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
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      headline: metadataTitle,
      description: metadataDescription,
      url: pageUrl,
      image: imageUrls,
      inLanguage: "en",
      dateModified: contentUpdatedAt,
      articleSection: "EXODUS Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "EXODUS",
          url: gameUrl,
        },
        { "@type": "Thing", name: "Kay 42C" },
        { "@type": "Thing", name: "Kay 62D" },
        { "@type": "Thing", name: "Kay 13A" },
        { "@type": "Thing", name: "Kay 13C" },
        { "@type": "Thing", name: "Dragonscale Suit" },
        { "@type": "Thing", name: "Celestial Outlet" },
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
        gameTitle="EXODUS"
        gameHref="/exodus"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt={updatedAtLabel}
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <ExodusKayLocationsContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
