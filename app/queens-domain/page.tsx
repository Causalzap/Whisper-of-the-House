import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import QueensDomainContent from "@/data/queens-domain/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const pageUrl = `${siteUrl}/queens-domain`;

const metadataTitle =
  "Queen's Domain Guide: Getting Started, Dungeons & Endings";

const metadataDescription =
  "Start Queen's Domain, unlock Endu and new areas, follow dungeon progression, and learn what to do after the first ending without restarting.";

const articleTitle =
  "How Do You Start Queen's Domain and Reach the Other Endings?";

const articleDescription =
  "Find your first weapons, unlock Endu and Wind Dash, follow the main dungeon route, and discover how to continue toward other endings on the same save.";

const imageUrls = [
  `${siteUrl}/images/queens-domain/holy-sword-endu-pickup.webp`,
  `${siteUrl}/images/queens-domain/azure-torch-tower-approach.webp`,
];

const heroImage = imageUrls[0];


const toc = [
  {
    id: "next-destination",
    label: "Where to go next",
  },
  {
    id: "where-to-start",
    label: "What to do first",
  },
  {
    id: "movement",
    label: "Wind Dash and broken bridges",
  },
  {
    id: "tower-unlock",
    label: "Unlock the Tower of Knowledge",
  },
  {
    id: "dungeons",
    label: "Obmuer, Tower & Deimpo",
  },
  {
    id: "combat",
    label: "Combat and damage types",
  },
  {
    id: "coins-and-shop",
    label: "Best early purchases",
  },
  {
    id: "saving",
    label: "Saving, healing and status effects",
  },
  {
    id: "after-first-ending",
    label: "What to Do After the First Ending",
  },
  {
    id: "achievements",
    label: "Achievements and collectibles",
  },
];

const relatedLinks = [
  {
    href: "/queens-domain/isle-of-neasied-walkthrough",
    label: "Opening Walkthrough: Shrine Guardian & Endu",
  },
  {
    href: "/queens-domain/progression-guide",
    label: "Where to Go Next & Three Gargoyle Beacons",
  },
  {
    href: "/queens-domain/endu-holy-sword",
    label: "Holy Sword Endu: Wind Gems & Upgrades",
  },
  {
    href: "/queens-domain/pandora-blade",
    label: "Pandora Blade: Location, Secret Jump & MAX",
  },
  {
    href: "/queens-domain/obmuer-temple-walkthrough",
    label: "Obmuer Temple: Slates, Keys & Dagoom",
  },
  {
    href: "/queens-domain/tower-of-knowledge-walkthrough",
    label: "Tower of Knowledge: Puzzles & Necronomicon",
  },
  {
    href: "/queens-domain/missing-books",
    label: "All Six Missing Books & Shelf Order",
  },
  {
    href: "/queens-domain/deimpo-mausoleum",
    label: "Deimpo Mausoleum: Six Sigils & Boss",
  },
  {
    href: "/queens-domain/verdant-hollow-statues",
    label: "All 8 Sipeha Statues & Verdant Hollow Gate",
  },
  {
    href: "/queens-domain/achievements",
    label: "All 53 Achievements & Checklist",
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
    publishedTime: "2026-10-31",
    modifiedTime: "2026-11-17",
    images: [
      {
        url: heroImage,
        alt: "Holy Sword Endu in Queen's Domain",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: metadataTitle,
    description: metadataDescription,
    images: [heroImage],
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
          name: "Queen's Domain",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: articleTitle,
      description: articleDescription,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      image: imageUrls,
      datePublished: "2026-10-31",
      dateModified: "2026-11-17",
      author: {
        "@id": `${siteUrl}/#organization`,
      },
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@type": "ItemList",
      name: "Queen's Domain Guides",
      itemListElement: relatedLinks.map((link, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: link.label,
        url: `${siteUrl}${link.href}`,
      })),
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Whisper of the House",
      url: siteUrl,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Whisper of the House",
      url: siteUrl,
    },
  ],
};

export default function QueensDomainPage() {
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
          gameTitle="Queen's Domain"
          gameHref="/queens-domain"
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="November 17, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <QueensDomainContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}