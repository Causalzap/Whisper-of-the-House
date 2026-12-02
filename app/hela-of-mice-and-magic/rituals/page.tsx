import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import HelaRitualsContent from "@/data/hela-of-mice-and-magic/rituals.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/hela-of-mice-and-magic";
const pageUrl = `${siteUrl}${gameHref}/rituals`;
const imageBase = `${siteUrl}/images/hela-of-mice-and-magic`;

const metadataTitle =
  "Hela: of Mice & Magic Rituals & Puzzle Solutions";

const metadataDescription =
  "Solve Hela Rituals and Floating Bridge, find the Almost Lovers safe code, locate Sea Cave Rumble, and explore the Hidden Instrument puzzles.";

const articleTitle =
  "Hela: of Mice & Magic Rituals: How Do You Solve the Puzzles?";

const articleDescription =
  "Build toward 23 Rituals, solve Shade puzzles, open the Almost Lovers safe, and find the Hidden Instrument's elemental mechanisms.";

const jsonLdDescription =
  "Learn Ritual Magic requirements, Floating Bridge, Bouncy Backpack, Double Jumper, Buzzer Beater, Tea Party, Sea Cave Rumble, Almost Lovers safe code and sculpture settings, and the Hidden Instrument's elemental mechanisms.";

const imageUrls = [
  `${imageBase}/hela-almost-lovers-sculpture-date.webp`,
  `${imageBase}/hela-ritual-counter-at-target.webp`,
  `${imageBase}/hela-double-jumper-locked.webp`,
  `${imageBase}/hela-buzzer-beater-recollector.webp`,
  `${imageBase}/hela-tea-party-complete.webp`,
  `${imageBase}/hela-sea-cave-magical-machine.webp`,
  `${imageBase}/hela-sea-cave-rumble.webp`,
  `${imageBase}/hela-almost-lovers-safe-code.webp`,
  `${imageBase}/hela-almost-lovers-safe-clue.webp`,
  `${imageBase}/hela-almost-lovers-safe-open.webp`,
  `${imageBase}/hela-hidden-instrument-water-wheel.webp`,
  `${imageBase}/hela-hidden-instrument-earth-discs-aligned.webp`,
  `${imageBase}/hela-hidden-instrument-final-pads.webp`,
];

const toc = [
  { id: "ritual-magic", label: "23 Rituals objective" },
  { id: "ritual-objectives", label: "Ritual objectives" },
  { id: "floating-bridge", label: "Floating Bridge" },
  { id: "timed-rituals", label: "Timed Rituals" },
  { id: "bouncy-backpack", label: "Bouncy Backpack" },
  { id: "double-jumper", label: "Double Jumper" },
  { id: "broken-rituals", label: "Broken Rituals" },
  { id: "buzzer-beater", label: "Buzzer Beater" },
  { id: "tea-party", label: "Tea Party" },
  { id: "sea-cave-magical-machine", label: "Sea Cave Magical Machine" },
  { id: "almost-lovers-safe", label: "Almost Lovers safe code" },
  { id: "almost-lovers-sculptures", label: "Almost Lovers sculptures" },
  { id: "hidden-instrument", label: "The Hidden Instrument" },
];

const relatedLinks = [
  {
    href: gameHref,
    label: "Hela Walkthrough & Guide",
  },
  {
    href: `${gameHref}/abilities`,
    label: "Abilities & Stamina Upgrades",
  },
  {
    href: `${gameHref}/brewing-recipes`,
    label: "Brewing Recipes & Remedies",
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
        width: 1708,
        height: 836,
        alt: "Almost Lovers sculpture puzzle showing the June 22 at 9 o'clock objective and illuminated heart sculpture",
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
          item: `${siteUrl}${gameHref}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Rituals & Puzzle Solutions",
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
          url: `${siteUrl}${gameHref}`,
        },
        { "@type": "Thing", name: "Ritual Magic" },
        { "@type": "Thing", name: "Shades" },
        { "@type": "Thing", name: "Floating Bridge" },
        { "@type": "Thing", name: "Sea Cave Magical Machine" },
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
          <HelaRitualsContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}