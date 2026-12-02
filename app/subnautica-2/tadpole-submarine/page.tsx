import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import TadpoleContent from "@/data/subnautica-2/tadpole-submarine.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/tadpole-submarine`;

const metadataTitle =
  "Subnautica 2 Tadpole Guide: Fragments, Upgrades & Chassis";
const metadataDescription =
  "Find Tadpole fragments, build the Moonpool and Vehicle Fabricator, manage power and repairs, unlock depth modules and choose a chassis.";
const articleTitle =
  "How Do You Unlock, Build and Upgrade the Tadpole in Subnautica 2?";
const articleDescription =
  "Find the vehicle fragments and construction materials, recharge and repair the Tadpole, then install depth modules and switch chassis for different expeditions.";
const jsonLdDescription =
  "Tadpole construction and operation in Subnautica 2, including fragment locations, Vehicle Fabricator, docking, Power Cells, upgrade modules, Scout Ray, Haul and Seafrog chassis.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-tadpole-fragment-ruby-wreck.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tadpole-fragment-cicada-outpost.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tadpole-deck-blocked-depth.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tadpole-depth-module-mk2-800m.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-frog-chassis-heavy-resource.webp`,
];

const toc = [
  { id: "tadpole-route-loop", label: "Tadpole uses" },
  { id: "fragment-locations", label: "Fragments" },
  { id: "fragment-1-ruby", label: "Fragment #1" },
  { id: "fragment-2-cicada", label: "Fragment #2" },
  { id: "fragment-3-bunker", label: "Fragment #3" },
  { id: "materials", label: "Materials" },
  { id: "moonpool", label: "Moonpool and Vehicle Fabricator" },
  { id: "portable-lockers", label: "Portable Lockers" },
  { id: "power-cell", label: "Power Cell" },
  { id: "repair-tool", label: "Repair Tool" },
  { id: "crush-depth", label: "Depth limits" },
  { id: "upgrades", label: "Modules and chassis" },
  { id: "how-to-use", label: "How to use it" },
  { id: "tadpole-pens", label: "Next vehicle objectives" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/fully-functional-fabricator", label: "Fully Functional Fabricator" },
  { href: "/subnautica-2/first-base-setup", label: "First Base Setup" },
  { href: "/subnautica-2/oxygen-air-tank-rebreather", label: "Oxygen, Air Tanks & Rebreather" },
  { href: "/subnautica-2/collector-leviathan", label: "Collector Leviathan" },
  { href: "/subnautica-2/tadpole-depth-module-mk2", label: "Tadpole Depth Module MK.2" },
  { href: "/subnautica-2/frog-chassis", label: "Seafrog Chassis (FROG)" },
  { href: "/subnautica-2/alien-power-plant", label: "Alien Power Plant" },
];

export const metadata: Metadata = {
  title: metadataTitle,
  description: metadataDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: metadataTitle,
    description: metadataDescription,
    url: pageUrl,
    siteName: "Whisper of the House",
    type: "article",
    images: [
      {
        url: imageUrls[0],
        width: 1600,
        height: 900,
        alt: "Tadpole Fragment among the wreckage near the Blackbox Ruby investigation",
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
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Subnautica 2 Guide",
          item: `${siteUrl}${gameHref}`,
        },
        { "@type": "ListItem", position: 3, name: "Tadpole Submarine", item: pageUrl },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      headline: articleTitle,
      description: jsonLdDescription,
      image: imageUrls,
      inLanguage: "en",
      datePublished: "2026-05-14",
      dateModified: "2026-12-02",
      about: [
        { "@type": "VideoGame", name: "Subnautica 2" },
        { "@type": "Thing", name: "Tadpole" },
        { "@type": "Thing", name: "Moonpool" },
        { "@type": "Thing", name: "Vehicle Fabricator" },
        { "@type": "Thing", name: "Tadpole Dock" },
        { "@type": "Thing", name: "Power Cell" },
        { "@type": "Thing", name: "Depth Module" },
        { "@type": "Thing", name: "Scout Ray" },
        { "@type": "Thing", name: "Haul" },
        { "@type": "Thing", name: "Seafrog" },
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
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <GuideArticlePage
          title={articleTitle}
          description={articleDescription}
          gameTitle="Subnautica 2"
          gameHref={gameHref}
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 2, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <TadpoleContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
