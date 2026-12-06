import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import LostBitcoinTheMawContent from "@/data/lost-bitcoin/the-maw.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/lost-bitcoin`;
const pageUrl = `${gameUrl}/the-maw`;
const metadataTitle = "Lost Bitcoin The Maw Guide";
const metadataDescription = "Build all three Maw stages in Lost Bitcoin, from Widemouth and Giant tank to Tube mail, with material requirements, production chains, and assembly steps.";
const articleDescription = "Make Widemouth, Giant tank, and Tube mail in order. Check each project’s materials, adapt your existing production lines, and finish assembly at the Tool forge.";
const datePublished = "2026-12-06";
const dateModified = "2026-12-06";

const imageUrls = [
  `${siteUrl}/images/lost-bitcoin/lost-bitcoin-maw-tube-mail-completed.webp`,
];

const toc = [
  { id: "unlock-the-maw", label: "How to Unlock the Maw" },
  { id: "widemouth", label: "Stage 1: Widemouth" },
  { id: "giant-tank", label: "Stage 2: Giant Tank" },
  { id: "tube-mail", label: "Stage 3: Tube Mail" },
  { id: "make-mini-bots", label: "How to Make Mini-Bots" },
  { id: "maw-assembly", label: "How to Assemble the Maw" },
  { id: "total-maw-materials", label: "Total Materials Required for the Maw" },
  { id: "reuse-maw-production-lines", label: "How to Reuse the Factory Between Maw Stages" },
  { id: "maw-production-stuck", label: "Why Is the Maw Not Being Completed?" },
  { id: "use-the-completed-maw", label: "Using the Completed Maw" },
];

const relatedLinks = [
  { href: "/lost-bitcoin", label: "Lost Bitcoin Walkthrough & Guide" },
  { href: "/lost-bitcoin/factory", label: "Factory & Automation Guide" },
  { href: "/lost-bitcoin/scrap-colossus", label: "Scrap Colossus Guide" },
  { href: "/lost-bitcoin/upgrades", label: "Best Upgrades & Skill Tree" },
  { href: "/lost-bitcoin/achievements", label: "Achievements Guide" },
];

export const metadata: Metadata = {
  title: metadataTitle,
  description: metadataDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "article",
    url: pageUrl,
    title: metadataTitle,
    description: metadataDescription,
    siteName: "Whisper of the House",
    publishedTime: datePublished,
    modifiedTime: dateModified,
    images: [
      {
        url: imageUrls[0],
        width: 663,
        height: 458,
        alt: "Completed Maw vacuum with the Tube mail stage completion notification",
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
          name: "Lost Bitcoin",
          item: gameUrl,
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
      datePublished,
      dateModified,
      articleSection: "Lost Bitcoin Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Lost Bitcoin",
          url: gameUrl,
        },
        { "@type": "Thing", name: "The Maw" },
        { "@type": "Thing", name: "Widemouth" },
        { "@type": "Thing", name: "Giant tank" },
        { "@type": "Thing", name: "Tube mail" },
        { "@type": "Thing", name: "Tool forge" },
        { "@type": "Thing", name: "Mini-Bot" },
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
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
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
        gameTitle="Lost Bitcoin"
        gameHref="/lost-bitcoin"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt="December 6, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <LostBitcoinTheMawContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
