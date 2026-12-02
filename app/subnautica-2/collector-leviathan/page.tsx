import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import CollectorLeviathanContent from "@/data/subnautica-2/collector-leviathan.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/collector-leviathan`;

const metadataTitle =
  "Subnautica 2 Collector Leviathan: Locations, Escape & Scan";
const metadataDescription =
  "Find Collector Leviathan territory, escape attacks using terrain and Biomods, protect your Tadpole, and use the Leviathan Harp or Bioscanner in Tar Delta.";
const articleTitle =
  "How Do You Survive and Scan the Collector Leviathan in Subnautica 2?";
const articleDescription =
  "Recognize Collector territory, use terrain and Camouflage to evade pursuit, protect the Tadpole and unlock Backscatter Echo with the Bioscanner.";
const jsonLdDescription =
  "Collector Leviathan encounters in Subnautica 2, including Tar Delta patrols, terrain cover, distraction tools, vehicle attacks, the Leviathan Harp and Bioscanner research.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-collector-leviathan-close-encounter.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-collector-leviathan-terrain-cover.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-distraction-flare-throw.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-collector-nest.webp`,
];

const toc = [
  { id: "should-you-enter-collector-territory", label: "Should you enter?" },
  { id: "collector-location", label: "Spawn locations" },
  { id: "what-to-bring", label: "What to bring" },
  { id: "first-sighting-decision", label: "First sighting" },
  { id: "lock-on-escape-plan", label: "Escape and terrain cover" },
  { id: "common-mistakes", label: "Common mistakes" },
  { id: "distraction-flare-strategy", label: "Distraction Flares" },
  { id: "leviathan-harp", label: "Leviathan Harp" },
  { id: "scan-collector-safely", label: "Bioscanner research" },
  { id: "tadpole-safety", label: "Tadpole attacks" },
  { id: "base-safety", label: "Base safety" },
  { id: "pearl-warning-signs", label: "Pearls and Collector nests" },
  { id: "can-you-kill-collector", label: "Can you kill it?" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/biomods-guide", label: "Biomods & Bioscanner" },
  { href: "/subnautica-2/oxygen-air-tank-rebreather", label: "Oxygen, Air Tanks & Rebreather" },
  { href: "/subnautica-2/navigation-guide", label: "Navigation & Beacons" },
  { href: "/subnautica-2/tadpole-submarine", label: "Tadpole Submarine" },
  { href: "/subnautica-2/frog-chassis", label: "Seafrog Chassis (FROG)" },
  { href: "/subnautica-2/tar-delta-walkthrough", label: "Tar Delta Walkthrough" },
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
        width: 863,
        height: 691,
        alt: "Close encounter with the Collector Leviathan showing its mouth and tentacles",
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
        { "@type": "ListItem", position: 3, name: "Collector Leviathan", item: pageUrl },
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
        { "@type": "Thing", name: "Collector Leviathan" },
        { "@type": "Thing", name: "Camouflage" },
        { "@type": "Thing", name: "Static Apnea" },
        { "@type": "Thing", name: "Distraction Flare" },
        { "@type": "Thing", name: "Backscatter Echo" },
        { "@type": "Thing", name: "Leviathan Harp" },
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
          <CollectorLeviathanContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
