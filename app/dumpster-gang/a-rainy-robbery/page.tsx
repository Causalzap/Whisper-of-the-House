import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/dumpster-gang/a-rainy-robbery.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/dumpster-gang`;
const pageUrl = `${gameUrl}/a-rainy-robbery`;

const metadataTitle = "Dumpster Gang A Rainy Robbery Walkthrough";
const metadataDescription =
  "Find garden gnomes, open the safe for gold bars, reach the trumpet room and tackle the loot and coffee challenges in Dumpster Gang A Rainy Robbery.";
const articleDescription =
  "An A Rainy Robbery walkthrough covering gnome destruction and extraction, air horns, the drill and safe, trumpet room access, televisions, the gamer computer and optional challenges.";

const imageUrls = [
  `${siteUrl}/images/dumpster-gang/dumpster-gang-rainy-gold-bar.webp`,
];

// Content was revised on this date. Add publishedTime/datePublished at actual publication.
const modifiedAt = "2026-12-05";

const toc = [
  { id: "gnomes-and-air-horns", label: "Gnomes and air horns" },
  { id: "safe-and-gold-bar", label: "Safe and gold bars" },
  { id: "find-the-drill", label: "Find the drill" },
  { id: "open-the-safe", label: "Open the safe" },
  { id: "music-room-trumpet", label: "Music room and trumpet" },
  { id: "steal-tvs-and-gaming-computer", label: "Televisions and gamer computer" },
  { id: "heavy-loot-and-challenges", label: "Optional challenges" },
  { id: "extract-five-gnomes", label: "Extract five gnomes" },
  { id: "make-and-drink-coffee", label: "Make coffee again" },
  { id: "timed-clear", label: "Fifteen-minute challenge" },
];

const relatedLinks = [
  { href: "/dumpster-gang/welcome-to-the-gang", label: "Welcome to the Gang Walkthrough" },
  { href: "/dumpster-gang/campfire-capers", label: "Campfire Capers Walkthrough" },
  { href: "/dumpster-gang/hats", label: "Hats & Unlock Guide" },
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
        width: 684,
        height: 542,
        alt: "Gold bars inside the opened safe during A Rainy Robbery",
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
          name: "A Rainy Robbery",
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
        { "@type": "Thing", name: "A Rainy Robbery" },
        { "@type": "Thing", name: "Garden gnomes" },
        { "@type": "Thing", name: "Gold bars" },
        { "@type": "Thing", name: "Trumpet" },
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
        description={"Search the house for gnomes and instruments, use the right tools to reach the gold bars and plan your heavier loot deliveries."}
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
