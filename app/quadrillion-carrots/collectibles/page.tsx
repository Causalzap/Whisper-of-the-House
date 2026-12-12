
import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import CollectiblesContent from "@/data/quadrillion-carrots/collectibles.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/quadrillion-carrots`;
const pageUrl = `${gameUrl}/collectibles`;

const metadataTitle = "Quadrillion Carrots Collectibles: All 10 Figurine Locations";

const metadataDescription =
  "Find all 10 carrot figurines by appearance and landmark. Check the barn display at 9/10 and tell the collection apart from the separate Targets counter.";

const articleDescription =
  "Identify all ten carrot figurines by their appearances and surrounding landmarks, including collectibles hidden in The Maze, Cave Field 3, Hidden Pass, and The Clearing.";

const imageUrls = [
  `${siteUrl}/images/quadrillion-carrots/quadrillion-carrots-astronaut-figurine.webp`,
];

const toc = [
  { id: "goggles-figurine", label: "1. Goggles figurine" },
  { id: "chef-figurine", label: "2. Chef figurine" },
  { id: "cowboy-figurine", label: "3. Cowboy figurine" },
  { id: "pirate-figurine", label: "4. Pirate figurine" },
  { id: "detective-figurine", label: "5. Detective figurine" },
  { id: "knight-figurine", label: "6. Knight figurine" },
  { id: "king-figurine", label: "7. King figurine" },
  { id: "wizard-figurine", label: "8. Wizard figurine" },
  { id: "astronaut-figurine", label: "9. Astronaut figurine" },
  { id: "ninja-figurine", label: "10. Ninja figurine" },
  { id: "missing-figurines", label: "Stuck at 9/10" },
  { id: "collection-achievement", label: "Complete the collection" },
  { id: "targets", label: "How to find and hit Targets" },
];

const relatedLinks = [
  {
    href: "/quadrillion-carrots",
    label: "Quadrillion Carrots Walkthrough & Guide",
  },
  {
    href: "/quadrillion-carrots/secrets",
    label: "Secrets & Puzzle Solutions",
  },
  {
    href: "/quadrillion-carrots/upgrades",
    label: "Best Tools & Upgrades",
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
        width: 1035,
        height: 589,
        alt: "Astronaut carrot figurine hidden among white flowers beside a stone path",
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
          name: "Carrot figurines",
        },
        {
          "@type": "Thing",
          name: "Gotta Carrot Them All!",
        },
        {
          "@type": "Thing",
          name: "Targets",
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
          description="Find the ten carrot figurines using their distinctive appearances, location clues, and surrounding landmarks. Complete your collection and learn how to reach difficult Targets."
          gameTitle="Quadrillion Carrots"
          gameHref="/quadrillion-carrots"
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 12, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <CollectiblesContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
