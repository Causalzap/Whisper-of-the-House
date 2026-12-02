import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import OxygenAirTankRebreatherContent from "@/data/subnautica-2/oxygen-air-tank-rebreather.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/oxygen-air-tank-rebreather`;

const metadataTitle =
  "Subnautica 2 Oxygen Guide: Air Tanks & Rebreather";
const metadataDescription =
  "Find Air Tank blueprints, the Rebreather and Portable Oxygen Generator, including the Ultra High Capacity Air Tank in Tar Trek.";
const articleTitle =
  "How Do You Increase Your Oxygen in Subnautica 2?";
const articleDescription =
  "Extend diving time with oxygen equipment, locate the tank and Rebreather blueprints, and prepare for deep Tar Delta exploration.";
const jsonLdDescription =
  "Oxygen equipment progression in Subnautica 2, including Air Bladder, Standard Air Tank, High Capacity Air Tank, Ultra High Capacity Air Tank, Rebreather and oxygen sources.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-high-capacity-air-tank-databox.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-high-capacity-air-tank-southwest-wreck.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-rebreather-sse-scrap-box.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-rebreather-hidden-room-southwest.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-rebreather-repair-door-window.webp`,
];

const toc = [
  { id: "oxygen-numbers", label: "Oxygen numbers" },
  { id: "oxygen-upgrade-order", label: "Upgrade order" },
  { id: "what-each-upgrade-does", label: "Upgrade roles" },
  { id: "high-capacity-air-tank", label: "High Capacity Tank" },
  { id: "high-capacity-crafting", label: "High Capacity recipe" },
  { id: "ultra-high-capacity-air-tank", label: "Ultra High Capacity Air Tank" },
  { id: "rebreather", label: "Rebreather" },
  { id: "rebreather-crafting", label: "Rebreather recipe" },
  { id: "portable-oxygen-generator", label: "Oxygen Generator" },
  { id: "oxygen-sources", label: "Natural oxygen" },
  { id: "when-to-use-rebreather", label: "Dive setups" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "route-order", label: "Route order" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/early-resources", label: "Early Resources" },
  { href: "/subnautica-2/welcome-center-habitat-builder", label: "Welcome Center & Habitat Builder" },
  { href: "/subnautica-2/biomods-guide", label: "Biomods & Bioscanner" },
  { href: "/subnautica-2/navigation-guide", label: "Navigation & Beacons" },
  { href: "/subnautica-2/tadpole-submarine", label: "Tadpole Submarine" },
  { href: "/subnautica-2/tadpole-depth-module-mk2", label: "Tadpole Depth Module MK.2" },
  { href: "/subnautica-2/frog-chassis", label: "Seafrog Chassis (FROG)" },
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
        alt: "Subnautica 2 High Capacity Air Tank data card unlock inside a colony ruin.",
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
        { "@type": "ListItem", position: 3, name: "Oxygen, Air Tanks & Rebreather", item: pageUrl },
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
      datePublished: "2026-05-18",
      dateModified: "2026-12-02",
      about: [
        { "@type": "VideoGame", name: "Subnautica 2" },
        { "@type": "Thing", name: "Oxygen" },
        { "@type": "Thing", name: "Air Bladder" },
        { "@type": "Thing", name: "Standard Air Tank" },
        { "@type": "Thing", name: "High Capacity Air Tank" },
        { "@type": "Thing", name: "Ultra High Capacity Air Tank" },
        { "@type": "Thing", name: "Rebreather" },
        { "@type": "Thing", name: "Portable Oxygen Generator" },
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
          <OxygenAirTankRebreatherContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
