import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import Content from "@/data/drunken-goddess-reflux/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/drunken-goddess-reflux";
const pageUrl = `${siteUrl}/drunken-goddess-reflux`;
const gameTitle = "Drunken Goddess Reflux";

const metadataTitle = "Drunken Goddess Reflux Walkthrough & Guide";
const metadataDescription = "Follow the four story levels, recover the Silver and Golden Keys, obtain the Goddess Fragment, and choose the true or happy ending.";
const articleDescription = "A walkthrough of the four story levels, early match decisions, permanent level rewards, Silver and Golden Keys, the Goddess Fragment route, final choices and the post-story challenge.";
const pageDescription = "Find your next objective from the opening showdown to the final glass choice, including how to recover both keys and unlock the Goddess Fragment.";

const publishedAt = "2026-12-09";
const modifiedAt = "2026-12-09";
const updatedAt = "December 9, 2026";

const imageUrls = [
  `${siteUrl}/images/drunken-goddess-reflux/drunken-goddess-reflux-silver-key-mirror.webp`,
];

const toc = [
  { id: "progression", label: "How Progression Works" },
  { id: "first-match", label: "Your First Match" },
  { id: "silver-key", label: "Level 1: Get the Silver Key" },
  { id: "golden-key", label: "Level 2: Get the Golden Key" },
  { id: "recover-both-keys", label: "Level 3: Recover Both Keys" },
  { id: "goddess-fragment", label: "How to Get the Goddess Fragment" },
  { id: "level-4", label: "Level 4: Close Hell" },
  { id: "final-choice", label: "The Final Choice" },
  { id: "after-the-story", label: "After the Story: 99 Showdowns in Hell" },
];

const relatedLinks = [
  { href: "/drunken-goddess-reflux/cards", label: "Cards & Souls Guide" },
  { href: "/drunken-goddess-reflux/endings", label: "Endings Guide" },
  { href: "/drunken-goddess-reflux/achievements", label: "Achievements Guide" },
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
        width: 1966,
        height: 1006,
        alt: "Silver Soul in the bar mirror with the Swallow option",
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
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: gameTitle,
          item: `${siteUrl}${gameHref}`,
        },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      headline: metadataTitle,
      description: articleDescription,
      url: pageUrl,
      image: imageUrls,
      inLanguage: "en",
      datePublished: publishedAt,
      dateModified: modifiedAt,
      articleSection: "Drunken Goddess Reflux Guides",
      about: [
        {
          "@type": "VideoGame",
          name: gameTitle,
          alternateName: "PUKEY GODDESS SHOT TRICK",
          url: "https://store.steampowered.com/app/4150720/",
        },
        { "@type": "Thing", name: "Story progression" },
        { "@type": "Thing", name: "Silver Key" },
        { "@type": "Thing", name: "Golden Key" },
        { "@type": "Thing", name: "Goddess Fragment" },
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
        description={pageDescription}
        gameTitle={gameTitle}
        gameHref={gameHref}
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        hideCurrentTitleInBreadcrumb={true}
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
