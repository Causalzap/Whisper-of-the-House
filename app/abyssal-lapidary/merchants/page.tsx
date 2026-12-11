import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/abyssal-lapidary/merchants.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/abyssal-lapidary`;
const pageUrl = `${gameUrl}/merchants`;

const metadataTitle = "Abyssal Lapidary Merchants & Mineral Sources";

const metadataDescription =
  "Find mineral suppliers, ore merchants, supply channels, and Mineral Hunter orders in Abyssal Lapidary, including rare gemstones and special minerals.";

const articleDescription =
  "Find merchants for specific minerals, compare their supply channels and arrange visits. Learn how to unlock Mineral Ledger entries and place orders with the Mineral Hunter.";

// Date of the current content revision. Set the publication date when the route first goes live.
const modifiedDate = "2026-12-11";
const updatedAt = "December 11, 2026";

const imageUrls = [
  `${siteUrl}/images/abyssal-lapidary/abyssal-lapidary-jademonger-turquoise.webp`,
];

const toc = [
  { id: "mineral-source-finder", label: "Find a Mineral Supplier" },
  { id: "ore-merchants", label: "Ore Merchants and Supply Channels" },
  { id: "merchant-appointments", label: "Booking Merchants" },
  { id: "mineral-ledger", label: "Merchant Mineral Ledgers" },
  { id: "mineral-hunter", label: "Ordering Minerals from the Mineral Hunter" },
  { id: "other-merchants-and-clients", label: "Other Merchants and Clients" },
];

const relatedLinks = [
  { href: "/abyssal-lapidary", label: "Abyssal Lapidary Guide" },
  { href: "/abyssal-lapidary/ore-list", label: "Abyssal Lapidary Ore List & Mineral Database" },
  { href: "/abyssal-lapidary/achievements", label: "Abyssal Lapidary Achievements Guide" },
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
        width: 1450,
        height: 818,
        alt: "Jademonger selling ore containing Crude Turquoise through the Silver Licence supply channel",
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
          name: "Abyssal Lapidary Merchants & Mineral Sources",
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
        { "@type": "Thing", name: "Ore merchants" },
        { "@type": "Thing", name: "Supply channels" },
        { "@type": "Thing", name: "Mineral Ledger" },
        { "@type": "Thing", name: "Mineral Hunter" },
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
