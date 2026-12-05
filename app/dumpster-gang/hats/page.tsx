import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/dumpster-gang/hats.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/dumpster-gang`;
const pageUrl = `${gameUrl}/hats`;

const metadataTitle = "Dumpster Gang Hats & Unlock Guide";
const metadataDescription =
  "Compare Dumpster Gang hat abilities, learn how to earn Shinies and Golden Vouchers, unlock cosmetics and choose equipment for your next mission.";
const articleDescription =
  "A Dumpster Gang hats and unlock guide covering thirteen hat abilities, equipment choices, Shinies, Dumpster Dive, Golden Vouchers, body types and cosmetic collections.";

const imageUrls = [
  `${siteUrl}/images/dumpster-gang/dumpster-gang-dumpster-dive-loyalty-card.webp`,
];

// Content was revised on this date. Add publishedTime/datePublished at actual publication.
const modifiedAt = "2026-12-05";

const toc = [
  { id: "unlock-hats", label: "Unlock hats permanently" },
  { id: "earn-shinies", label: "Earn Shinies" },
  { id: "dumpster-dive", label: "Dumpster Dive" },
  { id: "golden-voucher", label: "Golden Vouchers" },
  { id: "picked-up-hats", label: "Hats found during missions" },
  { id: "hat-abilities", label: "Hat abilities" },
  { id: "choose-a-hat", label: "Choose a hat" },
  { id: "best-hats-for-carrying-items", label: "Carrying items" },
  { id: "best-hats-for-locked-doors", label: "Accessing locked rooms" },
  { id: "body-types", label: "Body types" },
  { id: "unlock-jimothy", label: "Unlock Jimothy" },
  { id: "coats-and-emotes", label: "Coats and emotes" },
];

const relatedLinks = [
  { href: "/dumpster-gang/working-on-the-farm", label: "Working on the Farm Walkthrough" },
  { href: "/dumpster-gang/a-rainy-robbery", label: "A Rainy Robbery Walkthrough" },
  { href: "/dumpster-gang/behind-enemy-lines", label: "Behind Enemy Lines Walkthrough" },
  { href: "/dumpster-gang/achievements", label: "Achievements Guide" },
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
    modifiedTime: modifiedAt,
    images: [
      {
        url: imageUrls[0],
        width: 810,
        height: 411,
        alt: "Vouchers and stamps screen showing the six-stamp Golden Voucher reward",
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
          name: "Dumpster Gang",
          item: gameUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Hats & Unlock Guide",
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
      dateModified: modifiedAt,
      articleSection: "Dumpster Gang Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Dumpster Gang",
          url: gameUrl,
        },
        { "@type": "Thing", name: "Hat abilities" },
        { "@type": "Thing", name: "Dumpster Dive" },
        { "@type": "Thing", name: "Golden Voucher" },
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
        description={"Compare useful hat abilities and choose equipment for carrying, movement, combat or locked rooms. Learn how to unlock hats permanently."}
        gameTitle="Dumpster Gang"
        gameHref="/dumpster-gang"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt="December 5, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <Content />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
