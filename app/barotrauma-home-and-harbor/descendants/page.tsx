import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import BarotraumaDescendantsContent from "@/data/barotrauma-home-and-harbor/descendants.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/barotrauma-home-and-harbor`;
const pageUrl = `${hubUrl}/descendants`;
const gameTitle = "Barotrauma Home & Harbor";

const metadataTitle =
  "Barotrauma Home & Harbor Descendants Guide";

const metadataDescription =
  "Find the Descendants, follow the Shortcut Network objectives and Alita’s missions through Escalation, locate spacecraft components and compare submarines.";

const articleDescription =
  "Follow the emergency signal and ancient network objectives to meet Alita the Firstborn. Learn the Submit Ideologues mission sequence, Escalation objectives, spacecraft component locations and the differences between the four Descendant submarines.";

const imageUrls = [
  `${siteUrl}/images/barotrauma-home-and-harbor/descendants-knuckleduster-purchase.webp`,
];

const toc = [
  { id: "how-to-find-descendants", label: "Find the Descendants" },
  { id: "unlock-shortcut-network", label: "Shortcut Network requirements" },
  { id: "alita-the-firstborn", label: "Meet Alita the Firstborn" },
  { id: "descendants-splinter-faction", label: "Submit Ideologues missions" },
  { id: "escalation", label: "Escalation" },
  { id: "spacecraft-project", label: "Spacecraft project" },
  { id: "coalition-funding", label: "Scientists’ funding request" },
  { id: "descendant-submarines", label: "Descendant submarines" },
  { id: "descendant-equipment", label: "Weapons and equipment" },
];

const relatedLinks = [
  {
    href: "/barotrauma-home-and-harbor",
    label: "Barotrauma Home & Harbor Guide",
  },
  {
    href: "/barotrauma-home-and-harbor/outpost",
    label: "Outpost Guide",
  },
  {
    href: "/barotrauma-home-and-harbor/research-tree",
    label: "Research Tree Guide",
  },
  {
    href: "/barotrauma-home-and-harbor/outpost-economy",
    label: "Outpost Management Guide",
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
    title: metadataTitle,
    description: metadataDescription,
    siteName: "Whisper of the House",
    publishedTime: "2026-12-03",
    modifiedTime: "2026-12-03",
    images: [
      {
        url: imageUrls[0],
        width: 942,
        height: 483,
        alt: "DAV Knuckleduster submarine specifications at Wolstone Outpost Shipyard",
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
          name: gameTitle,
          item: hubUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: metadataTitle,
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
      datePublished: "2026-12-03",
      dateModified: "2026-12-03",
      articleSection: "Barotrauma Home & Harbor Guides",
      about: [
        {
          "@type": "VideoGame",
          name: gameTitle,
        },
        {
          "@type": "Thing",
          name: "The Descendants",
        },
        {
          "@type": "Thing",
          name: "Shortcut Network",
        },
        {
          "@type": "Thing",
          name: "Alita the Firstborn",
        },
        {
          "@type": "Thing",
          name: "Spacecraft project",
        },
        {
          "@type": "Thing",
          name: "Descendant submarines",
        },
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
          __html: JSON.stringify(jsonLd),
        }}
      />

      <GuideArticlePage
        title={metadataTitle}
        description={articleDescription}
        gameTitle={gameTitle}
        gameHref="/barotrauma-home-and-harbor"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt="December 3, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <BarotraumaDescendantsContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
