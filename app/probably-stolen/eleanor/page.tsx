import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import EleanorContent from "@/data/probably-stolen/eleanor.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/probably-stolen`;
const pageUrl = `${hubUrl}/eleanor`;

const metadataTitle = "Probably Stolen Eleanor Quest Guide";
const metadataDescription = "Follow Eleanor's quest in Probably Stolen: the fake uncle, Care Package, bail, 800-Credit investigation, and the return or leak endings.";
const articleDescription = "Decide what to do with Eleanor's Care Package, help her if she is arrested, fund her investigation, and choose what to do with the drive.";

const imageUrl = `${siteUrl}/images/probably-stolen/eleanor-fake-uncle.webp`;

const toc = [
  {
    "id": "meeting-eleanor",
    "label": "Meeting Eleanor"
  },
  {
    "id": "eleanor-uncle",
    "label": "Should You Report Eleanor's Uncle?"
  },
  {
    "id": "eleanor-bail",
    "label": "How to Get Eleanor Out of Jail"
  },
  {
    "id": "eleanor-food",
    "label": "Helping Eleanor with Food or Credits"
  },
  {
    "id": "eleanor-investigator",
    "label": "Raising 800 Credits for Eleanor"
  },
  {
    "id": "eleanor-drive",
    "label": "Return or Leak the Drive?"
  },
  {
    "id": "eleanor-rewards",
    "label": "Eleanor's Endings and Rewards"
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
    "href": "/probably-stolen/hydroponics",
    "label": "Hydroponics & Nutrifruit"
  },
  {
    "href": "/probably-stolen/factions",
    "label": "Factions & Reputation"
  },
  {
    "href": "/probably-stolen/security-investigation",
    "label": "Security Investigation"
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
    images: [{ url: imageUrl, width: 1478, height: 668, alt: "Eleanor's supposed uncle visiting the shop in Probably Stolen" }],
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
        { "@type": "Thing", name: "Eleanor" },
        { "@type": "Thing", name: "Care Package" },
        { "@type": "Thing", name: "Private investigator" },
        { "@type": "Thing", name: "Nutrifruit Seeds" },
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
        <EleanorContent />
      </GuideArticlePage>
      <Footer />
    </>
  );
}
