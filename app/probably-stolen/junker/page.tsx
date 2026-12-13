import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import JunkerContent from "@/data/probably-stolen/junker.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/probably-stolen`;
const pageUrl = `${hubUrl}/junker`;

const metadataTitle =
  "Probably Stolen Junker Guide";

const metadataDescription =
  "Start as a Junker in Probably Stolen, dismantle Ruined Machines, find the hidden stash, upgrade your Makeshift Reactor and plan equipment purchases.";

const articleTitle =
  "Probably Stolen Junker Guide";

const articleDescription =
  "Build a Junker business from your first Ruined Machine through the early weeks. Manage recovered parts, storage, rent and Reactor power, then decide when to buy a Recycler or Deconstructor.";

const imageUrls = [
  `${siteUrl}/images/probably-stolen/junker-starting-inventory.webp`,
  `${siteUrl}/images/probably-stolen/salvage-small-ruined-machine.webp`,
  `${siteUrl}/images/probably-stolen/junker-retired-junker-tools.webp`,
  `${siteUrl}/images/probably-stolen/junker-makeshift-reactor-upgrade.webp`,
  `${siteUrl}/images/probably-stolen/salvage-scrap-compactor.webp`,
  `${siteUrl}/images/probably-stolen/junker-hidden-stash-module-programmer.webp`,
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
    images: [
      {
        url: imageUrls[0],
        alt: "Junker starting inventory and Scav Scanner attributes",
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

const toc = [
  { id: "junker-start", label: "Starting as a Junker" },
  { id: "first-machine", label: "Strip Your First Ruined Machine" },
  { id: "first-week", label: "Your First Week" },
  { id: "makeshift-reactor", label: "Makeshift Reactor & Power" },
  { id: "second-week", label: "Clear Space & Process Materials" },
  { id: "junker-automation", label: "Recycler or Deconstructor" },
];

const relatedLinks = [
  { href: "/probably-stolen", label: "Probably Stolen Walkthrough & Guide" },
  { href: "/probably-stolen/salvage", label: "Salvage: Recycler & Deconstructor" },
  { href: "/probably-stolen/furnace", label: "Furnace: Perfect Ingots & Blast Module" },
  { href: "/probably-stolen/money-making", label: "Money-Making Planner & Profit Calculator" },
  { href: "/probably-stolen/keycards", label: "Keycards & Supply Crates" },
];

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
          name: "Probably Stolen",
          item: hubUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Junker Guide",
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
      headline: articleTitle,
      description: articleDescription,
      image: imageUrls,
      inLanguage: "en",
      datePublished: "2026-12-13",
      dateModified: "2026-12-13",
      about: [
        { "@type": "VideoGame", name: "Probably Stolen" },
        { "@type": "Thing", name: "Junker starting scenario" },
        { "@type": "Thing", name: "Ruined Machine Scrapping" },
        { "@type": "Thing", name: "Retired Junker and scavenging" },
        { "@type": "Thing", name: "Makeshift Reactor" },
        { "@type": "Thing", name: "Hidden Stash and Module Programmer" },
        { "@type": "Thing", name: "Salvage business and equipment investment" },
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

      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />

        <GuideArticlePage
          title={articleTitle}
          description="Check whether your gun meets a customer's order, calculate bonus rewards, unlock Weapon Permits, and choose the right modifications and 3D Printing recipes."
          gameTitle="Probably Stolen"
          gameHref="/probably-stolen"
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 13, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <JunkerContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
