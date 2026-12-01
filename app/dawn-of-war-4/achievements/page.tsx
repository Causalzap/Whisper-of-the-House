import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import DawnOfWar4AchievementsContent from "@/data/dawn-of-war-4/achievements.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/dawn-of-war-4";
const pageUrl = `${siteUrl}${gameHref}/achievements`;

const metadataTitle = "Dawn of War 4 Achievements & Badges Guide";
const metadataDescription =
  "Track 79 Dawn of War 4 Badges, check mission challenges and tier targets, complete faction restrictions and unlock Last Stand milestones.";

const articleTitle =
  "Dawn of War 4 Achievements Guide: How Do You Unlock All Badges?";
const articleDescription =
  "Track Badge progress, satisfy special campaign restrictions, complete faction challenges and work toward Last Stand milestones.";
const jsonLdDescription =
  "Unlock Badge tiers through campaign completion, cumulative milestones, mission-specific restrictions, faction abilities, Skirmish and Multiplayer challenges, and Last Stand.";

const imageUrls = [
  `${siteUrl}/images/dawn-of-war-4/achievements-badge-profile.webp`,
];

const toc = [
  { id: "achievement-checklist", label: "Badge checklist" },
  { id: "badge-profile", label: "Profile and Badges" },
  { id: "general-badges", label: "General Badges" },
  { id: "campaign-mission-badges", label: "Campaign mission challenges" },
  { id: "space-marine-badges", label: "Space Marine Badges" },
  { id: "ork-badges", label: "Ork Badges" },
  { id: "adeptus-mechanicus-badges", label: "Adeptus Mechanicus Badges" },
  { id: "necron-badges", label: "Necron Badges" },
  { id: "last-stand-badges", label: "Last Stand Badges" },
  { id: "badge-tiers-and-progress", label: "Badge troubleshooting" },
];

const relatedLinks = [
  { href: "/dawn-of-war-4/campaign", label: "Campaign Guide" },
  { href: "/dawn-of-war-4/last-stand", label: "Last Stand Guide" },
  { href: "/dawn-of-war-4/ork-campaign", label: "Ork Campaign Walkthrough" },
  { href: "/dawn-of-war-4/space-marine-campaign", label: "Space Marine Campaign Walkthrough" },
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
        width: 1732,
        height: 836,
        alt: "Dawn of War 4 Profile showing Badge icons and the Muster The Army requirement",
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
        { "@type": "ListItem", position: 3, name: "Achievements & Badges Guide", item: pageUrl },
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
        { "@type": "Thing", name: "Achievement Badges" },
        { "@type": "Thing", name: "Badge tiers" },
        { "@type": "Thing", name: "Campaign mission challenges" },
        { "@type": "Thing", name: "Faction challenges" },
        { "@type": "Thing", name: "Last Stand Badges" },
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
          <DawnOfWar4AchievementsContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
