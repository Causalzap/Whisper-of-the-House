import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import SerpicoContent from "@/data/probably-stolen/serpico.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/probably-stolen`;
const pageUrl = `${hubUrl}/serpico`;

const metadataTitle = "Probably Stolen Serpico Quest Guide";
const metadataDescription = "Save Cadet Serpico in Probably Stolen. Deliver 2,000 kcal of food or use Georgio, choose where to send the evidence, and collect equipment rewards.";
const articleDescription = "Help Serpico after he goes into hiding, deliver food before the deadline, and understand the evidence choices and equipment rewards.";

const imageUrl = `${siteUrl}/images/probably-stolen/georgio-serpico-food-options.webp`;

const toc = [
  {
    "id": "meeting-serpico",
    "label": "Meeting Cadet Serpico"
  },
  {
    "id": "report-serpico",
    "label": "Should You Report Serpico?"
  },
  {
    "id": "serpico-food",
    "label": "How to Get Food to Serpico"
  },
  {
    "id": "serpico-evidence",
    "label": "Who Should Serpico Give the Evidence To?"
  },
  {
    "id": "serpico-endings",
    "label": "Serpico's Endings"
  },
  {
    "id": "serpico-rewards",
    "label": "Serpico's Rewards"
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
    "href": "/probably-stolen/wanted-list",
    "label": "Wanted List & Bounties"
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
    images: [{ url: imageUrl, width: 1326, height: 784, alt: "Georgio offering to deliver food to Serpico for Credits or a Lower Levels favor" }],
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
        { "@type": "Thing", name: "Cadet Serpico" },
        { "@type": "Thing", name: "Georgio" },
        { "@type": "Thing", name: "Dumping Ground" },
        { "@type": "Thing", name: "Security reputation" },
        { "@type": "Thing", name: "Lower Levels Favor" },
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
        <SerpicoContent />
      </GuideArticlePage>
      <Footer />
    </>
  );
}
