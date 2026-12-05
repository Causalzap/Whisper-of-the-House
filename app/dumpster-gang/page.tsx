import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/dumpster-gang/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/dumpster-gang`;
const pageUrl = gameUrl;

const metadataTitle = "Dumpster Gang Walkthrough & Guide";
const metadataDescription =
  "Find all ten main missions in Dumpster Gang, learn how jobs, tools and co-op work, and choose routes for optional challenges, hats and achievements.";
const articleDescription =
  "A Dumpster Gang walkthrough and guide with links to all ten main missions, solo and co-op objectives, tools, stamina, hideout collections, bonus missions, hats and achievement requirements.";

const imageUrls = [
  `${siteUrl}/images/dumpster-gang/dumpster-gang-welcome-to-the-gang-challenges.webp`,
];

// Content was revised on this date. Add publishedTime/datePublished at actual publication.
const modifiedAt = "2026-12-05";

const toc = [
  { id: "mission-progression", label: "Mission list and progression" },
  { id: "starting-a-job", label: "Starting and completing jobs" },
  { id: "mission-results", label: "Mission results" },
  { id: "solo-and-co-op", label: "Solo vs co-op" },
  { id: "controls-and-interactions", label: "Movement and interactions" },
  { id: "doors-and-tools", label: "Doors and tools" },
  { id: "stamina-and-escaping", label: "Stamina and survival" },
  { id: "hideout-and-items", label: "Items and hideout decorations" },
  { id: "shiny-rewards-and-hats", label: "Shinies, hats and vouchers" },
  { id: "bonus-jobs", label: "Bonus missions" },
  { id: "achievements-and-completion", label: "Achievements and completion" },
  { id: "after-main-missions", label: "After the main missions" },
];

const relatedLinks = [
  { href: "/dumpster-gang/welcome-to-the-gang", label: "Welcome to the Gang Walkthrough" },
  { href: "/dumpster-gang/hats", label: "Hats & Unlock Guide" },
  { href: "/dumpster-gang/achievements", label: "Achievements Guide" },
  { href: "/dumpster-gang/belly-of-the-beast", label: "Belly of the Beast Walkthrough" },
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
    modifiedTime: modifiedAt,
    images: [
      {
        url: imageUrls[0],
        width: 583,
        height: 578,
        alt: "Welcome to the Gang mission results with all four reward indicators filled",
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
          name: "Dumpster Gang",
          item: gameUrl,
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
      dateModified: modifiedAt,
      articleSection: "Dumpster Gang Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Dumpster Gang",
          url: gameUrl,
        },
        { "@type": "Thing", name: "Mission progression" },
        { "@type": "Thing", name: "Solo and co-op" },
        { "@type": "Thing", name: "Bonus missions" },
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
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <GuideArticlePage
        title={metadataTitle}
        description={"Find your current mission, choose the right tools and learn how to earn rewards, unlock bonus jobs and progress through the gang’s ten main missions."}
        gameTitle="Dumpster Gang"
        gameHref="/dumpster-gang"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        hideCurrentTitleInBreadcrumb
        updatedAt="December 5, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <Content />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
