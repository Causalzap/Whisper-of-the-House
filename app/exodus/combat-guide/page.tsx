import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import ExodusCombatContent from "@/data/exodus/combat-guide.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/exodus`;
const pageUrl = `${gameUrl}/combat-guide`;

const metadataTitle = "EXODUS Combat Guide: Recycler & Gauntlet";
const metadataDescription =
  "Learn how to use the Recycler and Gauntlet in the EXODUS demo, counter enemy defenses, command companions, craft ammo and upgrade your equipment.";
const articleDescription =
  "Choose a combat style, manage your Recycler loadout and combine Gauntlet and companion abilities to handle Khonsu's enemies.";

const contentUpdatedAt = "2026-12-12";
const updatedAtLabel = "December 12, 2026";

const imageUrls = [
  `${siteUrl}/images/exodus/exodus-combat-style-selection.webp`,
];
const imageAlt = "Soldier, Operative and Prodigy combat style selection in EXODUS";

const toc = [
  { id: "combat-styles", label: "Combat Styles" },
  { id: "recycler", label: "Recycler Weapons" },
  { id: "gauntlet", label: "Gauntlet Abilities" },
  { id: "enemy-defenses", label: "Armor, Shields and Precognition" },
  { id: "companions-and-synergies", label: "Companions and Synergies" },
  { id: "stealth", label: "Stealth and Silent Takedowns" },
  { id: "waystations", label: "Crafting, Ammo and Waystations" },
  { id: "mods-and-skills", label: "Mods, Suits and Skill Points" },
  { id: "combat-controls", label: "Why Your Weapon Is Not Firing" },
];

const relatedLinks = [
  { href: "/exodus", label: "EXODUS Demo Walkthrough & Guide" },
  { href: "/exodus/choices", label: "Paladin vs Immortal Choices" },
  { href: "/exodus/kay-locations", label: "Kay Locations & Optional Objectives" },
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
        width: 1125,
        height: 600,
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
            name: "EXODUS Combat Guide: Recycler & Gauntlet",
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
        { "@type": "Thing", name: "Recycler" },
        { "@type": "Thing", name: "Gauntlet" },
        { "@type": "Thing", name: "Combat styles" },
        { "@type": "Thing", name: "Companion abilities" },
        { "@type": "Thing", name: "Weapon mods" },
        { "@type": "Thing", name: "Precognition" },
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
        <ExodusCombatContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
