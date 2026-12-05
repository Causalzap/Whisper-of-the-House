import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/dumpster-gang/belly-of-the-beast.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/dumpster-gang`;
const pageUrl = `${gameUrl}/belly-of-the-beast`;

const metadataTitle = "Dumpster Gang Belly of the Beast Walkthrough";
const metadataDescription =
  "Open the final vault, collect the Teddy Bear, defeat John Exterminator and check the final mission’s three optional challenges in Dumpster Gang.";
const articleDescription =
  "A Belly of the Beast walkthrough covering the vault, its required game items and prying interaction, the Teddy Bear, the final encounter, optional challenge requirements and the ending.";

const imageUrls = [
  `${siteUrl}/images/dumpster-gang/dumpster-gang-belly-teddy-bear.webp`,
];

// Content was revised on this date. Add publishedTime/datePublished at actual publication.
const modifiedAt = "2026-12-05";

const toc = [
  { id: "find-the-vault", label: "Find the vault" },
  { id: "find-dynamite-and-lighter", label: "Find the required vault items" },
  { id: "open-the-vault", label: "Open the vault" },
  { id: "greatest-treasure", label: "Greatest treasure" },
  { id: "final-boss", label: "Defeat John Exterminator" },
  { id: "coop-boss-fight", label: "Co-op boss fight" },
  { id: "boss-defeated", label: "When the fight is over" },
  { id: "optional-challenges", label: "Optional challenges" },
  { id: "hurt-exterminator-unique-ways", label: "Six unique ways" },
  { id: "steal-treasure-while-conscious", label: "Treasure while John is conscious" },
  { id: "timed-boss-clear", label: "Ten-minute challenge" },
  { id: "after-beating-the-game", label: "After beating the game" },
];

const relatedLinks = [
  { href: "/dumpster-gang/behind-enemy-lines", label: "Behind Enemy Lines Walkthrough" },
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
        width: 725,
        height: 412,
        alt: "Teddy Bear displayed on a pedestal inside the vault",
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
          name: "Belly of the Beast",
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
        { "@type": "Thing", name: "Belly of the Beast" },
        { "@type": "Thing", name: "Vault" },
        { "@type": "Thing", name: "Teddy Bear" },
        { "@type": "Thing", name: "John Exterminator" },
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
        description={"Enter the vault, steal John’s treasure and follow the final fight’s objective until you can return to the burrow."}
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
