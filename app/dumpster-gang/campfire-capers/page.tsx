import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/dumpster-gang/campfire-capers.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/dumpster-gang`;
const pageUrl = `${gameUrl}/campfire-capers`;

const metadataTitle = "Dumpster Gang Campfire Capers Walkthrough";
const metadataDescription =
  "Unlock the basement, open cans of beans, befriend the guard dog, roast marshmallows and check the optional challenges in Dumpster Gang Campfire Capers.";
const articleDescription =
  "A Campfire Capers walkthrough covering basement access, canned beans, befriending the guard dog, marshmallows, the campfire, mission interactions and optional challenges.";

const imageUrls = [
  `${siteUrl}/images/dumpster-gang/dumpster-gang-campfire-beans-can-opener.webp`,
];

// Content was revised on this date. Add publishedTime/datePublished at actual publication.
const modifiedAt = "2026-12-05";

const toc = [
  { id: "basement-and-beans", label: "Break into the basement" },
  { id: "eat-cans-of-beans", label: "Open and eat canned beans" },
  { id: "befriend-guard-dog", label: "Befriend the guard dog" },
  { id: "roast-marshmallows", label: "Roast marshmallows" },
  { id: "find-marshmallows-and-sticks", label: "Marshmallows and sticks" },
  { id: "light-the-campfire", label: "Light the campfire" },
  { id: "missing-marshmallows", label: "Missing marshmallows" },
  { id: "make-a-big-explosion", label: "Explosion objective" },
  { id: "campfire-challenges", label: "Optional challenges" },
  { id: "timed-clear", label: "Fifteen-minute challenge" },
];

const relatedLinks = [
  { href: "/dumpster-gang/working-on-the-farm", label: "Working on the Farm Walkthrough" },
  { href: "/dumpster-gang/a-rainy-robbery", label: "A Rainy Robbery Walkthrough" },
  { href: "/dumpster-gang/snow-day", label: "Snow Day Walkthrough" },
  { href: "/dumpster-gang/achievements", label: "Achievements Guide" },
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
        width: 830,
        height: 614,
        alt: "Open Can interaction for the canned beans objective",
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
          name: "Campfire Capers",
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
        { "@type": "Thing", name: "Campfire Capers" },
        { "@type": "Thing", name: "Guard dog" },
        { "@type": "Thing", name: "Marshmallows" },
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
        description={"Find the farm’s basement supplies, turn the guard dog friendly and prepare what you need for the campfire objectives."}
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
