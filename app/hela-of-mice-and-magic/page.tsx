import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import HelaContent from "@/data/hela-of-mice-and-magic/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/hela-of-mice-and-magic";
const pageUrl = `${siteUrl}${gameHref}`;
const imageBase = `${siteUrl}/images/hela-of-mice-and-magic`;

const metadataTitle =
  "Hela: of Mice & Magic Walkthrough & Guide";

const metadataDescription =
  "Follow Hela's story, complete Dark Voice, Summer Memories and Almost Lovers, gather 3 Harmony and 23 Rituals, and reach the Hidden Instrument.";

const articleTitle =
  "Hela: of Mice & Magic Walkthrough: What Should You Do Next?";

const articleDescription =
  "Progress from A New Familiar to the villagers' requests, prepare their Remedies, collect Harmony and Ritual Magic, and reach the final Instrument puzzles.";

const jsonLdDescription =
  "Follow the main story of Hela: of Mice & Magic, including A New Familiar, Arctic Tonic, Learn to Glide, A New Song, Dark Voice, Summer Memories, Almost Lovers, the Instrument door requirements and the final elemental mechanisms.";

const imageUrls = [
  `${imageBase}/hela-door-ritual-condition.webp`,
  `${imageBase}/hela-a-new-song-harmony-objective.webp`,
  `${imageBase}/hela-dark-voice-strong-token.webp`,
  `${imageBase}/hela-dark-voice-mixer.webp`,
  `${imageBase}/hela-summer-memories-well-built-memory.webp`,
  `${imageBase}/hela-summer-memories-three-objectives.webp`,
  `${imageBase}/hela-almost-lovers-quest-objectives.webp`,
  `${imageBase}/hela-ritual-counter-at-target.webp`,
  `${imageBase}/hela-hidden-instrument-final-pads.webp`,
];

const toc = [
  { id: "story-progression", label: "Story progression" },
  { id: "a-new-familiar", label: "A New Familiar" },
  { id: "witch-home-and-arctic-tonic", label: "Witch's house and Arctic Tonic" },
  { id: "exploration-basics", label: "Exploration basics" },
  { id: "learn-to-glide", label: "Learn to Glide" },
  { id: "a-new-song", label: "A New Song" },
  { id: "dark-voice", label: "Dark Voice" },
  { id: "summer-memories", label: "Summer Memories" },
  { id: "almost-lovers", label: "Almost Lovers" },
  { id: "open-the-instrument-door", label: "Open the Instrument door" },
  { id: "hidden-instrument", label: "The Hidden Instrument" },
  { id: "ending-and-achievements", label: "Ending and achievements" },
];

const relatedLinks = [
  {
    href: `${gameHref}/brewing-recipes`,
    label: "Brewing Recipes & Remedies",
  },
  {
    href: `${gameHref}/abilities`,
    label: "Abilities & Stamina Upgrades",
  },
  {
    href: `${gameHref}/rituals`,
    label: "Rituals & Puzzle Solutions",
  },
  {
    href: `${gameHref}/animal-friends`,
    label: "Animal Friends Unlock Guide",
  },
  {
    href: `${gameHref}/achievements`,
    label: "Achievements Guide & Tracker",
  },
];

export const metadata: Metadata = {
  title: metadataTitle,
  description: metadataDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "article",
    url: pageUrl,
    title: metadataTitle,
    description: metadataDescription,
    siteName: "Whisper of the House",
    images: [
      {
        url: imageUrls[0],
        width: 2048,
        height: 1174,
        alt: "The Witch confirming that enough Rituals have been completed to open the Instrument door",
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
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Hela: of Mice & Magic",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      headline: articleTitle,
      description: jsonLdDescription,
      url: pageUrl,
      image: imageUrls,
      inLanguage: "en",
      datePublished: "2026-12-02",
      dateModified: "2026-12-02",
      articleSection: "Hela: of Mice & Magic Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Hela: of Mice & Magic",
          url: pageUrl,
        },
        { "@type": "Thing", name: "A New Familiar" },
        { "@type": "Thing", name: "A New Song" },
        { "@type": "Thing", name: "Dark Voice" },
        { "@type": "Thing", name: "Summer Memories" },
        { "@type": "Thing", name: "Almost Lovers" },
        { "@type": "Thing", name: "The Hidden Instrument" },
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
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <GuideArticlePage
          title={articleTitle}
          description={articleDescription}
          gameTitle="Hela: of Mice & Magic"
          gameHref={gameHref}
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 2, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <HelaContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}