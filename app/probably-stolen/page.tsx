import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import ProbablyStolenContent from "@/data/probably-stolen/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const pageUrl = `${siteUrl}/probably-stolen`;

const metadataTitle =
  "Probably Stolen Walkthrough & Guides Hub";

const metadataDescription =
  "Probably Stolen walkthrough and guides for starting scenarios, perks, House Rules, Junker, trading, production, Security and Store Buyout.";

const articleTitle =
  "Probably Stolen Walkthrough & Guides Hub: Start to Store Buyout";

const articleDescription =
  "Choose a starting scenario, manage rent and trading, set House Rules, explore Junker and other businesses, and work toward the Store Deed. Find guides for production, Security, equipment and achievements.";

const imageUrls = [
  `${siteUrl}/images/probably-stolen/difficulty-house-rules-option.webp`,
  `${siteUrl}/images/probably-stolen/starting-perk-specialist.webp`,
];

const publishedDate = "2026-10-26";
const modifiedDate = "2026-12-14";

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
  },

  twitter: {
    card: "summary",
    title: metadataTitle,
    description: metadataDescription,
  },
};

const toc = [
  { id: "starting-scenarios", label: "Best Starting Scenarios" },
  { id: "first-day", label: "Day 1 & Trading Walkthrough" },
  { id: "haggling", label: "Haggling & Trading" },
  { id: "display-case", label: "Display Case & Buyers" },
  { id: "rent", label: "Rent & Cash Planning" },
  { id: "difficulty", label: "Difficulty & House Rules" },
  { id: "perks", label: "Starting Perks" },
  { id: "crowbar", label: "Find a Crowbar" },
  { id: "appraisal", label: "Counterfeits & Appraisals" },
  { id: "security", label: "Security & Contraband" },
  { id: "after-closing", label: "What to Do After Closing" },
  { id: "next-business", label: "Shop Progression & Upgrades" },
  { id: "guides-by-task", label: "Find Guides by Task" },
  { id: "shop-buyout", label: "Store Deed, Buyout & Mortgage" },
];

const relatedLinks = [
  { href: "/probably-stolen/junker", label: "Junker: Start & Shop Progression" },
  { href: "/probably-stolen/salvage", label: "Salvage: Recycler & Deconstructor" },
  { href: "/probably-stolen/water-merchant-guide", label: "Water Merchant: Start to Late Game" },
  { href: "/probably-stolen/chemist", label: "Chemist: Dream Dust & Chemistry Recipes" },
  { href: "/probably-stolen/gunsmith", label: "Gunsmith: Custom Gun Orders & Mods" },
  { href: "/probably-stolen/hydroponics", label: "Hydroponics: Huge Nutrifruit & Gene Editing" },
  { href: "/probably-stolen/aquaculture", label: "Aquaculture: Fish Breeding, RAS & Caviar" },
  { href: "/probably-stolen/rat-breeding", label: "Rat Breeding: Food, Growth & Genetics" },
  { href: "/probably-stolen/wine-making", label: "Wine Making: Master Vintage & Aging" },
  { href: "/probably-stolen/water-purification", label: "Water Purification: How to Make Pure Water" },
  { href: "/probably-stolen/furnace", label: "Furnace: Perfect Ingots & Blast Module" },
  { href: "/probably-stolen/keycards", label: "Keycards & Supply Crates" },
  { href: "/probably-stolen/augs", label: "Augs: Identification, Scanner & Aug Menace" },
  { href: "/probably-stolen/security-investigation", label: "Security Investigation & Fixers Calculator" },
  { href: "/probably-stolen/factions", label: "Factions & Reputation Rewards" },
  { href: "/probably-stolen/money-making", label: "Money-Making Planner & Profit Calculator" },
  { href: "/probably-stolen/achievements", label: "Achievements & 100% Checklist" },
  { href: "/probably-stolen/appraisal", label: "Appraisal Calculator & Guide" },
  { href: "/probably-stolen/characters", label: "Characters & NPC Guide" },
  { href: "/probably-stolen/eleanor", label: "Eleanor Quest Guide" },
  { href: "/probably-stolen/serpico", label: "Serpico Quest Guide" },
  { href: "/probably-stolen/wanted-list", label: "Wanted List & Bounties" },
];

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
          name: "Probably Stolen",
          item: pageUrl,
        },
      ],
    },

    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#guide-collection`,

      url: pageUrl,
      name: metadataTitle,
      description: metadataDescription,
      inLanguage: "en",

      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },

      mainEntity: {
        "@id": `${pageUrl}#article`,
      },

      hasPart: relatedLinks.map((link) => ({
        "@type": "WebPage",
        name: link.label,
        url: `${siteUrl}${link.href}`,
      })),

      isPartOf: {
        "@type": "WebSite",
        "@id": `${siteUrl}#website`,
        name: "Whisper of the House",
        url: siteUrl,
      },
    },

    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,

      mainEntityOfPage: {
        "@id": `${pageUrl}#guide-collection`,
      },

      headline: articleTitle,
      description: articleDescription,
      image: imageUrls,

      inLanguage: "en",

      datePublished: publishedDate,
      dateModified: modifiedDate,

      about: [
        {
          "@type": "VideoGame",
          name: "Probably Stolen",
        },
        {
          "@type": "Thing",
          name: "Probably Stolen walkthrough",
        },
        {
          "@type": "Thing",
          name: "Starting scenarios and beginner progression",
        },
        {
          "@type": "Thing",
          name: "Day 1 shop trading and customer negotiation",
        },
        {
          "@type": "Thing",
          name: "Display Case and attracting buyers",
        },
        {
          "@type": "Thing",
          name: "Rent and difficulty settings",
        },
        {
          "@type": "Thing",
          name: "Starting Perks",
        },
        {
          "@type": "Thing",
          name: "Shop progression and upgrades",
        },
        {
          "@type": "Thing",
          name: "Counterfeit goods and appraisal",
        },
        {
          "@type": "Thing",
          name: "Security and contraband",
        },
        {
          "@type": "Thing",
          name: "Store Deed, buyout and mortgage",
        },
        {
          "@type": "Thing",
          name: "Junker starting scenario",
        },
        {
          "@type": "Thing",
          name: "House Rules and custom difficulty",
        },
        {
          "@type": "Thing",
          name: "Crowbar and scavenging",
        },
      ],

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
          __html: JSON.stringify(jsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <GuideArticlePage
        title={articleTitle}
        description={articleDescription}
        gameTitle="Probably Stolen"
        gameHref="/probably-stolen"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt="December 14, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <ProbablyStolenContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
