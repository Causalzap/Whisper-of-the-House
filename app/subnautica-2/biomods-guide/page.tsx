import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import BiomodsGuideContent from "@/data/subnautica-2/biomods-guide.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/biomods-guide`;

const metadataTitle =
  "Subnautica 2 Biomods Guide: Best Biomods & Bioscanner";
const metadataDescription =
  "Find the Bioscanner, unlock active and passive Biomods, expand passive slots and choose abilities for oxygen, exploration and predator encounters.";
const articleTitle =
  "How Do You Unlock and Equip the Best Biomods in Subnautica 2?";
const articleDescription =
  "Find the Bioscanner, meet creature scan requirements and combine active and passive abilities for the route you need to explore.";
const jsonLdDescription =
  "Biolab equipment, Bioscanner progression, passive slot requirements, Backscatter Echo, Oxide Sense, Bubble Trail, Hard Skull, Porpoising and practical Biomod combinations in Subnautica 2.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-biomods-active-passive-menu.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-bioscanner-fragment-scan.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-biomods-passive-slots-expanded.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-biomods-first-biolab.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-bioscanner-wreck-entrance-73.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-bioscanner-repair-door.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-biomods-pathfinder-trail.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-biomods-backscatter-echo.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-biomods-sea-skimmer-ground-speed.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-biomods-bubble-trail-unlock.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-biomods-hard-skull.webp`,
];

const toc = [
  { id: "how-biomods-work", label: "How Biomods work" },
  { id: "starter-biomods", label: "Starter Biomods" },
  { id: "how-to-get-bioscanner", label: "Get the Bioscanner" },
  { id: "bioscanner-route", label: "Bioscanner route" },
  { id: "craft-bioscanner", label: "Craft the Bioscanner" },
  { id: "all-active-biomods", label: "Active Biomods" },
  { id: "active-biomod-notes", label: "Active abilities" },
  { id: "all-passive-biomods", label: "Passive Biomods" },
  { id: "passive-biomod-notes", label: "Passive abilities" },
  { id: "best-biomods-by-situation", label: "Best combos" },
  { id: "unlock-order", label: "Unlock order" },
  { id: "common-problems", label: "Troubleshooting" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/welcome-center-habitat-builder", label: "Welcome Center & Habitat Builder" },
  { href: "/subnautica-2/oxygen-air-tank-rebreather", label: "Oxygen, Air Tanks & Rebreather" },
  { href: "/subnautica-2/navigation-guide", label: "Navigation & Beacons" },
  { href: "/subnautica-2/collector-leviathan", label: "Collector Leviathan" },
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
        width: 1180,
        height: 646,
        alt: "Bio Lab interface showing Electric Discharge as the active Biomod and Camouflage as an equipped passive Biomod",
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
        { "@type": "ListItem", position: 3, name: "Biomods & Bioscanner", item: pageUrl },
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
        { "@type": "Thing", name: "Biomods" },
        { "@type": "Thing", name: "Bioscanner" },
        { "@type": "Thing", name: "Biolab" },
        { "@type": "Thing", name: "Backscatter Echo" },
        { "@type": "Thing", name: "Oxide Sense" },
        { "@type": "Thing", name: "Camouflage" },
        { "@type": "Thing", name: "Bubble Trail" },
        { "@type": "Thing", name: "Hard Skull" },
        { "@type": "Thing", name: "Porpoising" },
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
          <BiomodsGuideContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
