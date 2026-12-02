import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import NavigationGuideContent from "@/data/subnautica-2/navigation-guide.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/navigation-guide`;

const metadataTitle =
  "Subnautica 2 Navigation Guide: Signals, Beacons & Pathfinder";
const metadataDescription =
  "Navigate Subnautica 2 using the Lifepod, Signals, Beacons, Pathfinder, oxygen stops and environmental landmarks. Recover dropped items and find your way home.";
const articleTitle =
  "How Do You Navigate and Find Your Way Back in Subnautica 2?";
const articleDescription =
  "Use landmarks, Signals and Beacons to plan return routes, navigate caves and recover items after a failed dive.";
const jsonLdDescription =
  "Subnautica 2 navigation with Lifepod landmarks, Signals, Beacons, Pathfinder, cave exits, outposts and death recovery.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-navigation-lifepod-zero-point.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-signals-tab-marker-toggle.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-cave-oxygen-bubbles-route.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-pathfinder-biomod-trail.webp`,
];

const toc = [
  { id: "navigation-progression", label: "Progression" },
  { id: "use-lifepod-zero-point", label: "Lifepod zero point" },
  { id: "signals-tab", label: "Signals" },
  { id: "read-environment", label: "Read the world" },
  { id: "beacon-unlock", label: "Beacons" },
  { id: "beacon-names", label: "Beacon names" },
  { id: "shallow-water", label: "Shallow water" },
  { id: "cave-navigation", label: "Caves" },
  { id: "deep-water", label: "Deep water" },
  { id: "mini-outpost", label: "Mini outposts" },
  { id: "pathfinder", label: "Pathfinder" },
  { id: "lost-decision-tree", label: "Lost?" },
  { id: "coop-navigation", label: "Co-op" },
  { id: "death-recovery", label: "Death recovery" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/what-to-do-first", label: "What to Do First" },
  { href: "/subnautica-2/early-resources", label: "Early Resources" },
  { href: "/subnautica-2/oxygen-air-tank-rebreather", label: "Oxygen, Air Tanks & Rebreather" },
  { href: "/subnautica-2/biomods-guide", label: "Biomods & Bioscanner" },
  { href: "/subnautica-2/first-base-setup", label: "First Base Setup" },
  { href: "/subnautica-2/collector-leviathan", label: "Collector Leviathan" },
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
        alt: "Subnautica 2 navigation guide showing the Lifepod as the first zero point for early routes.",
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
        { "@type": "ListItem", position: 3, name: "Navigation & Beacons", item: pageUrl },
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
        { "@type": "Thing", name: "Navigation" },
        { "@type": "Thing", name: "Signals" },
        { "@type": "Thing", name: "Beacon" },
        { "@type": "Thing", name: "Pathfinder" },
        { "@type": "Thing", name: "Death Recovery" },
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
          <NavigationGuideContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
