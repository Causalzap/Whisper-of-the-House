import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/warframe-tau/fornax-spy.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Warframe: Tau";
const gameHref = "/warframe-tau";
const pageUrl = `${siteUrl}/warframe-tau/fornax-spy`;

const metadataTitle = "Warframe Fornax Spy Vaults Guide";
const metadataDescription =
  "Find Jackpot Bot codes, use the Parazon on matching symbol terminals, follow three vault layouts, and check Dabormu reward chances.";
const articleDescription =
  "Read the three symbols from each vault’s Jackpot Bot, reach the matching terminals, and recover from alarm or code problems while farming Fornax Spy rewards.";

const publishedTime = "2026-12-10";
const modifiedTime = "2026-12-10";
const updatedAt = "December 10, 2026";

const imageUrls = [
  `${siteUrl}/images/warframe-tau/warframe-fornax-spy-symbol-puzzle.webp`,
];

const toc = [
  { id: "unlock-fornax-spy", label: "Where to Start Fornax Spy Missions" },
  { id: "spy-vault-layouts", label: "Fornax Spy Vault Routes" },
  { id: "spy-vault-code-not-working", label: "Why Is the Fornax Spy Code Not Working?" },
  { id: "fornax-spy-rewards", label: "Fornax Spy Rewards and Dabormu Drop Chances" },
];

const relatedLinks = [
  { href: "/warframe-tau", label: "Warframe Tau Walkthrough & Guide" },
  { href: "/warframe-tau/fornax", label: "Warframe Fornax Standing & Ante Guide" },
  { href: "/warframe-tau/weapons", label: "Warframe Tau Weapons & Farming Guide" },
  { href: "/warframe-tau/kullervo-prime", label: "Warframe Kullervo Prime Relics & Farming Guide" },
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
    publishedTime,
    modifiedTime,
    images: [
      {
        url: imageUrls[0],
        width: 1248,
        height: 742,
        alt: "Fornax Spy symbol terminals and Parazon interaction prompt",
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
          item: `${siteUrl}${gameHref}`,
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
      datePublished: publishedTime,
      dateModified: modifiedTime,
      articleSection: "Warframe Tau Guides",
      about: [
        { "@type": "VideoGame", name: "Warframe" },
        { "@type": "Thing", name: "Fornax Spy" },
        { "@type": "Thing", name: "Jackpot Bots" },
        { "@type": "Thing", name: "Parazon" },
        { "@type": "Thing", name: "Dabormu" },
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
        description={articleDescription}
        gameTitle={gameTitle}
        gameHref={gameHref}
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt={updatedAt}
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <Content />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
