
import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import QuadrillionCarrotsContent from "@/data/quadrillion-carrots/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const pageUrl = `${siteUrl}/quadrillion-carrots`;

const metadataTitle = "Quadrillion Carrots Walkthrough & Guide";

const metadataDescription =
  "Progress through Quadrillion Carrots, unlock regions and keys, build your robot workforce, activate the portal, and open the final gate.";

const articleDescription =
  "Follow the progression from Skylight Field to The Great Gate, with advice on region choices, field rewards, equipment, automation, Ancient Stones, the final gate, and New Game Plus.";

const imageUrls = [
  `${siteUrl}/images/quadrillion-carrots/quadrillion-carrots-starting-field.webp`,
];

const toc = [
  { id: "progression-route", label: "Recommended progression route" },
  { id: "starting-field", label: "Skylight Field" },
  { id: "barn", label: "The barn and first region" },
  { id: "map-and-keys", label: "Fields, keys and bonuses" },
  { id: "terraced-hills", label: "Terraced Hills" },
  { id: "hidden-pass", label: "Hidden Pass" },
  { id: "leaping-heights", label: "Leaping Heights" },
  { id: "the-maze", label: "The Maze" },
  { id: "the-clearing", label: "The Clearing" },
  { id: "midgame-equipment", label: "Midgame equipment" },
  { id: "mandrakes-and-stones", label: "Mandrakes and Ancient Stones" },
  { id: "barn-safe", label: "Barn safe code" },
  { id: "cave", label: "The Cave and Mining Elevator" },
  { id: "portal", label: "Activate the portal" },
  { id: "the-great-gate", label: "The Great Gate and ending" },
  { id: "missing-carrots", label: "Finding missing carrots" },
  { id: "new-game-plus", label: "New Game Plus" },
];

const relatedLinks = [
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
    modifiedTime: "2026-12-12",
    images: [
      {
        url: imageUrls[0],
        width: 1081,
        height: 564,
        alt: "The first key unlocked after selling all 200 carrots in Skylight Field",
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
          url: pageUrl,
        },
        {
          "@type": "Thing",
          name: "Game progression",
        },
        {
          "@type": "Thing",
          name: "The Great Gate",
        },
        {
          "@type": "Thing",
          name: "New Game Plus",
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
          description="Start with the first 200 carrots, choose your next farming regions, collect keys, improve your harvesting operation, and activate the Ancient Stones on your way to The Great Gate."
          gameTitle="Quadrillion Carrots"
          gameHref="/quadrillion-carrots"
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          hideCurrentTitleInBreadcrumb
          updatedAt="December 12, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <QuadrillionCarrotsContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
