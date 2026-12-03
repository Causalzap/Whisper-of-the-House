import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import DawnOfWar4CampaignContent from "@/data/dawn-of-war-4/campaign.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/dawn-of-war-4";
const pageUrl = `${siteUrl}${gameHref}/campaign`;

const metadataTitle = "Dawn of War 4 Campaign Guide: Order, Missions & Co-op";
const metadataDescription =
  "Find the recommended Dawn of War 4 campaign order, replay missions, make branching choices, choose difficulty and play two-player co-op.";

const articleTitle =
  "Dawn of War 4 Campaign Guide: Which Campaign Should You Play First?";
const articleDescription =
  "Follow the story in order, revisit unlocked missions, choose a difficulty and understand the victory conditions of each mission type.";
const jsonLdDescription =
  "Find the recommended campaign order, compare branching Ork and Space Marine missions, unlock and replay battles, choose difficulty, understand the six mission types and play two-player co-op.";

const imageUrls = [
  `${siteUrl}/images/dawn-of-war-4/campaign-race-rules.webp`,
  `${siteUrl}/images/dawn-of-war-4/campaign-domination-rules.webp`,
  `${siteUrl}/images/dawn-of-war-4/campaign-maelstrom-rules.webp`,
];

const toc = [
  { id: "campaign-order", label: "Campaign order" },
  { id: "campaign-mission-count", label: "Mission count" },
  { id: "campaign-choices", label: "Choices and branching" },
  { id: "replay-missions", label: "Replay missions" },
  { id: "campaign-difficulty", label: "Campaign difficulty" },
  { id: "campaign-mission-types", label: "Six mission types" },
  { id: "annihilation", label: "Annihilation" },
  { id: "gauntlet", label: "Gauntlet" },
  { id: "race", label: "Race" },
  { id: "domination", label: "Domination" },
  { id: "defense", label: "Defense" },
  { id: "maelstrom", label: "Maelstrom" },
  { id: "mission-objectives", label: "Primary and secondary objectives" },
  { id: "co-op-campaign", label: "Co-op campaign" },
  { id: "campaign-completion", label: "After all four campaigns" },
];

const relatedLinks = [
  { href: "/dawn-of-war-4/prologue", label: "Prologue Walkthrough" },
  { href: "/dawn-of-war-4/da-beastboss", label: "Da Beastboss Walkthrough" },
  { href: "/dawn-of-war-4/ork-campaign", label: "Ork Campaign Walkthrough" },
  { href: "/dawn-of-war-4/space-marine-campaign", label: "Space Marine Campaign Walkthrough" },
  { href: "/dawn-of-war-4/achievements", label: "Achievements & Badges Guide" },
  { href: "/dawn-of-war-4/last-stand", label: "Last Stand Guide" },
  { href: "/dawn-of-war-4", label: "Dawn of War 4 Guide" },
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
        width: 1274,
        height: 746,
        alt: "Race mission tutorial explaining enemy base destruction and capturing the Strategic Location first",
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
        { "@type": "ListItem", position: 3, name: "Campaign Guide", item: pageUrl },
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
      dateModified: "2026-12-03",
      articleSection: "Dawn of War 4 Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Warhammer 40,000: Dawn of War IV",
          url: `${siteUrl}${gameHref}`,
        },
        { "@type": "Thing", name: "Campaign order" },
        { "@type": "Thing", name: "Branching missions" },
        { "@type": "Thing", name: "Play Mission" },
        { "@type": "Thing", name: "Campaign difficulty" },
        { "@type": "Thing", name: "Mission types" },
        { "@type": "Thing", name: "Co-op campaign" },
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
          updatedAt="December 3, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <DawnOfWar4CampaignContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
