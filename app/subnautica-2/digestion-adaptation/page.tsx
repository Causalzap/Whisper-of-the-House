import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import DigestionAdaptationContent from "@/data/subnautica-2/digestion-adaptation.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/digestion-adaptation`;

const metadataTitle =
  "Subnautica 2 Digestion Adaptation: Angel Comb Location";
const metadataDescription =
  "Find the Angel Comb near Anita’s signal, unlock Digestion and resolve digestive incompatibility to eat local food in Subnautica 2.";
const articleTitle =
  "How Do You Unlock Digestion Adaptation in Subnautica 2?";
const articleDescription =
  "Follow Anita’s signal and the black cable to the Angel Comb, then prepare reliable food and drinking water for longer dives.";
const jsonLdDescription =
  "The Digestion adaptation in Subnautica 2, including the Angel Comb location, unlock interaction and early food and water options.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-anita-digestion-plant.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-local-fish-after-digestion.webp`,
];

const toc = [
  { id: "why-digestion-matters", label: "Why it matters" },
  { id: "when-to-get-digestion", label: "When to get it" },
  { id: "where-to-find-digestion", label: "Where to find it" },
  { id: "what-to-bring", label: "What to bring" },
  { id: "step-by-step-route", label: "Step-by-step route" },
  { id: "early-food-values", label: "Food values" },
  { id: "what-to-do-after-unlock", label: "After unlock" },
  { id: "water-and-food-loop", label: "Food & water loop" },
  { id: "common-mistakes", label: "Common mistakes" },
  { id: "next-progression", label: "Next steps" },
  { id: "faq", label: "FAQ" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/what-to-do-first", label: "What to Do First" },
  { href: "/subnautica-2/early-resources", label: "Early Resources" },
  { href: "/subnautica-2/oxygen-air-tank-rebreather", label: "Oxygen, Air Tanks & Rebreather" },
  { href: "/subnautica-2/welcome-center-habitat-builder", label: "Welcome Center & Habitat Builder" },
  { href: "/subnautica-2/first-base-setup", label: "First Base Setup" },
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
        alt: "Subnautica 2 Angel Comb Digestion Adaptation plant near Anita's signal.",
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
        { "@type": "ListItem", position: 3, name: "Digestion Adaptation", item: pageUrl },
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
        { "@type": "Thing", name: "Digestion Adaptation" },
        { "@type": "Thing", name: "Angel Comb" },
        { "@type": "Thing", name: "Anita" },
        { "@type": "Thing", name: "Food" },
        { "@type": "Thing", name: "Water" },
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
          name: "Why can’t I eat local food in Subnautica 2?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Because you need Digestion Adaptation first. Until then, local cooked food may show digestive incompatibility instead of working like normal food.",
          },
        },
        {
          "@type": "Question",
          name: "Where is the Digestion Adaptation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It is near Anita’s early signal route, roughly north-northeast from the Lifepod. Look for the massive glowing Angel Comb and interact with the central pink bulb at the base.",
          },
        },
        {
          "@type": "Question",
          name: "What does the Angel Comb look like?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It looks like a huge glowing pink-purple plant with spiky angel-wing shapes. The important interact point is the central pink bulb near the base.",
          },
        },
        {
          "@type": "Question",
          name: "Is there an easier way to find the Angel Comb?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Follow Anita’s signal if it is active, and watch for the black cable running along the seafloor toward the area.",
          },
        },
        {
          "@type": "Question",
          name: "Is the Digestion plant the same as Anita’s black box?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Anita’s black box / data point is nearby progression content, but the food fix comes from interacting with the Angel Comb bulb. Do both before leaving.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need the Scanner for Digestion?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The plant interaction is the key unlock, but I still bring the Scanner because the area has useful nearby story and progression objects.",
          },
        },
        {
          "@type": "Question",
          name: "Should Digestion be my first objective?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not literally first. Craft basic tools first, then get Digestion early before longer resource runs.",
          },
        },
        {
          "@type": "Question",
          name: "What should I eat before Digestion?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Use Lifepod supplies, found food, and Nutrient Blocks. If you have the Processor route later, Biofuel Block plus Salt can also become an emergency Nutrient Block option.",
          },
        },
        {
          "@type": "Question",
          name: "Are Water Slugs food or water?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Treat Water Slugs as water materials. Turning them into bottled water is usually the better habit.",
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
          <DigestionAdaptationContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
