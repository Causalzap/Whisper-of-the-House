
import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import UpgradesContent from "@/data/quadrillion-carrots/upgrades.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/quadrillion-carrots`;
const pageUrl = `${gameUrl}/upgrades`;

const metadataTitle = "Quadrillion Carrots Best Tools & Upgrades";

const metadataDescription =
  "Compare tool prices and upgrade priorities in Quadrillion Carrots, including the Pitchfork, Turbo Motor, Carrot Souls, and Automatic Boxing.";

const articleDescription =
  "Choose useful equipment and character upgrades based on your harvesting needs, with tool prices, special abilities, Carrot Soul costs, and economic upgrade decisions.";

const imageUrls = [
  `${siteUrl}/images/quadrillion-carrots/quadrillion-carrots-barn-tools.webp`,
];

const toc = [
  { id: "upgrade-priority", label: "Best upgrade order" },
  { id: "all-tools", label: "All tools and their uses" },
  { id: "early-game-upgrades", label: "Early-game character upgrades" },
  { id: "pitchfork-and-rake", label: "Pitchfork and Rake" },
  { id: "carrot-vacuum", label: "Carrot Vacuum and Turbo Motor" },
  { id: "grenade-launcher", label: "Grenade Launcher" },
  { id: "late-game-tools", label: "Air Strike and Boomerang" },
  { id: "carrot-souls", label: "Best Carrot Soul upgrades" },
  { id: "character-and-economy", label: "Character and economy upgrades" },
  { id: "final-upgrades", label: "Finishing your upgrades" },
];

const relatedLinks = [
  {
    href: "/quadrillion-carrots",
    label: "Quadrillion Carrots Walkthrough & Guide",
  },
  {
    href: "/quadrillion-carrots/automation",
    label: "Automation & Robots Guide",
  },
  {
    href: "/quadrillion-carrots/secrets",
    label: "Secrets & Puzzle Solutions",
  },
  {
    href: "/quadrillion-carrots/achievements",
    label: "Achievements Guide",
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
    publishedTime: "2026-12-04",
    modifiedTime: "2026-12-04",
    images: [
      {
        url: imageUrls[0],
        width: 1039,
        height: 580,
        alt: "Carrot Vacuum, Grenade Launcher and Beacon for sale inside the barn",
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
          name: "Quadrillion Carrots",
          item: gameUrl,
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
      datePublished: "2026-12-04",
      dateModified: "2026-12-04",
      articleSection: "Quadrillion Carrots Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Quadrillion Carrots",
          url: gameUrl,
        },
        {
          "@type": "Thing",
          name: "Carrot Vacuum",
        },
        {
          "@type": "Thing",
          name: "Turbo Motor",
        },
        {
          "@type": "Thing",
          name: "Carrot Souls",
        },
        {
          "@type": "Thing",
          name: "Automatic Boxing",
        },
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

      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />

        <GuideArticlePage
          title={metadataTitle}
          description="Decide which tools to buy, when to improve your character, and which special abilities are worth spending Carrot Souls on."
          gameTitle="Quadrillion Carrots"
          gameHref="/quadrillion-carrots"
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 4, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <UpgradesContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
