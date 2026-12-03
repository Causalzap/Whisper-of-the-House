import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import DawnOfWar4OrkCampaignContent from "@/data/dawn-of-war-4/ork-campaign.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/dawn-of-war-4";
const pageUrl = `${siteUrl}${gameHref}/ork-campaign`;

const metadataTitle = "Dawn of War 4 Ork Campaign Walkthrough: Guzcutta Route";
const metadataDescription =
  "Follow Guzcutta's Ork campaign, build Deff Dreads, obtain Mega Armour, tame the Squigosaur, collect 4,000 Scrap and defeat Gorgutz in Dawn of War 4.";

const articleTitle =
  "Dawn of War 4 Ork Campaign Walkthrough: How Do You Defeat Gorgutz?";
const articleDescription =
  "Develop Guzcutta's Waaagh!, find the crashed Rok, compete against Gorgutz, recruit Mekboyz and tame the Squigosaur.";
const jsonLdDescription =
  "Follow Guzcutta's campaign, recruit Mekboyz, tame the Squigosaur, collect Scrap in Rainin' Loot, capture rival Ork bases, build Gorkanauts and defeat Gorgutz.";

const imageUrls = [
  `${siteUrl}/images/dawn-of-war-4/da-beastboss-waaagh-banners-complete.webp`,
  `${siteUrl}/images/dawn-of-war-4/ork-campaign-crash-sites.webp`,
  `${siteUrl}/images/dawn-of-war-4/ork-campaign-da-race-objective.webp`,
  `${siteUrl}/images/dawn-of-war-4/ork-campaign-scrap-deff-dreads.webp`,
  `${siteUrl}/images/dawn-of-war-4/ork-campaign-mega-armour-unlock.webp`,
  `${siteUrl}/images/dawn-of-war-4/ork-campaign-squigosaur-camps.webp`,
  `${siteUrl}/images/dawn-of-war-4/ork-campaign-squigosaur-final-objective.webp`,
  `${siteUrl}/images/dawn-of-war-4/ork-campaign-squigosaur-unlock.webp`,
  `${siteUrl}/images/dawn-of-war-4/ork-campaign-maelstrom-objectives.webp`,
  `${siteUrl}/images/dawn-of-war-4/ork-campaign-gorkanaut-base-capture.webp`,
  `${siteUrl}/images/dawn-of-war-4/ork-campaign-gorkanaut-unlock.webp`,
  `${siteUrl}/images/dawn-of-war-4/ork-campaign-gorkanaut-production.webp`,
  `${siteUrl}/images/dawn-of-war-4/ork-campaign-gorgutz-final-assault.webp`,
];

const toc = [
  { id: "ork-campaign-choices", label: "Gorgutz or Guzcutta" },
  { id: "waaagh-mechanics", label: "Waaagh! and Gretchin construction" },
  { id: "da-beastboss", label: "Da Beastboss" },
  { id: "too-many-bosses", label: "Too Many Bosses" },
  { id: "da-race", label: "Da Race" },
  { id: "a-dreadful-union", label: "A Dreadful Union" },
  { id: "shiny-gubbinz", label: "Shiny Gubbinz" },
  { id: "da-alpha-squig", label: "Da Alpha Squig" },
  { id: "da-hills", label: "Da Hills" },
  { id: "maelstrom-missions", label: "Rainin' Loot" },
  { id: "gorkanauts-for-lootin", label: "Gorkanauts For Lootin’" },
  { id: "final-battle", label: "Da Biggest Boss" },
  { id: "after-ork-campaign", label: "After the Ork campaign" },
];

const relatedLinks = [
  { href: "/dawn-of-war-4/da-beastboss", label: "Da Beastboss Walkthrough" },
  { href: "/dawn-of-war-4/campaign", label: "Campaign Guide" },
  { href: "/dawn-of-war-4/achievements", label: "Achievements & Badges Guide" },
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
        width: 1978,
        height: 866,
        alt: "Ork Waaagh tutorial explaining unit, structure and research unlocks",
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
        { "@type": "ListItem", position: 3, name: "Ork Campaign Walkthrough", item: pageUrl },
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
        { "@type": "Thing", name: "Guzcutta" },
        { "@type": "Thing", name: "Gorgutz" },
        { "@type": "Thing", name: "Waaagh!" },
        { "@type": "Thing", name: "Da Race" },
        { "@type": "Thing", name: "Squigosaur" },
        { "@type": "Thing", name: "Rainin' Loot" },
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
          <DawnOfWar4OrkCampaignContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
