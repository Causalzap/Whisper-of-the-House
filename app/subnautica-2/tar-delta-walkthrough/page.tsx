import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import TarDeltaWalkthroughContent from "@/data/subnautica-2/tar-delta-walkthrough.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/tar-delta-walkthrough`;

const metadataTitle =
  "Subnautica 2 Tar Trek Walkthrough: Tar Delta & Trident";
const metadataDescription =
  "Follow Tar Trek from Surface Contact to the Trident. Unlock the EMT Tool, activate the Leviathan Harp, clear the construction site and restore the reactor.";
const articleTitle =
  "Subnautica 2 Tar Trek Walkthrough: How Do You Complete the Tar Delta Story?";
const articleDescription =
  "Investigate Surface Contact, obtain deep-water equipment, find the missing reactor fuel cell, process materials and restore power to the Trident.";
const jsonLdDescription =
  "Tar Trek progression in Subnautica 2, covering the Tar Delta, Axom Shed, EMT Tool, Leviathan Harp, Seafrog, Resource Crusher, Collector Nest, reactor repair and Trident.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-surface-contact.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-axom-shed-exterior.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-NOA-investigation.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-emt-tool-fragment.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-emt-tool-recipe.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-leviathan-harp.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-harp-tuning-port.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-buried-construction-site.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-construction-site-emt-drain.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-reactor-repair-blueprint.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-collector-nest.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-molten-reactor-fuel-cell.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-resource-crusher-fragment.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-resource-crusher-construction.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-resource-crusher-processing.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-caustic-lye-cluster.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-methane-clathrate-databank.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-reactor-fuel-cell-missing.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-reactor-fuel-cell-recipe.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-reactor-fuel-cell-installation.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-trident-unlocked.webp`,
];

const toc = [
  { id: "tar-delta-progression", label: "Progression order" },
  { id: "start-tar-trek", label: "Start Tar Trek" },
  { id: "enter-tar-delta", label: "Enter the Tar Delta" },
  { id: "tar-delta-initial-investigation", label: "Axom Shed and construction site" },
  { id: "emt-tool", label: "EMT Tool" },
  { id: "leviathan-harp", label: "Leviathan Harp" },
  { id: "unlock-seafrog", label: "Seafrog Chassis" },
  { id: "open-construction-site", label: "Open the construction site" },
  { id: "collector-nest", label: "Missing reactor fuel cell" },
  { id: "resource-crusher", label: "Resource Crusher" },
  { id: "reactor-repair-materials", label: "Reactor repair materials" },
  { id: "restore-trident-reactor", label: "Repair the reactor" },
  { id: "trident-ending", label: "Restore Trident power" },
  { id: "tar-delta-stuck-progression", label: "Troubleshooting" },
  { id: "tar-delta-after-ending", label: "After Tar Trek" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/alien-power-plant", label: "Alien Power Plant" },
  { href: "/subnautica-2/tadpole-depth-module-mk2", label: "Tadpole Depth Module MK.2" },
  { href: "/subnautica-2/frog-chassis", label: "Seafrog Chassis (FROG)" },
  { href: "/subnautica-2/tadpole-submarine", label: "Tadpole Submarine" },
  { href: "/subnautica-2/collector-leviathan", label: "Collector Leviathan" },
  { href: "/subnautica-2/oxygen-air-tank-rebreather", label: "Oxygen, Air Tanks & Rebreather" },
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
        width: 1406,
        height: 944,
        alt: "Corroded Dive Elevator floating at the Surface Contact investigation in Subnautica 2",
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
        { "@type": "ListItem", position: 3, name: "Tar Delta Walkthrough", item: pageUrl },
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
      datePublished: "2026-12-02",
      dateModified: "2026-12-02",
      about: [
        { "@type": "VideoGame", name: "Subnautica 2" },
        { "@type": "Thing", name: "Tar Trek" },
        { "@type": "Thing", name: "Tar Delta" },
        { "@type": "Thing", name: "Surface Contact" },
        { "@type": "Thing", name: "EMT Tool" },
        { "@type": "Thing", name: "Leviathan Harp" },
        { "@type": "Thing", name: "Resource Crusher" },
        { "@type": "Thing", name: "Molten Reactor Fuel Cell" },
        { "@type": "Thing", name: "Trident" },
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
          <TarDeltaWalkthroughContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
