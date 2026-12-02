import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import HelaAnimalFriendsContent from "@/data/hela-of-mice-and-magic/animal-friends.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/hela-of-mice-and-magic";
const pageUrl = `${siteUrl}${gameHref}/animal-friends`;
const imageBase = `${siteUrl}/images/hela-of-mice-and-magic`;

const metadataTitle =
  "Hela: of Mice & Magic Animal Friends Unlock Guide";

const metadataDescription =
  "Befriend the Magpie, Hare and Pike in Hela, complete their friendship requests, obtain Summon Tokens and travel with animal companions.";

const articleTitle =
  "Hela: of Mice & Magic Animal Friends: How Do You Unlock the Magpie, Hare and Pike?";

const articleDescription =
  "Recover the Magpie Altar's eye, offer a dandelion to the Hare, befriend the Pike and unlock animal companions for exploration.";

const jsonLdDescription =
  "Learn the Magpie, Hare and Pike friendship requests, Shiny Stone, dandelion and Pike Food offerings, initial animal challenges, Summon Tokens and subsequent racing requests.";

const imageUrls = [
  `${imageBase}/hela-hare-timed-rings.webp`,
  `${imageBase}/hela-hare-altar-dandelion.webp`,
  `${imageBase}/hela-hare-summon-token.webp`,
  `${imageBase}/hela-ritual-counter-at-target.webp`,
];

const toc = [
  { id: "animal-friends", label: "Animal friends" },
  { id: "befriend-the-magpie", label: "Befriend the Magpie" },
  { id: "befriend-the-hare", label: "Befriend the Hare" },
  { id: "befriend-the-pike", label: "Befriend the Pike" },
  { id: "summon-animal-friends", label: "Summon animal friends" },
  { id: "animal-races", label: "Animal races" },
];

const relatedLinks = [
  {
    href: `${gameHref}/abilities`,
    label: "Abilities & Stamina Upgrades",
  },
  {
    href: `${gameHref}/brewing-recipes`,
    label: "Brewing Recipes & Remedies",
  },
  {
    href: `${gameHref}/achievements`,
    label: "Achievements Guide & Tracker",
  },
  {
    href: gameHref,
    label: "Hela Walkthrough & Guide",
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
        height: 1209,
        alt: "Mouse riding the Hare toward a glowing ring during its timed friendship challenge",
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
          name: "Animal Friends Unlock Guide",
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
        { "@type": "Thing", name: "Befriend the Magpie" },
        { "@type": "Thing", name: "Befriend the Hare" },
        { "@type": "Thing", name: "Befriend the Pike" },
        { "@type": "Thing", name: "Summon Token" },
        { "@type": "Thing", name: "Animal Races" },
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
          <HelaAnimalFriendsContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}