import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import BarotraumaHomeAndHarborContent from "@/data/barotrauma-home-and-harbor/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/barotrauma-home-and-harbor`;
const pageUrl = hubUrl;
const gameTitle = "Barotrauma Home & Harbor";

const metadataTitle =
  "Barotrauma Home & Harbor Walkthrough & Guide";

const metadataDescription =
  "Start Home & Harbor, claim and develop an outpost, unlock research and shortcuts, and follow the Descendants storyline to the spacecraft project.";

const articleDescription =
  "Balance submarine missions with outpost development as you explore Europa. Follow the opening campaign milestones through the Descendants spacecraft project, choose research priorities, and learn how Singularity Reactors and prosthetics work.";

const imageUrls = [
  `${siteUrl}/images/barotrauma-home-and-harbor/outpost-take-ownership.webp`,
];

const toc = [
  { id: "how-to-start", label: "Start Home & Harbor" },
  { id: "dlc-vs-companion-update", label: "DLC and free Companion Update" },
  { id: "campaign-progression", label: "Campaign progression" },
  { id: "first-outpost", label: "Claim your first outpost" },
  { id: "outpost-development", label: "Develop your outpost" },
  { id: "early-research-priority", label: "Early research priorities" },
  { id: "descendants-story-progression", label: "Descendants storyline" },
  { id: "spacecraft-project", label: "Spacecraft project" },
  { id: "descendant-submarines", label: "When to buy a Descendant submarine" },
  { id: "singularity-reactor", label: "Singularity Reactor" },
  { id: "prosthetics", label: "Prosthetics and cybernetics" },
];

const relatedLinks = [
  {
    href: "/barotrauma-home-and-harbor/outpost",
    label: "Outpost Guide",
  },
  {
    href: "/barotrauma-home-and-harbor/outpost-economy",
    label: "Outpost Management Guide",
  },
  {
    href: "/barotrauma-home-and-harbor/research-tree",
    label: "Research Tree Guide",
  },
  {
    href: "/barotrauma-home-and-harbor/descendants",
    label: "Descendants Guide",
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
    publishedTime: "2026-12-03",
    modifiedTime: "2026-12-03",
    images: [
      {
        url: imageUrls[0],
        width: 1050,
        height: 790,
        alt: "An outpost inhabitant offering ownership as a reward for a rescue mission",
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
          name: gameTitle,
          item: hubUrl,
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
      datePublished: "2026-12-03",
      dateModified: "2026-12-03",
      articleSection: "Barotrauma Home & Harbor Guides",
      about: [
        {
          "@type": "VideoGame",
          name: gameTitle,
        },
        {
          "@type": "Thing",
          name: "Campaign progression",
        },
        {
          "@type": "Thing",
          name: "Player-owned outposts",
        },
        {
          "@type": "Thing",
          name: "The Descendants",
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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd),
        }}
      />

      <GuideArticlePage
        title={metadataTitle}
        description={articleDescription}
        gameTitle={gameTitle}
        gameHref="/barotrauma-home-and-harbor"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        hideCurrentTitleInBreadcrumb={true}
        updatedAt="December 3, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <BarotraumaHomeAndHarborContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
