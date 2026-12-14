import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import CharactersContent from "@/data/probably-stolen/characters.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/probably-stolen`;
const pageUrl = `${hubUrl}/characters`;

const metadataTitle = "Probably Stolen Characters & NPC Guide";
const metadataDescription = "Find major Probably Stolen characters, NPC visit schedules, merchant unlocks, Georgio’s loan, Officer Lun’s choices, and key story events.";
const articleDescription = "Look up important visitors, their services and recurring visits, and prepare for one-time offers, reputation requirements, and story choices.";

const toc = [
  {
    "id": "main-characters",
    "label": "Main Characters and NPCs"
  },
  {
    "id": "story-characters",
    "label": "Important Story Characters"
  },
  {
    "id": "merchant-npcs",
    "label": "Merchants and Service Providers"
  },
  {
    "id": "faction-characters",
    "label": "Security and Faction Characters"
  },
  {
    "id": "wanted-criminals",
    "label": "Wanted Criminals"
  },
  {
    "id": "npc-schedule",
    "label": "NPC Visit Schedule and Events"
  },
  {
    "id": "character-choices",
    "label": "Character Choices You Should Not Miss"
  }
];

const relatedLinks = [
  {
    "href": "/probably-stolen",
    "label": "Probably Stolen Guide"
  },
  {
    "href": "/probably-stolen/eleanor",
    "label": "Eleanor Quest Guide"
  },
  {
    "href": "/probably-stolen/serpico",
    "label": "Serpico Quest Guide"
  },
  {
    "href": "/probably-stolen/wanted-list",
    "label": "Wanted List & Bounties"
  },
  {
    "href": "/probably-stolen/appraisal",
    "label": "Appraisal Calculator & Guide"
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
  },
  twitter: {
    card: "summary",
    title: metadataTitle,
    description: metadataDescription,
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
      inLanguage: "en",
      articleSection: "Probably Stolen Guides",
      about: { "@type": "VideoGame", name: "Probably Stolen" },
      mentions: [
        { "@type": "Thing", name: "Georgio" },
        { "@type": "Thing", name: "Officer Lun" },
        { "@type": "Thing", name: "Joe Wild" },
        { "@type": "Thing", name: "Sawyer" },
        { "@type": "Thing", name: "Dr. Jackson" },
        { "@type": "Thing", name: "Eleanor" },
        { "@type": "Thing", name: "Cadet Serpico" },
        { "@type": "Thing", name: "Retired merchants" },
        { "@type": "Thing", name: "NPC visit schedule" },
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
        <CharactersContent />
      </GuideArticlePage>
      <Footer />
    </>
  );
}
