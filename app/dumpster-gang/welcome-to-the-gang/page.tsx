import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/dumpster-gang/welcome-to-the-gang.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/dumpster-gang`;
const pageUrl = `${gameUrl}/welcome-to-the-gang`;

const metadataTitle = "Dumpster Gang Welcome to the Gang Walkthrough";
const metadataDescription =
  "Complete Welcome to the Gang in Dumpster Gang: clog toilets, brew coffee, reach the lawn mower shed and tackle the nine-minute and alarm challenges.";
const articleDescription =
  "A Welcome to the Gang walkthrough covering the house objectives, clogging toilets, brewing coffee, reaching the lawn mower shed and the optional time, alarm and soccer challenges.";

const imageUrls = [
  `${siteUrl}/images/dumpster-gang/dumpster-gang-coffee-maker-pot-tin.webp`,
];

// Content was revised on this date. Add publishedTime/datePublished at actual publication.
const modifiedAt = "2026-12-05";

const toc = [
  { id: "start-and-outdoor-objectives", label: "Start and outdoor objectives" },
  { id: "clog-the-toilets", label: "Clog the toilets" },
  { id: "brew-and-drink-coffee", label: "Brew and drink coffee" },
  { id: "find-the-coffee-pot-and-tin", label: "Coffee pot and tin" },
  { id: "steal-the-lawn-mower", label: "Steal the lawn mower" },
  { id: "escape-and-challenges", label: "Escape and optional challenges" },
  { id: "set-off-a-loud-alarm", label: "Set off a loud alarm" },
  { id: "score-a-soccer-goal", label: "Score a soccer goal" },
  { id: "beat-within-nine-minutes", label: "Nine-minute challenge" },
  { id: "after-welcome-to-the-gang", label: "Next missions" },
];

const relatedLinks = [
  { href: "/dumpster-gang/working-on-the-farm", label: "Working on the Farm Walkthrough" },
  { href: "/dumpster-gang/back-to-school", label: "Back to School Walkthrough" },
  { href: "/dumpster-gang/a-rainy-robbery", label: "A Rainy Robbery Walkthrough" },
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
        width: 817,
        height: 587,
        alt: "Coffee-making equipment in the house during Welcome to the Gang",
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
          name: "Welcome to the Gang",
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
        { "@type": "Thing", name: "Welcome to the Gang" },
        { "@type": "Thing", name: "Coffee" },
        { "@type": "Thing", name: "Lawn mower" },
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
        description={"Start with the house objectives, then work through the toilet, coffee and lawn mower tasks on your current to-do list."}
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
