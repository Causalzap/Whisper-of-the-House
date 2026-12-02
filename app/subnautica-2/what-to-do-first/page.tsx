import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import WhatToDoFirstContent from "@/data/subnautica-2/what-to-do-first.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/what-to-do-first`;

const metadataTitle =
  "Subnautica 2 What to Do First: Beginner Walkthrough";
const metadataDescription =
  "Craft your first tools, reach the Welcome Center, unlock Digestion, find Silver and prepare a powered habitat in Subnautica 2.";
const articleTitle =
  "Subnautica 2: What Should You Do in Your First Two Hours?";
const articleDescription =
  "Start with the Lifepod, craft the Scanner and Fins, obtain the Habitat Builder and Digestion, then prepare for longer dives.";
const jsonLdDescription =
  "Opening progression in Subnautica 2, including basic tools, oxygen equipment, Welcome Center fragments, Biolab access, Anita’s signal and the first habitat.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-lifepod-fabricator.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-lifepod-cave-copper-acidic-raion.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-welcome-center-exterior.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-welcome-center-biolab-biomods.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-digestion-adaptation-plant.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-silver-cave-green-flowers.webp`,
];

const toc = [
  { id: "early-access-note", label: "Opening priorities" },
  { id: "first-30-seconds", label: "First 30 seconds" },
  { id: "first-two-hours-route", label: "2-hour route" },
  { id: "why-this-order", label: "Why this order" },
  { id: "survival-multitool", label: "Multitool" },
  { id: "scanner-battery", label: "Scanner" },
  { id: "water-food", label: "Water & food" },
  { id: "fins-air-bladder", label: "Fins & Air Bladder" },
  { id: "welcome-center", label: "Welcome Center" },
  { id: "biolab-power", label: "Biolab power" },
  { id: "anita-digestion", label: "Anita & Digestion" },
  { id: "silver-air-tank", label: "Silver & Air Tank" },
  { id: "first-death", label: "First death" },
  { id: "what-not-to-do", label: "Mistakes" },
  { id: "after-two-hours", label: "Next steps" },
  { id: "faq", label: "FAQ" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/early-resources", label: "Early Resources" },
  { href: "/subnautica-2/oxygen-air-tank-rebreather", label: "Oxygen, Air Tanks & Rebreather" },
  { href: "/subnautica-2/welcome-center-habitat-builder", label: "Welcome Center & Habitat Builder" },
  { href: "/subnautica-2/digestion-adaptation", label: "Digestion Adaptation" },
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
        alt: "Subnautica 2 Lifepod Fabricator showing the first tools to craft in the opening minutes.",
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
        { "@type": "ListItem", position: 3, name: "What to Do First", item: pageUrl },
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
        { "@type": "Thing", name: "Survival Multi-Tool" },
        { "@type": "Thing", name: "Scanner" },
        { "@type": "Thing", name: "Fins" },
        { "@type": "Thing", name: "Welcome Center" },
        { "@type": "Thing", name: "Digestion" },
        { "@type": "Thing", name: "Standard Air Tank" },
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
          name: "Can I skip the Welcome Center and build a base anyway?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not realistically for a smooth early route. The Welcome Center gives you key scans, including Habitat Builder progress, and it also introduces the Biolab and early survival upgrades. You can wander first, but you will usually come back because the crafting chain needs those unlocks.",
          },
        },
        {
          "@type": "Question",
          name: "Anita’s signal is not showing. What should I do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Check the NOA in your Lifepod, keep scanning early objects, and open your Signals tab to make sure the marker is not hidden. Anita is an early objective, but if you have not progressed enough, finish your basic tool loop first.",
          },
        },
        {
          "@type": "Question",
          name: "I found only one Habitat Builder fragment. Where is the second one?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The first fragment is near the front-right exterior of the Welcome Center. The second is lower, beneath the main Welcome Center area. Use oxygen bubbles or nearby air pockets, swim down from the center area, and scan the lower fragment before leaving.",
          },
        },
        {
          "@type": "Question",
          name: "Can I go for Silver before Fins or Air Bladder?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can, but new players should not. Fins reduce wasted oxygen, and Air Bladder gives a recovery option if the cave route takes longer than expected.",
          },
        },
        {
          "@type": "Question",
          name: "What should I do if I die and lose my items?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Respawn at the Lifepod, turn on the death marker in Signals if needed, return with empty inventory and oxygen backup, open the death container, recover the items, and leave instead of continuing deeper.",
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
          <WhatToDoFirstContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
