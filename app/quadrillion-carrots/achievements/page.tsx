
import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import AchievementsContent from "@/data/quadrillion-carrots/achievements.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/quadrillion-carrots`;
const pageUrl = `${gameUrl}/achievements`;

const metadataTitle = "Quadrillion Carrots Achievements Guide";

const metadataDescription =
  "Track all 32 Quadrillion Carrots Steam achievements, including Carrot Dunk, Hidden Pass, figurine collection, and equipment and robot upgrades.";

const articleDescription =
  "Complete the 32 Steam achievements in Quadrillion Carrots using an interactive checklist, regional clearance requirements, special achievement actions, hidden equipment unlocks, and New Game Plus completion advice.";

const imageUrls = [
  `${siteUrl}/images/quadrillion-carrots/quadrillion-carrots-angry-robot.webp`,
];

const toc = [
  { id: "achievement-checklist", label: "All 32 achievements" },
  { id: "first-achievements", label: "First harvest and robot achievements" },
  { id: "special-actions", label: "Special action achievements" },
  { id: "secret-achievements", label: "Secrets and progression" },
  { id: "regional-clearance", label: "Regional clearance" },
  { id: "gone-with-the-carrots", label: "Gone with the Carrots" },
  { id: "figurine-achievements", label: "Carrot figurine achievements" },
  { id: "upgrade-achievements", label: "Upgrade achievements" },
  { id: "new-game-plus", label: "Finishing achievements in New Game Plus" },
];

const relatedLinks = [
  {
    href: "/quadrillion-carrots",
    label: "Quadrillion Carrots Walkthrough & Guide",
  },
  {
    href: "/quadrillion-carrots/upgrades",
    label: "Best Tools & Upgrades",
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
    href: "/quadrillion-carrots/collectibles",
    label: "Collectible Locations",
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
    modifiedTime: "2026-12-12",
    images: [
      {
        url: imageUrls[0],
        width: 1070,
        height: 650,
        alt: "Angry robot with the You Have Upset the Toaster achievement unlocked",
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
      dateModified: "2026-12-12",
      articleSection: "Quadrillion Carrots Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Quadrillion Carrots",
          url: gameUrl,
        },
        {
          "@type": "Thing",
          name: "Steam achievements",
        },
        {
          "@type": "Thing",
          name: "Carrot Dunk",
        },
        {
          "@type": "Thing",
          name: "Gone with the Carrots",
        },
        {
          "@type": "Thing",
          name: "Weapons of Mass Digging",
        },
        {
          "@type": "Thing",
          name: "Peak Carrot Performance",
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
          description="Track all 32 Steam achievements, complete unusual actions, find overlooked carrots and figurines, and finish the remaining equipment, character and robot upgrades."
          gameTitle="Quadrillion Carrots"
          gameHref="/quadrillion-carrots"
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 12, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <AchievementsContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
