import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import Subnautica2Content from "@/data/subnautica-2/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}`;

const metadataTitle =
  "Subnautica 2 Walkthrough & Guide: Complete Progression";
const metadataDescription =
  "Explore Subnautica 2 with walkthroughs for story progression, resources, base building, equipment, Biomods, vehicles, Leviathans and Tar Trek.";
const articleTitle =
  "Subnautica 2 Walkthrough & Guide: What Should You Do Next?";
const articleDescription =
  "Find your next objective, unlock essential equipment, build and upgrade vehicles, explore new biomes and progress through the Subnautica 2 story.";
const jsonLdDescription =
  "A walkthrough of Subnautica 2 progression from the Lifepod through survival equipment, habitat construction, Biomods, Tadpole upgrades, the Alien Power Plant and Tar Trek.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-lifepod-fabricator.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-surface-contact.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tadpole-depth-module-mk2-800m.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-welcome-center-exterior.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-biomods-active-passive-menu.webp`,
];

const toc = [
  { id: "start-here", label: "Progression order" },
  { id: "new-guides-added", label: "Start Tar Trek" },
  { id: "what-not-to-do-first", label: "Early mistakes to avoid" },
  { id: "first-hour-checklist", label: "First hour" },
  { id: "how-the-cluster-fits-together", label: "Beyond your first base" },
  { id: "which-guide-next", label: "Find your next objective" },
  { id: "common-beginner-mistakes", label: "Progression problems" },
  { id: "early-access-note", label: "Current story ending" },
];

const relatedLinks = [
  { href: "/subnautica-2/what-to-do-first", label: "What to Do First" },
  { href: "/subnautica-2/early-resources", label: "Early Resources" },
  { href: "/subnautica-2/oxygen-air-tank-rebreather", label: "Oxygen, Air Tanks & Rebreather" },
  { href: "/subnautica-2/digestion-adaptation", label: "Digestion Adaptation" },
  { href: "/subnautica-2/navigation-guide", label: "Navigation & Beacons" },
  { href: "/subnautica-2/welcome-center-habitat-builder", label: "Welcome Center & Habitat Builder" },
  { href: "/subnautica-2/first-base-setup", label: "First Base Setup" },
  { href: "/subnautica-2/fully-functional-fabricator", label: "Fully Functional Fabricator" },
  { href: "/subnautica-2/sonic-resonator-guide", label: "Sonic & Feedback Resonator" },
  { href: "/subnautica-2/biomods-guide", label: "Biomods & Bioscanner" },
  { href: "/subnautica-2/tadpole-submarine", label: "Tadpole Submarine" },
  { href: "/subnautica-2/collector-leviathan", label: "Collector Leviathan" },
  { href: "/subnautica-2/co-op-guide", label: "Co-op Guide" },
  { href: "/subnautica-2/alien-power-plant", label: "Alien Power Plant" },
  { href: "/subnautica-2/tadpole-depth-module-mk2", label: "Tadpole Depth Module MK.2" },
  { href: "/subnautica-2/frog-chassis", label: "Seafrog Chassis (FROG)" },
  { href: "/subnautica-2/tar-delta-walkthrough", label: "Tar Delta Walkthrough" },
];

const guideUrls = relatedLinks.map(({ href }) => `${siteUrl}${href}`);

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
        alt: "Lifepod Fabricator used to craft basic survival equipment in Subnautica 2",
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
        { "@type": "Thing", name: "Story Progression" },
        { "@type": "Thing", name: "Survival" },
        { "@type": "Thing", name: "Base Building" },
        { "@type": "Thing", name: "Biomods" },
        { "@type": "Thing", name: "Tadpole" },
        { "@type": "Thing", name: "Alien Power Plant" },
        { "@type": "Thing", name: "Tar Trek" },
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
      hasPart: guideUrls.map((url) => ({
        "@type": "WebPage",
        "@id": url,
        url,
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#guide-list`,
      name: "Subnautica 2 walkthroughs and guides",
      numberOfItems: relatedLinks.length,
      itemListElement: relatedLinks.map(({ href, label }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: label,
        url: `${siteUrl}${href}`,
      })),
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
          <Subnautica2Content />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
