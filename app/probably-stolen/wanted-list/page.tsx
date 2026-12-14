import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import WantedListContent from "@/data/probably-stolen/wanted-list.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/probably-stolen`;
const pageUrl = `${hubUrl}/wanted-list`;

const metadataTitle = "Probably Stolen Wanted List & Bounties";
const metadataDescription = "Identify the nine wanted criminals in Probably Stolen, compare bounties, decide who to report, and handle the Butcher and Lou storylines.";
const articleDescription = "Compare the Wanted poster with customers at your counter. Check bounty rewards, repeat trading opportunities, and the consequences of reporting each character.";

const imageUrl = `${siteUrl}/images/probably-stolen/wanted-poster.webp`;

const toc = [
  {
    "id": "wanted-criminals",
    "label": "Wanted List and Bounties"
  },
  {
    "id": "report-criminals",
    "label": "How to Identify and Report Criminals"
  },
  {
    "id": "who-to-report",
    "label": "Which Criminals Should You Report?"
  },
  {
    "id": "butcher",
    "label": "How to Get Rid of the Butcher"
  },
  {
    "id": "dangerous-visitors",
    "label": "Lou and Other Dangerous Visitors"
  },
  {
    "id": "story-criminals",
    "label": "Story-Related Wanted Characters"
  },
  {
    "id": "bounty-rewards",
    "label": "Bounty Bonuses and Reputation"
  }
];

const relatedLinks = [
  {
    "href": "/probably-stolen",
    "label": "Probably Stolen Guide"
  },
  {
    "href": "/probably-stolen/characters",
    "label": "Characters & NPCs"
  },
  {
    "href": "/probably-stolen/serpico",
    "label": "Serpico Quest Guide"
  },
  {
    "href": "/probably-stolen/eleanor",
    "label": "Eleanor Quest Guide"
  },
  {
    "href": "/probably-stolen/security-investigation",
    "label": "Security Investigation"
  },
  {
    "href": "/probably-stolen/factions",
    "label": "Factions & Reputation"
  }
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
    images: [{ url: imageUrl, width: 1210, height: 714, alt: "Wanted poster showing nine wanted criminals and their bounties in Probably Stolen" }],
  },
  twitter: {
    card: "summary_large_image",
    title: metadataTitle,
    description: metadataDescription,
    images: [imageUrl],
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
        { "@type": "ListItem", position: 2, name: "Probably Stolen", item: hubUrl },
        { "@type": "ListItem", position: 3, name: metadataTitle, item: pageUrl },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      headline: metadataTitle,
      datePublished: "2026-12-14",
      dateModified: "2026-12-14",
      description: articleDescription,
      url: pageUrl,
      image: [imageUrl],
      inLanguage: "en",
      articleSection: "Probably Stolen Guides",
      about: { "@type": "VideoGame", name: "Probably Stolen" },
      mentions: [
        { "@type": "Thing", name: "Wanted poster" },
        { "@type": "Thing", name: "James Bailey" },
        { "@type": "Thing", name: "The Butcher" },
        { "@type": "Thing", name: "Arthur Lafleur" },
        { "@type": "Thing", name: "Odin Haraldsson" },
        { "@type": "Thing", name: "Lou" },
        { "@type": "Thing", name: "Li Bei Wen" },
        { "@type": "Thing", name: "Juan" },
        { "@type": "Thing", name: "John Smith" },
        { "@type": "Thing", name: "Leroy" },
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
        description={articleDescription}
        gameTitle="Probably Stolen"
        gameHref="/probably-stolen"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt="December 14, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <WantedListContent />
      </GuideArticlePage>
      <Footer />
    </>
  );
}
