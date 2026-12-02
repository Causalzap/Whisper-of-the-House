import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import FirstBaseSetupContent from "@/data/subnautica-2/first-base-setup.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/first-base-setup`;

const metadataTitle =
  "Subnautica 2 First Base Setup: Best Locations, Storage & Power";
const metadataDescription =
  "Choose a first base location in Subnautica 2, arrange storage and crafting, connect Solar or Hydroelectric power and leave room for a Moonpool.";
const articleTitle =
  "Where Should You Build Your First Base in Subnautica 2?";
const articleDescription =
  "Choose a practical habitat location, establish power and storage, plan vehicle clearance and build outposts for longer expeditions.";
const jsonLdDescription =
  "Subnautica 2 habitat construction, location selection, room layout, Wall and Floor Lockers, Solar and Hydroelectric power, relocation and Moonpool clearance.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-welcome-center-exterior.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-first-base-room-layout.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-base-power-hydroelectric-transmitter.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tadpole-deck-depth-check.webp`,
];

const toc = [
  { id: "when-to-build-first-base", label: "When to build" },
  { id: "best-first-base-location", label: "Best location" },
  { id: "where-not-to-build", label: "Where not to build" },
  { id: "first-build-order", label: "Build order" },
  { id: "starter-layout", label: "Starter layout" },
  { id: "storage-setup", label: "Storage setup" },
  { id: "fabricator-layout", label: "Crafting layout" },
  { id: "power-setup", label: "Power setup" },
  { id: "habitat-beacon", label: "Habitat Beacon" },
  { id: "dismantle-move-base", label: "Move your base" },
  { id: "moonpool-planning", label: "Moonpool clearance" },
  { id: "co-op-base", label: "Multiplayer base" },
  { id: "forward-outpost-guide", label: "Forward outposts" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/welcome-center-habitat-builder", label: "Welcome Center & Habitat Builder" },
  { href: "/subnautica-2/early-resources", label: "Early Resources" },
  { href: "/subnautica-2/fully-functional-fabricator", label: "Fully Functional Fabricator" },
  { href: "/subnautica-2/navigation-guide", label: "Navigation & Beacons" },
  { href: "/subnautica-2/tadpole-submarine", label: "Tadpole Submarine" },
  { href: "/subnautica-2/collector-leviathan", label: "Collector Leviathan" },
  { href: "/subnautica-2/co-op-guide", label: "Co-op Guide" },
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
        alt: "Welcome Center exterior near an early habitat construction route in Subnautica 2",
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
        { "@type": "ListItem", position: 3, name: "First Base Setup", item: pageUrl },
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
      datePublished: "2026-05-15",
      dateModified: "2026-12-02",
      about: [
        { "@type": "VideoGame", name: "Subnautica 2" },
        { "@type": "Thing", name: "Base Building" },
        { "@type": "Thing", name: "Habitat Beacon" },
        { "@type": "Thing", name: "Solar Panel" },
        { "@type": "Thing", name: "Hydroelectric Power" },
        { "@type": "Thing", name: "Moonpool" },
        { "@type": "Thing", name: "Storage" },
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
          <FirstBaseSetupContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
