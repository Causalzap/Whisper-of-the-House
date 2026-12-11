import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/abyssal-lapidary/ore-list.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/abyssal-lapidary`;
const pageUrl = `${gameUrl}/ore-list`;

const metadataTitle = "Abyssal Lapidary Ore List & Mineral Database";

const metadataDescription =
  "Find mineral types, gem grades, hardness, toughness, colours, special effects, and known mineral suppliers in Abyssal Lapidary.";

const articleDescription =
  "Compare known mineral and host rock properties, including gem grades, hardness, toughness and transmitted colours. Find unusual mineral effects and known acquisition methods.";

// Date of the current content revision. Set the publication date when the route first goes live.
const modifiedDate = "2026-12-11";
const updatedAt = "December 11, 2026";

const imageUrls = [
  `${siteUrl}/images/abyssal-lapidary/abyssal-lapidary-mineral-topaz.webp`,
];

const toc = [
  { id: "mineral-database", label: "Mineral Database" },
  { id: "mineral-types", label: "Mineral Types and Gem Grades" },
  { id: "hardness-and-toughness", label: "Hardness and Toughness" },
  { id: "special-minerals", label: "Special Minerals" },
  { id: "where-to-find-minerals", label: "Where to Find Minerals" },
];

const relatedLinks = [
  { href: "/abyssal-lapidary", label: "Abyssal Lapidary Guide" },
  { href: "/abyssal-lapidary/merchants", label: "Abyssal Lapidary Merchants & Mineral Sources" },
  { href: "/abyssal-lapidary/achievements", label: "Abyssal Lapidary Achievements Guide" },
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
    modifiedTime: modifiedDate,
    images: [
      {
        url: imageUrls[0],
        width: 1216,
        height: 560,
        alt: "Crude Topaz identification panel showing Gem Grade 3, Hardness 8 and Toughness 3 in Abyssal Lapidary",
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
          name: "Abyssal Lapidary",
          item: gameUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Abyssal Lapidary Ore List & Mineral Database",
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
      dateModified: modifiedDate,
      articleSection: "Abyssal Lapidary Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Abyssal Lapidary",
          url: gameUrl,
        },
        { "@type": "Thing", name: "Mineral properties" },
        { "@type": "Thing", name: "Mineral Codex" },
        { "@type": "Thing", name: "Hardness and toughness" },
        { "@type": "Thing", name: "Special minerals" },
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
        gameTitle="Abyssal Lapidary"
        gameHref="/abyssal-lapidary"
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
