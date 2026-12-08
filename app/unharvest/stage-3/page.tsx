import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import UnharvestStage3Content from "@/data/unharvest/stage-3.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/unharvest`;
const pageUrl = `${gameUrl}/stage-3`;

const metadataTitle = "Unharvest Stage 3 & Rebirth Guide";
const metadataDescription = "Beat Stage 3 in Unharvest with the right Rebirth upgrades. Earn Rebirth Points, overcome the timer, and clear the Cosmos.";
const description = "Learn why Rebirth Points stop increasing, which permanent upgrades to buy, and how to turn short timed runs into a final Cosmos clear.";
const jsonLdDescription = "A Stage 3 guide for Unharvest covering the ten-minute timer, Rebirth Points and the remaining upgrade requirement, permanent upgrade choices, Despair income, Siege, and Cosmic Entity.";

const publishedAt = "2026-12-08";
const modifiedAt = "2026-12-08";

const imageUrls = [
  `${siteUrl}/images/unharvest/unharvest-rebirth-points-upgrade-requirement.webp`,
];

const toc = [
  { id: "stage-3-mechanics", label: "How Stage 3 works" },
  { id: "first-rebirth", label: "Your first Rebirth" },
  { id: "rebirth-points", label: "Earning Rebirth Points" },
  { id: "rebirth-upgrades", label: "Best Rebirth upgrades" },
  { id: "despair-farming", label: "Building Despair" },
  { id: "late-game-abilities", label: "Fever, Echo and Cosmic Entity" },
  { id: "siege", label: "How to use Siege" },
  { id: "final-clearing", label: "Final clearing" },
];

const relatedLinks = [
  { href: "/unharvest", label: "Unharvest Walkthrough & Guide" },
  { href: "/unharvest/achievements", label: "Unharvest Achievements Guide" },
  { href: "/unharvest/collectibles", label: "Unharvest Collectibles & Star Locations" },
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
    publishedTime: publishedAt,
    modifiedTime: modifiedAt,
    images: [
      {
        url: imageUrls[0],
        width: 1072,
        height: 802,
        alt: "Stage 3 skill tree showing the zero Rebirth Points reward and 29 more requirement",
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
          name: "Unharvest",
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
      "@type": "WebPage",
      "@id": pageUrl,
      url: pageUrl,
      name: metadataTitle,
      description: metadataDescription,
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      isPartOf: { "@id": `${siteUrl}#website` },
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      headline: metadataTitle,
      description: jsonLdDescription,
      url: pageUrl,
      image: imageUrls,
      inLanguage: "en",
      datePublished: publishedAt,
      dateModified: modifiedAt,
      articleSection: "Unharvest Guides",
      about: [
        { "@type": "VideoGame", name: "Unharvest", url: gameUrl },
        { "@type": "Thing", name: "Rebirth Points" },
        { "@type": "Thing", name: "Permanent Rebirth upgrades" },
        { "@type": "Thing", name: "Cosmos clearing" },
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
        description={description}
        gameTitle="Unharvest"
        gameHref="/unharvest"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt="December 8, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <UnharvestStage3Content />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
