
import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import SecretsContent from "@/data/quadrillion-carrots/secrets.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/quadrillion-carrots`;
const pageUrl = `${gameUrl}/secrets`;

const metadataTitle = "Quadrillion Carrots Safe Code, Hidden Pass & Secrets";

const metadataDescription =
  "Read the four pipe symbols in your save and use field numbers to open the barn safe. Find Hidden Pass, activate the Ancient Stones and open the final gate.";

const articleDescription =
  "Find hidden equipment and areas in Quadrillion Carrots, solve the four-symbol barn safe, obtain Carrot Souls, free the Mining Elevator, and release the chained orbs at The Great Gate.";

const imageUrls = [
  `${siteUrl}/images/quadrillion-carrots/quadrillion-carrots-portal-open.webp`,
];

const toc = [
  { id: "barn-safe", label: "Barn safe code" },
  { id: "hidden-pass", label: "Hidden Pass" },
  { id: "mandrakes", label: "How to catch Mandrakes" },
  { id: "ancient-stones", label: "Ancient Stones and Carrot Souls" },
  { id: "portal", label: "Activate the portal" },
  { id: "maze", label: "The Maze and its center" },
  { id: "mining-elevator", label: "Mining Elevator" },
  { id: "carrot-in-the-stone", label: "The giant carrot in the stone" },
  { id: "boomerang", label: "Boomerang location" },
  { id: "final-gate", label: "Open the final gate" },
  { id: "explosive-carrots", label: "Explosive carrots" },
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
        width: 916,
        height: 633,
        alt: "Open portal surrounded by activated Ancient Stones in Quadrillion Carrots",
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
          name: "Barn Safe",
        },
        {
          "@type": "Thing",
          name: "Hidden Pass",
        },
        {
          "@type": "Thing",
          name: "Mandrakes",
        },
        {
          "@type": "Thing",
          name: "Ancient Stones",
        },
        {
          "@type": "Thing",
          name: "The Great Gate",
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
          description="Open the barn safe for the Air Strike, discover Hidden Pass, turn captured Mandrakes into Carrot Souls, and solve the stone mechanisms leading to the final gate."
          gameTitle="Quadrillion Carrots"
          gameHref="/quadrillion-carrots"
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 12, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <SecretsContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
