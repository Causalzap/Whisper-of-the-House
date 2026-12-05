import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/dumpster-gang/behind-enemy-lines.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/dumpster-gang`;
const pageUrl = `${gameUrl}/behind-enemy-lines`;

const metadataTitle = "Dumpster Gang Behind Enemy Lines Walkthrough";
const metadataDescription =
  "Explore John’s Pest Control, free caged raccoons, steal van wheels, tackle the life savings objective and learn about Jimothy in Dumpster Gang.";
const articleDescription =
  "A Behind Enemy Lines walkthrough with guidance on headquarters access, caged raccoons, the tire wrench, spare boots, life savings, mousetraps, Jimothy and optional challenge requirements.";

const imageUrls = [
  `${siteUrl}/images/dumpster-gang/dumpster-gang-behind-enemy-lines-caged-raccoons.webp`,
];

// Content was revised on this date. Add publishedTime/datePublished at actual publication.
const modifiedAt = "2026-12-05";

const toc = [
  { id: "enter-pest-control", label: "Enter John’s Pest Control" },
  { id: "rescue-raccoons", label: "Free the caged raccoons" },
  { id: "missing-caged-raccoons", label: "Remaining cages" },
  { id: "van-wheels", label: "Steal van wheels" },
  { id: "carry-the-wheels-outside", label: "Move the wheels outside" },
  { id: "wreck-apartment-and-steal-boots", label: "Apartment and spare boots" },
  { id: "life-savings", label: "Eat the life savings" },
  { id: "mouse-traps", label: "Use mouse traps" },
  { id: "unlock-jimothy", label: "Unlock Jimothy" },
  { id: "behind-enemy-lines-challenges", label: "Optional challenges" },
  { id: "dont-enter-laundromat", label: "Avoid the laundromat" },
];

const relatedLinks = [
  { href: "/dumpster-gang/cut-the-power", label: "Cut the Power Walkthrough" },
  { href: "/dumpster-gang/belly-of-the-beast", label: "Belly of the Beast Walkthrough" },
  { href: "/dumpster-gang/hats", label: "Hats & Unlock Guide" },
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
        width: 673,
        height: 453,
        alt: "Open Cage interaction in John’s Pest Control",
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
          name: "Behind Enemy Lines",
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
        { "@type": "Thing", name: "Behind Enemy Lines" },
        { "@type": "Thing", name: "John’s Pest Control" },
        { "@type": "Thing", name: "Jimothy" },
        { "@type": "Thing", name: "Tire Wrench" },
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
        description={"Find the tools and locked rooms you need for the headquarters objectives, including raccoon rescues, vehicle loot and the Exterminator’s savings."}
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
