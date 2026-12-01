import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import DawnOfWar4Content from "@/data/dawn-of-war-4/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/dawn-of-war-4";
const pageUrl = `${siteUrl}${gameHref}`;

const metadataTitle =
  "Dawn of War 4 Walkthrough & Guide Hub: Campaigns & Badges";

const metadataDescription =
  "Dawn of War 4 walkthroughs for the Prologue, Orks and Space Marines, plus faction mechanics, campaign order, Last Stand loadouts and Badge tracking.";

const articleTitle =
  "Dawn of War 4 Walkthrough & Guide Hub: Campaigns, Combat & Progression";

const articleDescription =
  "Complete the Prologue, follow Guzcutta and the Space Marines, master faction mechanics, survive Last Stand, and unlock achievement Badges.";

const jsonLdDescription =
  "Explore Dawn of War 4 campaign walkthroughs, recommended campaign order, branching missions, faction mechanics, resource management, armor counters, Wargear, Last Stand loadouts, co-op and achievement Badge requirements.";

const imageUrls = [
  `${siteUrl}/images/dawn-of-war-4/dawn-of-war-4-requisition-supply-cost.webp`,
  `${siteUrl}/images/dawn-of-war-4/dawn-of-war-4-power-generators.webp`,
  `${siteUrl}/images/dawn-of-war-4/dawn-of-war-4-auto-reinforce.webp`,
  `${siteUrl}/images/dawn-of-war-4/dawn-of-war-4-armor-effectiveness.webp`,
  `${siteUrl}/images/dawn-of-war-4/dawn-of-war-4-armor-penetration.webp`,
  `${siteUrl}/images/dawn-of-war-4/dawn-of-war-4-commander-attachment.webp`,
  `${siteUrl}/images/dawn-of-war-4/dawn-of-war-4-stratagem-command-points.webp`,
];

const toc = [
  { id: "getting-started", label: "Getting started" },
  { id: "choose-faction", label: "Choose a faction" },
  { id: "requisition", label: "Requisition and Supply Cost" },
  { id: "resource-decay", label: "Resource Decay" },
  { id: "power", label: "Power Nodes" },
  { id: "research", label: "Research" },
  { id: "unit-health-veterancy", label: "Unit health and Veterancy" },
  { id: "retreat-reinforce", label: "Retreat and Reinforce" },
  { id: "armor-types", label: "Four armor types" },
  { id: "armor-penetration", label: "Armor Penetration" },
  { id: "wargear", label: "Wargear" },
  { id: "commanders", label: "Commander attachment" },
  { id: "command-points", label: "Command Points and Stratagems" },
  { id: "combat-stances", label: "Combat stances" },
  { id: "attack-move", label: "Attack Move" },
  { id: "rally-points", label: "Rally Points" },
  { id: "hotkeys", label: "Hotkeys" },
  { id: "economy-troubleshooting", label: "Economy troubleshooting" },
  { id: "campaign-progression", label: "Campaign progression" },
  { id: "last-stand", label: "Last Stand" },
  { id: "achievements", label: "Achievements and Badges" },
];

const relatedLinks = [
  {
    href: "/dawn-of-war-4/campaign",
    label: "Campaign Guide",
  },
  {
    href: "/dawn-of-war-4/prologue",
    label: "Prologue Walkthrough",
  },
  {
    href: "/dawn-of-war-4/da-beastboss",
    label: "Da Beastboss Walkthrough",
  },
  {
    href: "/dawn-of-war-4/ork-campaign",
    label: "Ork Campaign Walkthrough",
  },
  {
    href: "/dawn-of-war-4/space-marine-campaign",
    label: "Space Marine Campaign Walkthrough",
  },
  {
    href: "/dawn-of-war-4/last-stand",
    label: "Last Stand Guide",
  },
  {
    href: "/dawn-of-war-4/achievements",
    label: "Achievements & Badges Guide",
  },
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
    images: [
      {
        url: imageUrls[0],
        width: 1554,
        height: 834,
        alt: "Requisition tooltip showing 310 income, 72 Supply Cost and 238 Effective Income per minute",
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
          name: "Dawn of War 4",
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
        },
        {
          "@type": "Thing",
          name: "Dawn of War 4 campaign walkthroughs",
        },
        {
          "@type": "Thing",
          name: "Prologue missions",
        },
        {
          "@type": "Thing",
          name: "Ork campaign progression",
        },
        {
          "@type": "Thing",
          name: "Space Marine campaign progression",
        },
        {
          "@type": "Thing",
          name: "Campaign order and branching missions",
        },
        {
          "@type": "Thing",
          name: "Faction mechanics",
        },
        {
          "@type": "Thing",
          name: "Resource income and Supply Cost",
        },
        {
          "@type": "Thing",
          name: "Armor and Armor Penetration",
        },
        {
          "@type": "Thing",
          name: "Wargear and Commanders",
        },
        {
          "@type": "Thing",
          name: "Dawn of War 4 hotkeys",
        },
        {
          "@type": "Thing",
          name: "Last Stand",
        },
        {
          "@type": "Thing",
          name: "Campaign co-op",
        },
        {
          "@type": "Thing",
          name: "Achievements and Badges",
        },
      ],

      hasPart: relatedLinks.map(({ href, label }) => ({
        "@type": "WebPage",
        "@id": `${siteUrl}${href}`,
        name: label,
        url: `${siteUrl}${href}`,
      })),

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
          <DawnOfWar4Content />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}