import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import DawnOfWar4LastStandContent from "@/data/dawn-of-war-4/last-stand.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/dawn-of-war-4";
const pageUrl = `${siteUrl}${gameHref}/last-stand`;

const metadataTitle = "Dawn of War 4 Last Stand Guide: Loadouts, XP & Survival";
const metadataDescription =
  "Choose a Last Stand Commander, manage Deployment Points, equip Companion Units, revive teammates and unlock Wargear through Commander XP.";

const articleTitle =
  "Dawn of War 4 Last Stand Guide: How Do You Survive More Waves?";
const articleDescription =
  "Configure your strike force, control Strategic Locations, manage healing and revival, and improve your loadout for later waves.";
const jsonLdDescription =
  "Choose Last Stand Commanders and Wargear, manage Deployment Points and Companion Units, use Medicae Supplies, revive allies, improve score multipliers and earn XP.";

const imageUrls = [
  `${siteUrl}/images/dawn-of-war-4/last-stand-technoarcheologist-loadout.webp`,
  `${siteUrl}/images/dawn-of-war-4/last-stand-deployment-points.webp`,
  `${siteUrl}/images/dawn-of-war-4/last-stand-kataphron-destroyers.webp`,
  `${siteUrl}/images/dawn-of-war-4/last-stand-voltagheist-shock.webp`,
  `${siteUrl}/images/dawn-of-war-4/last-stand-retreat-to-center.webp`,
  `${siteUrl}/images/dawn-of-war-4/last-stand-necron-structures.webp`,
];

const toc = [
  { id: "last-stand-commanders", label: "Choose a Commander" },
  { id: "deployment-points", label: "Deployment Points" },
  { id: "last-stand-wargear", label: "Wargear and companions" },
  { id: "strategic-locations", label: "Strategic Locations" },
  { id: "medicae-supplies", label: "Healing and companion recovery" },
  { id: "commander-revival", label: "Commander revival and Retreat to Center" },
  { id: "last-stand-score", label: "Score multipliers" },
  { id: "last-stand-enemy-structures", label: "Enemy structures" },
  { id: "commander-levels-unlocks", label: "Levels and equipment unlocks" },
  { id: "last-stand-team-composition", label: "Team composition" },
  { id: "survive-more-waves", label: "Survive more waves" },
];

const relatedLinks = [
  { href: "/dawn-of-war-4/achievements", label: "Achievements & Badges Guide" },
  { href: "/dawn-of-war-4", label: "Dawn of War 4 Guide" },
  { href: "/dawn-of-war-4/campaign", label: "Campaign Guide" },
];

export const metadata: Metadata = {
  title: metadataTitle,
  description: metadataDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "article",
    url: pageUrl,
    title: metadataTitle,
    description: metadataDescription,
    siteName: "Whisper of the House",
    images: [
      {
        url: imageUrls[0],
        width: 1416,
        height: 612,
        alt: "Level six Technoarcheologist with three equipped Companion Units and a full ten-point deployment budget",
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
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Dawn of War 4", item: `${siteUrl}${gameHref}` },
        { "@type": "ListItem", position: 3, name: "Last Stand Guide", item: pageUrl },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      headline: articleTitle,
      description: jsonLdDescription,
      url: pageUrl,
      image: imageUrls,
      inLanguage: "en",
      datePublished: "2026-12-01",
      dateModified: "2026-12-01",
      articleSection: "Dawn of War 4 Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Warhammer 40,000: Dawn of War IV",
          url: `${siteUrl}${gameHref}`,
        },
        { "@type": "Thing", name: "Last Stand" },
        { "@type": "Thing", name: "Deployment Points" },
        { "@type": "Thing", name: "Companion Units" },
        { "@type": "Thing", name: "Commander XP" },
        { "@type": "Thing", name: "Revive Cooldown" },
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
          gameTitle="Dawn of War 4"
          gameHref={gameHref}
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 1, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <DawnOfWar4LastStandContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
