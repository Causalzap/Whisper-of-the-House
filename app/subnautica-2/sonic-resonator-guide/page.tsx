import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import SonicResonatorContent from "@/data/subnautica-2/sonic-resonator-guide.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/sonic-resonator-guide`;

const metadataTitle =
  "Subnautica 2 Sonic Resonator & Feedback Resonator Guide";
const metadataDescription =
  "Locate Sonic Resonator fragments, craft the tool, break large deposits and unlock Feedback Resonator for Angel Comb progression in Subnautica 2.";
const articleTitle =
  "How Do You Get and Upgrade the Sonic Resonator in Subnautica 2?";
const articleDescription =
  "Find the fragments and crafting materials, clear blocked passages, process Celestine and prepare the Feedback Resonator.";
const jsonLdDescription =
  "Sonic Resonator fragment locations, crafting requirements, mineral extraction, Bloom Biofilm and Feedback Resonator progression in Subnautica 2.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-sonic-resonator-crafting-recipe.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-sonic-resonator-fragment-nnw-cave.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-sonic-resonator-fragment-spider-dome.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-sonic-resonator-large-deposit.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-feedback-resonator-green-pool-fragment.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-feedback-resonator-crystal-cave-fragment.webp`,
];

const toc = [
  { id: "why-sonic-resonator-matters", label: "Why it matters" },
  { id: "best-fragment-route", label: "Best fragment route" },
  { id: "old-habitat-fragments", label: "Old Habitat" },
  { id: "alternate-fragment-locations", label: "Alternate fragments" },
  { id: "crafting-recipe", label: "Crafting recipe" },
  { id: "how-to-use-sonic-resonator", label: "How to use it" },
  { id: "what-can-sonic-resonator-mine", label: "What to mine first" },
  { id: "bloom-biofilm-and-adaptations", label: "Bloom & adaptations" },
  { id: "feedback-resonator", label: "Feedback Resonator" },
  { id: "feedback-fragment-locations", label: "Feedback fragments" },
  { id: "feedback-resonator-recipe", label: "Feedback recipe" },
  { id: "recommended-progression-order", label: "Progression order" },
  { id: "common-mistakes", label: "Mistakes" },
  { id: "faq", label: "FAQ" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/early-resources", label: "Early Resources" },
  { href: "/subnautica-2/fully-functional-fabricator", label: "Fully Functional Fabricator" },
  { href: "/subnautica-2/tadpole-submarine", label: "Tadpole Submarine" },
  { href: "/subnautica-2/alien-power-plant", label: "Alien Power Plant" },
  { href: "/subnautica-2/tadpole-depth-module-mk2", label: "Tadpole Depth Module MK.2" },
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
        alt: "Subnautica 2 Sonic Resonator crafting recipe showing Basic Battery, Titanium Ingots, Lead, and Wiring Kit.",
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
        { "@type": "ListItem", position: 3, name: "Sonic & Feedback Resonator", item: pageUrl },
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
        { "@type": "Thing", name: "Sonic Resonator" },
        { "@type": "Thing", name: "Feedback Resonator" },
        { "@type": "Thing", name: "Bloom Biofilm" },
        { "@type": "Thing", name: "Celestine" },
        { "@type": "Thing", name: "Strontium" },
        { "@type": "Thing", name: "Angel Comb" },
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
          name: "How many Sonic Resonator fragments do I need?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You need two Sonic Resonator fragments. The fastest route is Old Habitat, where you can scan both fragments in one trip.",
          },
        },
        {
          "@type": "Question",
          name: "Where is the best Sonic Resonator fragment location?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Old Habitat is the best location because it has two fragments inside and sits roughly 370-420m north / north-northwest of the Lifepod. The north-northwest cave and southwest Spider Dome fragments are good backups.",
          },
        },
        {
          "@type": "Question",
          name: "What is the Sonic Resonator recipe?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "In the current Early Access build, the Sonic Resonator recipe is 1 Basic Battery, 2 Titanium Ingots, 2 Lead, and 1 Wiring Kit.",
          },
        },
        {
          "@type": "Question",
          name: "Why can I not craft the Sonic Resonator after scanning it?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Check two things: you need the required materials, and you need to craft it at a base Fabricator, not the basic Lifepod Fabricator. You may also need your Processor chain online for Titanium Ingots.",
          },
        },
        {
          "@type": "Question",
          name: "What does the Sonic Resonator actually do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It breaks large ore deposits, clears Bloom Biofilm / certain infected blockers, and becomes the base item for the Feedback Resonator upgrade.",
          },
        },
        {
          "@type": "Question",
          name: "Where do I get Strontium for the Feedback Resonator?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Farm Celestine in the Alien Ruins biome, then process Celestine into Strontium with your Processor.",
          },
        },
        {
          "@type": "Question",
          name: "Is the Sonic Resonator a weapon?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not really. It can sometimes disrupt smaller threats, but its real job is mining and clearing breakable progression blockers. Use movement, flares, and your vehicle as your main survival tools.",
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
          <SonicResonatorContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
