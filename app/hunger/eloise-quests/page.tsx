import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import HungerEloiseQuestsContent from "@/data/hunger/eloise-quests.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/hunger`;
const pageUrl = `${hubUrl}/eloise-quests`;

const metadataTitle =
  "HUNGER Eloise Quest Guide: Cauldron Unlock & All 7 Book Locations";

const metadataDescription =
  "Unlock the Cauldron in HUNGER by progressing Eloise and Louis together. Prepare quest materials and keys, and find all seven Down From Mount Sinai books.";

const articleTitle =
  "HUNGER Eloise Quest Guide: How Do You Unlock the Cauldron?";

const articleDescription =
  "Follow Eloise's questline, combine compatible Louis quests, prepare materials and keys, find the seven books, and complete Crossing The Threshold for the Silver Pocket.";

const jsonLdDescription =
  "Follow Eloise's questline in HUNGER with compatible Louis quests, material requirements, key preparation, all seven Down From Mount Sinai book locations, and the Crossing The Threshold quest for Cauldron access and Silver Pocket.";

const modifiedAt = "2026-12-04";

const imageUrls = [
  `${siteUrl}/images/hunger/hunger-down-from-mount-sinai-objectives.webp`,
  `${siteUrl}/images/hunger/hunger-a-warm-welcome-quest.webp`,
  `${siteUrl}/images/hunger/hunger-early-quest-progression.webp`,
  `${siteUrl}/images/hunger/hunger-making-dough-flour.webp`,
  `${siteUrl}/images/hunger/hunger-gavroche-family-quest.webp`,
  `${siteUrl}/images/hunger/hunger-quest-item-indicator.webp`,
  `${siteUrl}/images/hunger/hunger-red-votive-candle.webp`,
  `${siteUrl}/images/hunger/hunger-a-touch-of-bribery.webp`,
  `${siteUrl}/images/hunger/hunger-crossing-the-threshold-quest.webp`,
  `${siteUrl}/images/hunger/hunger-census-of-1806-location.webp`,
  `${siteUrl}/images/hunger/hunger-course-in-agriculture-rozier-location.webp`,
  `${siteUrl}/images/hunger/hunger-catechisme-christian-doctrine-location.webp`,
  `${siteUrl}/images/hunger/hunger-spirit-of-the-laws-location.webp`,
  `${siteUrl}/images/hunger/hunger-natural-history-buffon-location.webp`,
  `${siteUrl}/images/hunger/hunger-codex-medicamentarius-location.webp`,
  `${siteUrl}/images/hunger/hunger-course-in-civil-architecture-rondelet-location.webp`,
];

const toc = [
  { id: "eloise-quest-order", label: "Eloise Quest Order" },
  { id: "materials-to-save", label: "Materials and Keys to Save" },
  { id: "a-warm-welcome", label: "A Warm Welcome" },
  { id: "making-dough", label: "Making Dough and Flour Locations" },
  { id: "the-gavroche-family", label: "Gavroche Family Camp" },
  { id: "last-embers", label: "Last Embers and Charcoal" },
  { id: "mapping-the-front", label: "Mapping the Front" },
  { id: "bare-necessities", label: "Bare Necessities" },
  { id: "ink-in-the-ashes", label: "Ink In The Ashes" },
  { id: "pushing-back-the-shadows", label: "Red Votive Candle Location" },
  { id: "a-touch-of-bribery", label: "A Touch of Bribery" },
  { id: "down-from-mount-sinai", label: "Down From Mount Sinai" },
  { id: "sarlat-farm-books", label: "Sarlat Farm Book Locations" },
  { id: "jacques-bridge-books", label: "Jacques Bridge Book Locations" },
  { id: "sombre-forest-books", label: "Sombre Forest Book Locations" },
  { id: "book-route-planning", label: "Book Collection Route and Keys" },
  { id: "crossing-the-threshold", label: "Crossing The Threshold and Silver Pocket" },
  { id: "eloise-quest-problems", label: "Eloise Quest Problems" },
];

const relatedLinks = [
  {
    href: "/hunger/quests",
    label: "Quest Order for All Five NPCs",
  },
  {
    href: "/hunger/items-to-keep",
    label: "Quest Materials and Valuable Items to Keep",
  },
  {
    href: "/hunger/professions",
    label: "Choose Professions After Making Dough",
  },
  {
    href: "/hunger/extraction#lockbox",
    label: "How to Equip and Use the Lockbox",
  },
  {
    href: "/hunger",
    label: "HUNGER Beginner Progression Walkthrough",
  },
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
    siteName: "Whisper of the House",
    title: metadataTitle,
    description: metadataDescription,
    images: imageUrls,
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
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Whisper of the House",
      url: siteUrl,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Whisper of the House",
      url: siteUrl,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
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
          name: "HUNGER",
          item: hubUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Eloise Quests",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: articleTitle,
      description: jsonLdDescription,
      image: imageUrls,
      inLanguage: "en",
      dateModified: modifiedAt,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      about: {
        "@type": "VideoGame",
        name: "HUNGER",
      },
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      author: {
        "@id": `${siteUrl}/#organization`,
      },
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ],
};

export default function HungerEloiseQuestsPage() {
  return (
    <>
      <Header />

      <div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <GuideArticlePage
          title={articleTitle}
          description={articleDescription}
          gameTitle="HUNGER"
          gameHref="/hunger"
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 4, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <HungerEloiseQuestsContent />
        </GuideArticlePage>
      </div>

      <Footer />
    </>
  );
}