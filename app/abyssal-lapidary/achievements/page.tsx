import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/abyssal-lapidary/achievements.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/abyssal-lapidary`;
const pageUrl = `${gameUrl}/achievements`;

const metadataTitle = "Abyssal Lapidary Achievements Guide";

const metadataDescription =
  "Find all 31 Abyssal Lapidary achievements, including licence milestones, mineral collection, jewellery challenges, and hidden story requirements.";

const articleDescription =
  "Check all 31 achievement requirements and learn how to unlock goals such as Fragile and Fair, Ready for a Rainy Day, Your Own Doing and the Colossal Atlas.";

// Date of the current content revision. Set the publication date when the route first goes live.
const modifiedDate = "2026-12-11";
const updatedAt = "December 11, 2026";

const imageUrls = [
  `${siteUrl}/images/abyssal-lapidary/abyssal-lapidary-mineral-phosphophyllite.webp`,
];

const toc = [
  { id: "achievement-checklist", label: "All 31 Abyssal Lapidary Achievements" },
  { id: "licences-and-first-commission", label: "Licences and Your First Commission" },
  { id: "mineral-collection", label: "Mineral Collection Achievements" },
  { id: "shopkeeping", label: "Savings, Reserve Fund and Shop Upgrades" },
  { id: "crafting-challenges", label: "Jewellery and Processing Challenges" },
  { id: "auction-achievement", label: "Your Own Doing — Your Own Auction Lot" },
  { id: "story-achievements", label: "Hidden Story Achievements" },
];

const relatedLinks = [
  { href: "/abyssal-lapidary", label: "Abyssal Lapidary Guide" },
  { href: "/abyssal-lapidary/ore-list", label: "Abyssal Lapidary Ore List & Mineral Database" },
  { href: "/abyssal-lapidary/merchants", label: "Abyssal Lapidary Merchants & Mineral Sources" },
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
        width: 1300,
        height: 822,
        alt: "Superb Phosphophyllite appraisal displaying Gem Grade 5, Hardness 1 and Toughness 1",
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
          name: "Abyssal Lapidary Achievements Guide",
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
        { "@type": "Thing", name: "Steam achievements" },
        { "@type": "Thing", name: "Mineral Codex completion" },
        { "@type": "Thing", name: "Phosphophyllite" },
        { "@type": "Thing", name: "Colossal Atlas" },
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
