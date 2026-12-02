import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import EarlyResourcesContent from "@/data/subnautica-2/early-resources.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/early-resources`;

const metadataTitle =
  "Subnautica 2 Early Resources: Silver, Quartz & Copper";
const metadataDescription =
  "Find early Titanium, Copper, Quartz, Silver, Fibrous Pulp, Lucifer Rotsack, Salt and other crafting materials around the Subnautica 2 Lifepod.";
const articleTitle =
  "Where Can You Find Early Resources in Subnautica 2?";
const articleDescription =
  "Locate the materials for your first tools and oxygen upgrades, identify nearby deposits and gather the quantities needed for crafting.";
const jsonLdDescription =
  "Early material locations and gathering routes around the Lifepod, including mineral deposits, harvestable plants, Silver caves and crafting priorities.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-early-resource-route-map.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-lifepod-cave-copper-acidic-raion.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-quartz-coral-dome.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-huge-coral-lucifer-rotsack.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-silver-cave-green-flowers.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-digestion-adaptation-plant.webp`,
];

const toc = [
  { id: "pre-dive-checklist", label: "Checklist" },
  { id: "route-overview", label: "Route" },
  { id: "how-much-to-grab", label: "Amounts" },
  { id: "titanium-copper-battery", label: "Battery materials" },
  { id: "quartz-coral-domes", label: "Quartz" },
  { id: "fibrous-pulp-lucifer-rotsack", label: "Rubber & Fiber" },
  { id: "silver-standard-air-tank", label: "Silver" },
  { id: "digestion-salt-food", label: "Digestion" },
  { id: "salt-sulfur-gold", label: "Salt, Sulfur and Gold" },
  { id: "if-you-get-lost", label: "Troubleshooting" },
  { id: "co-op-resources", label: "Co-op gathering" },
  { id: "what-to-craft-next", label: "Craft next" },
  { id: "faq", label: "FAQ" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/what-to-do-first", label: "What to Do First" },
  { href: "/subnautica-2/oxygen-air-tank-rebreather", label: "Oxygen, Air Tanks & Rebreather" },
  { href: "/subnautica-2/digestion-adaptation", label: "Digestion Adaptation" },
  { href: "/subnautica-2/navigation-guide", label: "Navigation & Beacons" },
  { href: "/subnautica-2/fully-functional-fabricator", label: "Fully Functional Fabricator" },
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
        alt: "Subnautica 2 early resource route map from Lifepod to cave, coral dome, huge coral, Silver cave, and early habitat route.",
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
        { "@type": "ListItem", position: 3, name: "Early Resources", item: pageUrl },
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
        { "@type": "Thing", name: "Titanium" },
        { "@type": "Thing", name: "Copper" },
        { "@type": "Thing", name: "Quartz" },
        { "@type": "Thing", name: "Silver" },
        { "@type": "Thing", name: "Fibrous Pulp" },
        { "@type": "Thing", name: "Lucifer Rotsack" },
        { "@type": "Thing", name: "Salt" },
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
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Can I skip Fins and rush the Air Bladder?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can, but most players should craft Fins early because they improve every resource trip. Air Bladder is the better emergency oxygen tool; Fins are the better route-speed upgrade.",
          },
        },
        {
          "@type": "Question",
          name: "When should I stop farming Copper?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Stop focusing on Copper once you can craft two Batteries. After that, Quartz for Scanner progression and Silver for Standard Air Tank usually matter more.",
          },
        },
        {
          "@type": "Question",
          name: "Should I farm Silver before making Fins?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Only if you already know the cave and oxygen reset. For a first playthrough, Fins or Air Bladder make the Silver trip safer and less stressful.",
          },
        },
        {
          "@type": "Question",
          name: "Should a co-op group split resources or stay together?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Split by route once everyone knows the Lifepod return path. One player can do Copper, one Quartz, one Lifepod basics, and one Silver scouting. Pool everything in shared storage.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need Salt before Digestion?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not urgently. Salt becomes more useful after your food loop opens up. Before that, prioritize tools, oxygen, and the resources tied to pinned recipes.",
          },
        },
      ],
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
          <EarlyResourcesContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
