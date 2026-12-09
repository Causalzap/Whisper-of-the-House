import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import Content from "@/data/drunken-goddess-reflux/achievements.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/drunken-goddess-reflux";
const pageUrl = `${siteUrl}/drunken-goddess-reflux/achievements`;
const gameTitle = "Drunken Goddess Reflux";

const metadataTitle = "Drunken Goddess Reflux Achievements Guide";
const metadataDescription = "Track 35 Steam achievements, including 14 hidden achievements. Find unlock conditions for special drinks, 99 ABV, Bad Buzz and endings.";
const articleDescription = "Steam achievement unlock conditions and a progress checklist, including hidden endings, special liquors, key rewards, 99 ABV, Astaquila, Bad Buzz and Engagement Shot.";
const pageDescription = "Check the requirements for each achievement, plan the harder unlocks and keep track of the tasks you still need to complete.";

const publishedAt = "2026-12-09";
const modifiedAt = "2026-12-09";
const updatedAt = "December 9, 2026";

const imageUrls = [
  `${siteUrl}/images/drunken-goddess-reflux/drunken-goddess-reflux-goddess-fragment.webp`,
];

const toc = [
  { id: "achievement-checklist", label: "Drunken Goddess Reflux Achievement Checklist" },
  { id: "early-unlocks", label: "Achievements to Collect Early" },
  { id: "bunny", label: "Bunny" },
  { id: "cocytus-achievement", label: "COCYTUS Achievement vs COCYTUS Ending" },
  { id: "story-keys", label: "Silver Key and Golden Key" },
  { id: "one-night-stand", label: "One-Night Stand" },
  { id: "drink-achievements", label: "How to Unlock All 10 Liquor Achievements" },
  { id: "pukey-kiss", label: "Pukey Kiss Achievement" },
  { id: "goddess-fragment", label: "Goddess Fragment" },
  { id: "astaquila", label: "How to Get the Astaquila Achievement" },
  { id: "99-achievement", label: "How to Get the 99 Achievement" },
  { id: "bad-buzz", label: "Bad Buzz" },
  { id: "delirium", label: "DELIRIUM" },
  { id: "ending-achievements", label: "Hidden Ending Achievements and Missable Choices" },
  { id: "engagement-shot", label: "Engagement Shot" },
  { id: "flat-broke", label: "Flat Broke" },
];

const relatedLinks = [
  { href: "/drunken-goddess-reflux", label: "Walkthrough & Guide" },
  { href: "/drunken-goddess-reflux/cards", label: "Cards & Souls Guide" },
  { href: "/drunken-goddess-reflux/endings", label: "Endings Guide" },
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
        width: 1016,
        height: 752,
        alt: "The Goddess Fragment item and its Key of the Mother description",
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
        { "@type": "Thing", name: "Steam achievements" },
        { "@type": "Thing", name: "Hidden achievements" },
        { "@type": "Thing", name: "Goddess Fragment" },
        { "@type": "Thing", name: "99 ABV" },
        { "@type": "Thing", name: "Bad Buzz" },
        { "@type": "Thing", name: "Astaquila" },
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
