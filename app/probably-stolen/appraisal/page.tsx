import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import AppraisalContent from "@/data/probably-stolen/appraisal.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/probably-stolen`;
const pageUrl = `${hubUrl}/appraisal`;

const metadataTitle = "Probably Stolen Appraisal Calculator & Guide";
const metadataDescription = "Calculate Cybernetic Hand, Ribwich, and Plasma Cartridge values in Probably Stolen. Check authenticity, bonuses, appraisal grades, and estimated fees.";
const articleDescription = "Value appraisal items by their visible attributes, check authenticity and special bonuses, and estimate service fees before submitting your estimate.";

const toc = [
  {
    "id": "appraisal-calculator",
    "label": "Appraisal Calculator"
  },
  {
    "id": "how-appraisals-work",
    "label": "How Appraisals Work"
  },
  {
    "id": "cybernetic-hand",
    "label": "Cybernetic Hand Appraisal"
  },
  {
    "id": "ribwich",
    "label": "Ribwich Appraisal"
  },
  {
    "id": "plasma-cartridge",
    "label": "Plasma Cartridge Appraisal"
  },
  {
    "id": "appraisal-fees",
    "label": "Appraisal Grades and Fees"
  },
  {
    "id": "appraisal-ranks",
    "label": "Appraisal Ranks and Item Unlocks"
  },
  {
    "id": "appraisal-customers",
    "label": "How to Attract Appraisal Customers"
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
    "href": "/probably-stolen/money-making",
    "label": "Money-Making Planner"
  },
  {
    "href": "/probably-stolen/achievements#perfect-appraisals",
    "label": "An Eye for Value: Perfect Appraisals"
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
        { "@type": "Thing", name: "Appraiser Board" },
        { "@type": "Thing", name: "Cybernetic Hand" },
        { "@type": "Thing", name: "Ribwich" },
        { "@type": "Thing", name: "Plasma Cartridge" },
        { "@type": "Thing", name: "Appraisal grades and fees" },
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
        <AppraisalContent />
      </GuideArticlePage>
      <Footer />
    </>
  );
}
