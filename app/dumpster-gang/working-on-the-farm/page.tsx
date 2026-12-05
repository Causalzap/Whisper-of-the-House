import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/dumpster-gang/working-on-the-farm.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/dumpster-gang`;
const pageUrl = `${gameUrl}/working-on-the-farm`;

const metadataTitle = "Dumpster Gang Working on the Farm Walkthrough";
const metadataDescription =
  "Find the barn key, collect eggs and chickens, fill a bucket with milk, steal the pumpkin and tackle the horseshoe and trap challenges in Dumpster Gang.";
const articleDescription =
  "A Working on the Farm walkthrough covering chickens and eggs, the barn key, milk and the farmer’s bed, the prized pumpkin, horseshoes and breaking the Exterminator’s traps.";

const imageUrls = [
  `${siteUrl}/images/dumpster-gang/dumpster-gang-farm-fill-bucket-milk.webp`,
];

// Content was revised on this date. Add publishedTime/datePublished at actual publication.
const modifiedAt = "2026-12-05";

const toc = [
  { id: "farmyard-objectives", label: "Farmyard objectives" },
  { id: "barn-key-and-milk", label: "Barn access and milk" },
  { id: "find-the-barn-key", label: "Barn key" },
  { id: "fill-a-bucket-with-milk", label: "Fill a bucket with milk" },
  { id: "farmers-bed", label: "Farmer’s bed" },
  { id: "prized-pumpkin", label: "Prized pumpkin" },
  { id: "horseshoes-and-traps", label: "Optional challenges" },
  { id: "play-a-game-of-horseshoes", label: "Horseshoes" },
  { id: "break-exterminator-traps", label: "Break the traps" },
  { id: "beat-within-twelve-minutes", label: "Twelve-minute challenge" },
  { id: "leaving-the-farm", label: "Leave the farm" },
];

const relatedLinks = [
  { href: "/dumpster-gang/welcome-to-the-gang", label: "Welcome to the Gang Walkthrough" },
  { href: "/dumpster-gang/campfire-capers", label: "Campfire Capers Walkthrough" },
  { href: "/dumpster-gang/back-to-school", label: "Back to School Walkthrough" },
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
        width: 1238,
        height: 691,
        alt: "Filling a bucket with milk at the cow on the farm",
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
          name: "Working on the Farm",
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
        { "@type": "Thing", name: "Working on the Farm" },
        { "@type": "Thing", name: "Barn key" },
        { "@type": "Thing", name: "Milk" },
        { "@type": "Thing", name: "Horseshoes" },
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
        description={"Work through the farmyard objectives, unlock the barn and bring the right items to the farmhouse and burrow."}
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
