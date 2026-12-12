import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import CardGradingContent from "@/data/tcg-card-shop-simulator/card-grading.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/tcg-card-shop-simulator`;
const pageUrl = `${hubUrl}/card-grading`;

const metadataTitle = "TCG Card Shop Simulator Card Grading: Grade or Sell?";
const metadataDescription =
  "Compare grading fees, turnaround times and raw sale value. See which cards to submit, when to pay for faster service and why regrading can lower a grade.";
const articleDescription =
  "Use your shop's cash balance and the card's raw value to decide whether to submit, sell or regrade it.";

const imageUrls = [
  `${siteUrl}/images/tcg-card-shop-simulator/tcg-card-shop-simulator-grading-service-options.webp`,
  `${siteUrl}/images/tcg-card-shop-simulator/tcg-card-shop-simulator-grade-9-value-825.webp`,
  `${siteUrl}/images/tcg-card-shop-simulator/tcg-card-shop-simulator-regrade-downgrade-to-8.webp`,
];
const heroImage = imageUrls[0];

const toc = [
  { id: "how-to-grade", label: "How to grade cards" },
  { id: "what-is-worth-grading", label: "Cards worth grading" },
  { id: "grade-or-sell", label: "Grade or sell" },
  { id: "grading-speed", label: "Turnaround times" },
  { id: "batch-submissions", label: "Batch submissions" },
  { id: "regrading", label: "Regrading risks" },
  { id: "when-to-stop-regrading", label: "When to stop" },
  { id: "grading-mistakes", label: "Common mistakes" },
];

const relatedLinks = [
  { href: "/tcg-card-shop-simulator/money-guide", label: "Shop Budget and Cash Flow" },
  { href: "/tcg-card-shop-simulator/achievements", label: "Achievement Checklist" },
  { href: "/tcg-card-shop-simulator/best-decks", label: "Tetramon Decks" },
  { href: "/tcg-card-shop-simulator", label: "TCG Card Shop Simulator Guide" },
];

export const metadata: Metadata = {
  title: metadataTitle,
  description: metadataDescription,
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: metadataTitle,
    description: metadataDescription,
    url: pageUrl,
    siteName: "Whisper of the House",
    type: "article",
    images: [
      {
        url: heroImage,
        width: 600,
        height: 300,
        alt: "Standard grading fee and turnaround time",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: metadataTitle,
    description: metadataDescription,
    images: [heroImage],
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
          name: "TCG Card Shop Simulator",
          item: hubUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Card Grading",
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
      headline:
        "What Cards Are Worth Grading in TCG Card Shop Simulator?",
      description: articleDescription,
      image: imageUrls,
      inLanguage: "en",
      dateModified: "2026-12-12",
      articleSection: "Game Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "TCG Card Shop Simulator",
        },
        { "@type": "Thing", name: "Card Grading" },
      ],
      author: {
        "@id": `${siteUrl}#organization`,
      },
      publisher: {
        "@id": `${siteUrl}#organization`,
      },
      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },
      isPartOf: {
        "@id": `${siteUrl}#website`,
      },
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}#organization`,
      name: "Whisper of the House",
      url: siteUrl,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}#website`,
      name: "Whisper of the House",
      url: siteUrl,
    },
  ],
};

export default function Page() {
  return (
    <>
      <Header />

      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />

        <GuideArticlePage
          title="What Cards Are Worth Grading in TCG Card Shop Simulator?"
          description={articleDescription}
          gameTitle="TCG Card Shop Simulator"
          gameHref="/tcg-card-shop-simulator"
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 12, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <CardGradingContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}