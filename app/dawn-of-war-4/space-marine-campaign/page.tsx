import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import DawnOfWar4SpaceMarineCampaignContent from "@/data/dawn-of-war-4/space-marine-campaign.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/dawn-of-war-4";
const pageUrl = `${siteUrl}${gameHref}/space-marine-campaign`;

const metadataTitle = "Dawn of War 4 Space Marine Campaign Walkthrough";
const metadataDescription =
  "Lead the Blood Ravens and Dark Angels, destroy Solar Harvesters, complete Frozen Dominion and Anomaly, and survive The Price of Victory.";

const articleTitle =
  "Dawn of War 4 Space Marine Campaign Walkthrough: How Do You Finish the Final Battle?";
const articleDescription =
  "Rescue the Adeptus Mechanicus, destroy Necron installations and keep Lion El'Jonson alive during the final defense of the solar prism.";
const jsonLdDescription =
  "Follow the Space Marine campaign through missions including Cold Front, Frozen Dominion, Encirclement, Tundra Raid, Anomaly, March of Sorrow and Use Your Enemies, then defend the solar prism in The Price of Victory.";

const imageUrls = [
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-hammer-assault.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-hammerfall-bunker.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-mechanicus-rescue.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-solar-harvester.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-commander-revival.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-ctan-shard.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-cold-front-mission.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-frozen-dominion.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-encirclement.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-anomaly-hostile-mechanicus.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-march-of-sorrow-objectives.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-march-of-sorrow-escape-patrolling-orks.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-use-your-enemies.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-last-blood-raven.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-lion-eljonson.webp`,
  `${siteUrl}/images/dawn-of-war-4/space-marine-campaign-final-harvester-timing.webp`,
];

const toc = [
  { id: "space-marine-mechanics", label: "Space Marine mechanics" },
  { id: "hammer-assault", label: "Hammer Assault" },
  { id: "beachhead", label: "Beachhead" },
  { id: "iron-allies", label: "Iron Allies" },
  { id: "foul-monuments", label: "Foul Monuments" },
  { id: "grand-engagement", label: "Grand Engagement" },
  { id: "cold-front", label: "Cold Front" },
  { id: "frozen-dominion", label: "Frozen Dominion" },
  { id: "encirclement", label: "Encirclement" },
  { id: "tundra-raid", label: "Tundra Raid" },
  { id: "anomaly", label: "Anomaly" },
  { id: "march-of-sorrow", label: "March of Sorrow" },
  { id: "use-your-enemies", label: "Use Your Enemies" },
  { id: "the-last-blood-raven", label: "The Last Blood Raven" },
  { id: "the-price-of-victory", label: "The Price of Victory" },
  { id: "after-space-marine-campaign", label: "After the Space Marine campaign" },
];

const relatedLinks = [
  { href: "/dawn-of-war-4/campaign", label: "Campaign Guide" },
  { href: "/dawn-of-war-4/achievements", label: "Achievements & Badges Guide" },
  { href: "/dawn-of-war-4/prologue", label: "Prologue Walkthrough" },
  { href: "/dawn-of-war-4/ork-campaign", label: "Ork Campaign Walkthrough" },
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
        width: 1954,
        height: 912,
        alt: "Astoran and the Destroy the Necron base primary objective in Hammer Assault",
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
        { "@type": "ListItem", position: 3, name: "Space Marine Campaign Walkthrough", item: pageUrl },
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
        { "@type": "Thing", name: "Blood Ravens" },
        { "@type": "Thing", name: "Dark Angels" },
        { "@type": "Thing", name: "Solar Harvester" },
        { "@type": "Thing", name: "Frozen Dominion" },
        { "@type": "Thing", name: "Lion El'Jonson" },
        { "@type": "Thing", name: "The Price of Victory" },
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
          <DawnOfWar4SpaceMarineCampaignContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
