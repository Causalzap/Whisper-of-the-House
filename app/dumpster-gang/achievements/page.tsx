import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/dumpster-gang/achievements.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/dumpster-gang`;
const pageUrl = `${gameUrl}/achievements`;

const metadataTitle = "Dumpster Gang Achievements Guide";
const metadataDescription =
  "Track all 27 Dumpster Gang Steam achievements, check 30 optional mission challenges, and plan item, cosmetic, bonus mission and crown achievements.";
const articleDescription =
  "A Dumpster Gang achievement guide with a 27-item checklist, all 30 optional mission challenge requirements, unique item and cosmetic collections, bonus missions and the hidden crown achievement.";

const imageUrls = [
  `${siteUrl}/images/dumpster-gang/dumpster-gang-welcome-to-the-gang-challenges.webp`,
];

// Content was revised on this date. Add publishedTime/datePublished at actual publication.
const modifiedAt = "2026-12-05";

const toc = [
  { id: "achievement-checklist", label: "Achievement checklist" },
  { id: "main-missions-and-challenges", label: "Mission and 100% achievements" },
  { id: "all-optional-challenges", label: "All 30 optional challenges" },
  { id: "mission-completion-strategy", label: "Mission completion strategy" },
  { id: "collect-items-and-cosmetics", label: "Items and cosmetics" },
  { id: "unique-items", label: "10 and 50 unique items" },
  { id: "every-hat-coat-and-emote", label: "Every Hat, Coat and Emote" },
  { id: "bonus-missions-and-crown", label: "Bonus missions and crown" },
  { id: "every-bonus-mission", label: "Every Bonus Mission" },
  { id: "crown-master", label: "You (Didn’t) Drop This, King" },
  { id: "completion-order", label: "Completion order" },
];

const relatedLinks = [
  { href: "/dumpster-gang", label: "Dumpster Gang Walkthrough & Guide" },
  { href: "/dumpster-gang/hats", label: "Hats & Unlock Guide" },
  { href: "/dumpster-gang/behind-enemy-lines", label: "Behind Enemy Lines Walkthrough" },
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
        alt: "A completed main mission results screen with four reward indicators filled",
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
        {
          "@type": "ListItem",
          position: 3,
          name: "Achievements Guide",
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
      dateModified: modifiedAt,
      articleSection: "Dumpster Gang Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Dumpster Gang",
          url: gameUrl,
        },
        { "@type": "Thing", name: "Steam achievements" },
        { "@type": "Thing", name: "Optional challenges" },
        { "@type": "Thing", name: "Crown achievement" },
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
        description={"Track your Steam achievements with a 27-item checklist and look up the optional challenges, collection goals and crown requirement."}
        gameTitle="Dumpster Gang"
        gameHref="/dumpster-gang"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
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
