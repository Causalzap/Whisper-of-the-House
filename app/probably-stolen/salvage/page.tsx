import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import SalvageContent from "@/data/probably-stolen/salvage.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/probably-stolen`;
const pageUrl = `${hubUrl}/salvage`;

const metadataTitle =
  "Probably Stolen Salvage Guide: Recycler & Deconstructor";

const metadataDescription =
  "Dismantle Ruined Machines in Probably Stolen, handle Anti-Tamper Devices and Card Swipers, and use the Recycler, Deconstructor and salvage tools.";

const articleTitle =
  "Probably Stolen Salvage Guide: Recycler & Deconstructor";

const articleDescription =
  "Recover parts from small, medium and large Ruined Machines. Work through tool restrictions and protected circuits, operate the Recycler and Deconstructor, organize recovered materials and rewrite module traits.";

const imageUrls = [
  `${siteUrl}/images/probably-stolen/salvage-deconstructor-output.webp`,
  `${siteUrl}/images/probably-stolen/salvage-small-ruined-machine.webp`,
  `${siteUrl}/images/probably-stolen/junker-retired-junker-tools.webp`,
  `${siteUrl}/images/probably-stolen/salvage-anti-tamper-device.webp`,
  `${siteUrl}/images/probably-stolen/salvage-large-machine-card-swiper.webp`,
  `${siteUrl}/images/probably-stolen/salvage-deconstructor-input.webp`,
  `${siteUrl}/images/probably-stolen/salvage-recycler-input.webp`,
  `${siteUrl}/images/probably-stolen/salvage-recycler-material-output.webp`,
  `${siteUrl}/images/probably-stolen/salvage-scrap-compactor.webp`,
  `${siteUrl}/images/probably-stolen/salvage-parts-organizer.webp`,
  `${siteUrl}/images/probably-stolen/salvage-wire-spooler.webp`,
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
        alt: "Packed salvage materials and Screw Box in the Deconstructor output",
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
  { id: "salvage-tools", label: "Tools & Ruined Machine Types" },
  { id: "small-ruined-machine", label: "Dismantle a Small Ruined Machine" },
  { id: "anti-tamper", label: "Medium Machines & Anti-Tamper" },
  { id: "keycard-locks", label: "Large Machines & Card Swipers" },
  { id: "deconstructor", label: "Use the Deconstructor" },
  { id: "recycler", label: "Use the Recycler" },
  { id: "organizing-salvage", label: "Organize Salvaged Materials" },
  { id: "module-programmer", label: "Module Programmer" },
];

const relatedLinks = [
  { href: "/probably-stolen", label: "Probably Stolen Walkthrough & Guide" },
  { href: "/probably-stolen/junker", label: "Junker: Start & Shop Progression" },
  { href: "/probably-stolen/keycards", label: "Keycards & Supply Crates" },
  { href: "/probably-stolen/furnace", label: "Furnace: Perfect Ingots & Blast Module" },
  { href: "/probably-stolen/wine-making", label: "Wine Making: Master Vintage & Aging" },
  { href: "/probably-stolen/money-making", label: "Money-Making Planner & Profit Calculator" },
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
          name: "Salvage Guide",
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
        { "@type": "Thing", name: "Ruined Machines and dismantling tools" },
        { "@type": "Thing", name: "Anti-Tamper Devices and Card Swipers" },
        { "@type": "Thing", name: "Deconstructor" },
        { "@type": "Thing", name: "Recycler" },
        { "@type": "Thing", name: "Scrap Compactor, Parts Organizer and Wire Spooler" },
        { "@type": "Thing", name: "Module Programmer" },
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
          <SalvageContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
