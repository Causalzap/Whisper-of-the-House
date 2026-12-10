import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/warframe-tau/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameTitle = "Warframe: Tau";
const gameHref = "/warframe-tau";
const pageUrl = `${siteUrl}/warframe-tau`;

const metadataTitle = "Warframe Tau Walkthrough & Guide";
const metadataDescription =
  "Follow the Tau quest, tackle the Void Leak, defend Rustgarden, earn one million Chips, and unlock Fornax and Perita.";
const articleDescription =
  "Travel through Tau as Brysko and the Tenno, work through the main quest objectives, and find your next steps in Fornax, Perita, and the Fornax Informer investigations.";

const publishedTime = "2026-12-10";
const modifiedTime = "2026-12-10";
const updatedAt = "December 10, 2026";

const imageUrls = [
  `${siteUrl}/images/warframe-tau/warframe-tau-quest-start.webp`,
];

const toc = [
  { id: "unlock-tau", label: "How to Unlock Tau" },
  { id: "meet-the-hunras-agents", label: "Brysko — Meet the Hunra's Agents" },
  { id: "jeldrin-and-zoff", label: "Hunt Down Jeldrin and Zoff" },
  { id: "visit-the-nest", label: "Lastbloom Lounge and the First Portau Game" },
  { id: "warframe-signature", label: "Ordis and the Warframe Signature" },
  { id: "tackle-the-void-leak", label: "Tackle the Void Leak at Manifold 90-BF" },
  { id: "recover-brysko", label: "Find Elder Rustgarden and Recover Brysko" },
  { id: "earn-one-million-chips", label: "How to Earn 1 Million Chips in Tau" },
  { id: "perita-story", label: "Visit Albrecht and Reach the Extraction on Perita" },
  { id: "unlock-the-door", label: "Unlock the Door" },
  { id: "defeat-raspos", label: "Return to Fornax and Defeat Raspos" },
  { id: "hunra-rematch", label: "The Final Portau Game with the Hunra" },
  { id: "after-tau", label: "What Unlocks After Completing Tau?" },
  { id: "fornax-informer", label: "How to Unlock the Fornax Informer" },
  { id: "tau-steel-path", label: "Tau Steel Path and the Hokra Brothers" },
];

const relatedLinks = [
  { href: "/warframe-tau/brysko-farm", label: "Warframe Brysko Farm Guide" },
  { href: "/warframe-tau/tau-damage", label: "Warframe Tau Damage Guide" },
  { href: "/warframe-tau/fornax", label: "Warframe Fornax Standing & Ante Guide" },
  { href: "/warframe-tau/kullervo-prime", label: "Warframe Kullervo Prime Relics & Farming Guide" },
  { href: "/warframe-tau/weapons", label: "Warframe Tau Weapons & Farming Guide" },
  { href: "/warframe-tau/perita", label: "Warframe Perita Guide" },
  { href: "/warframe-tau/fornax-spy", label: "Warframe Fornax Spy Vaults Guide" },
];

export const metadata: Metadata = {
  title: metadataTitle,
  description: metadataDescription,

  alternates: {
    canonical: pageUrl,
  },

  openGraph: {
    type: "article",
    url: pageUrl,
    title: metadataTitle,
    description: metadataDescription,
    siteName: "Whisper of the House",
    publishedTime,
    modifiedTime,
    images: [
      {
        url: imageUrls[0],
        width: 1436,
        height: 776,
        alt: "New Quest Tau notification on the Warframe Star Chart",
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
          name: gameTitle,
          item: `${siteUrl}${gameHref}`,
        },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      headline: metadataTitle,
      description: articleDescription,
      url: pageUrl,
      image: imageUrls,
      inLanguage: "en",
      datePublished: publishedTime,
      dateModified: modifiedTime,
      articleSection: "Warframe Tau Guides",
      about: [
        { "@type": "VideoGame", name: "Warframe" },
        { "@type": "Thing", name: "Tau quest" },
        { "@type": "Thing", name: "Earn 1 Million Chips" },
        { "@type": "Thing", name: "Fornax Informer" },
        { "@type": "Thing", name: "Hokra Brothers" },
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
      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },
    },
  ],
};

export default function Page() {
  return (
    <>
      <Header />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <GuideArticlePage
        title={metadataTitle}
        description={articleDescription}
        gameTitle={gameTitle}
        gameHref={gameHref}
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        hideCurrentTitleInBreadcrumb={true}
        updatedAt={updatedAt}
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <Content />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
