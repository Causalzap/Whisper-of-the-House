import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import HelaAbilitiesContent from "@/data/hela-of-mice-and-magic/abilities.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/hela-of-mice-and-magic";
const pageUrl = `${siteUrl}${gameHref}/abilities`;
const imageBase = `${siteUrl}/images/hela-of-mice-and-magic`;

const metadataTitle =
  "Hela: of Mice & Magic Abilities & Stamina Upgrades";

const metadataDescription =
  "Unlock Glide and Plunge in Hela, find the Essence of Squirrel for Double Jump, complete the Moose challenge and learn the stamina upgrade requirements.";

const articleTitle =
  "Hela: of Mice & Magic Abilities: How Do You Unlock Movement and Upgrade Stamina?";

const articleDescription =
  "Find animal Essences, unlock Glide and Plunge, prepare for Double Jump, and complete the Moose Altar's first stamina upgrade.";

const jsonLdDescription =
  "Learn how to progress through the Owl, Squirrel, Fox and Moose altar requests, unlock Glide and Plunge, prepare Jump Mixture, complete Upgrade Stamina I and find the requirements for Upgrade Stamina II.";

const imageUrls = [
  `${imageBase}/hela-moose-essence-challenge.webp`,
  `${imageBase}/hela-double-jumper-locked.webp`,
  `${imageBase}/hela-moose-altar.webp`,
  `${imageBase}/hela-stamina-sip-delivery.webp`,
  `${imageBase}/hela-stamina-one-completed.webp`,
  `${imageBase}/hela-full-stamina-upgrade-reward.webp`,
];

const toc = [
  { id: "abilities-and-upgrades", label: "Abilities and upgrades" },
  { id: "initial-stamina-boost", label: "First stamina boost" },
  { id: "unlock-glide", label: "Unlock Glide" },
  { id: "teleport-to-the-witch", label: "Unlock teleportation" },
  { id: "unlock-double-jump", label: "Double Jump" },
  { id: "unlock-plunge", label: "Unlock Plunge" },
  { id: "upgrade-stamina-one", label: "Upgrade Stamina I" },
  { id: "upgrade-stamina-two", label: "Upgrade Stamina II" },
  { id: "managing-stamina", label: "Managing stamina" },
];

const relatedLinks = [
  {
    href: `${gameHref}/brewing-recipes`,
    label: "Brewing Recipes & Remedies",
  },
  {
    href: `${gameHref}/animal-friends`,
    label: "Animal Friends Unlock Guide",
  },
  {
    href: `${gameHref}/rituals`,
    label: "Rituals & Puzzle Solutions",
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
        height: 1198,
        alt: "Mouse climbing toward the golden rune near the Moose's antlers during its Essence challenge",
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
          name: "Abilities & Stamina Upgrades",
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
        { "@type": "Thing", name: "Glide" },
        { "@type": "Thing", name: "Double Jump" },
        { "@type": "Thing", name: "Plunge" },
        { "@type": "Thing", name: "Circle of Altars" },
        { "@type": "Thing", name: "Upgrade Stamina I" },
        { "@type": "Thing", name: "Upgrade Stamina II" },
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
          <HelaAbilitiesContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}