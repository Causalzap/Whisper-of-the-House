import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import Content from "@/data/drunken-goddess-reflux/endings.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/drunken-goddess-reflux";
const pageUrl = `${siteUrl}/drunken-goddess-reflux/endings`;
const gameTitle = "Drunken Goddess Reflux";

const metadataTitle = "Drunken Goddess Reflux Endings Guide";
const metadataDescription = "Find the conditions for all 11 endings, the three paintings, the Goddess Fragment, final glass choices and 99 Showdowns in Hell.";
const articleDescription = "The eleven endings, their prerequisites, the door branches, Femme’s room, Pandora’s Box paintings, Goddess Fragment, final glass choices and the 99 Showdowns in Hell challenge.";
const pageDescription = "Choose the right story branch, collect the missing endings and avoid unnecessary restarts when working toward the true ending or optional outcomes.";

const publishedAt = "2026-12-09";
const modifiedAt = "2026-12-09";
const updatedAt = "December 9, 2026";

const imageUrls = [
  `${siteUrl}/images/drunken-goddess-reflux/drunken-goddess-reflux-final-glass-choice.webp`,
];

const toc = [
  { id: "all-endings", label: "All 11 Drunken Goddess Reflux Endings" },
  { id: "ending-order", label: "Recommended Ending Order" },
  { id: "continue-new-game", label: "Continue vs New Game" },
  { id: "early-bad-endings", label: "Early Bad Endings" },
  { id: "door-endings", label: "The Two Keys and the Door Endings" },
  { id: "femmes-room", label: "How to Enter Femme's Room" },
  { id: "pandoras-box", label: "PANDORA'S BOX: All Three Painting Locations" },
  { id: "true-ending", label: "How to Get the True Ending" },
  { id: "a-toast-to-hell", label: "A TOAST TO HELL and 99 Showdowns in Hell" },
  { id: "self-pollution", label: "SELF-POLLUTION" },
];

const relatedLinks = [
  { href: "/drunken-goddess-reflux", label: "Walkthrough & Guide" },
  { href: "/drunken-goddess-reflux/cards", label: "Cards & Souls Guide" },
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
        width: 1512,
        height: 1040,
        alt: "The final Close Hell and Keep Toasting glass choices",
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
        { "@type": "Thing", name: "GODDESS REGAINED" },
        { "@type": "Thing", name: "PARADISE LOST" },
        { "@type": "Thing", name: "PANDORA’S BOX" },
        { "@type": "Thing", name: "SELF-POLLUTION" },
        { "@type": "Thing", name: "99 Showdowns in Hell" },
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
