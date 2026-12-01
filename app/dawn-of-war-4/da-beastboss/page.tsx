import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import DawnOfWar4DaBeastbossContent from "@/data/dawn-of-war-4/da-beastboss.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/dawn-of-war-4";
const pageUrl = `${siteUrl}${gameHref}/da-beastboss`;

const metadataTitle = "Dawn of War 4 Da Beastboss Walkthrough";
const metadataDescription =
  "Capture four resource points, build two Beast Snagga Huts, produce ten units, complete Waaagh! upgrades and destroy the Adeptus Mechanicus base.";

const articleTitle =
  "Dawn of War 4 Da Beastboss Walkthrough: How Do You Destroy the Enemy Base?";
const articleDescription =
  "Establish Guzcutta's warband, complete the development objectives and launch the assault on the Adeptus Mechanicus base.";
const jsonLdDescription =
  "Complete Da Beastboss, capture four resource points, build two Beast Snagga Huts, produce ten units, build four Waaagh! Banners, upgrade four resource points and destroy the enemy base.";

const imageUrls = [
  `${siteUrl}/images/dawn-of-war-4/da-beastboss-build-objectives.webp`,
  `${siteUrl}/images/dawn-of-war-4/da-beastboss-resource-points.webp`,
  `${siteUrl}/images/dawn-of-war-4/da-beastboss-beast-snagga-hut.webp`,
  `${siteUrl}/images/dawn-of-war-4/da-beastboss-waaagh-banners.webp`,
  `${siteUrl}/images/dawn-of-war-4/da-beastboss-waaagh-banners-complete.webp`,
  `${siteUrl}/images/dawn-of-war-4/da-beastboss-resource-upgrade.webp`,
  `${siteUrl}/images/dawn-of-war-4/da-beastboss-enemy-base.webp`,
];

const toc = [
  { id: "mission-objectives", label: "Mission objectives" },
  { id: "capture-resource-points", label: "Capture four resource points" },
  { id: "beast-snagga-huts", label: "Build two Beast Snagga Huts" },
  { id: "produce-units", label: "Produce ten units" },
  { id: "waaagh-banners", label: "Build four Waaagh! Banners" },
  { id: "upgrade-resource-points", label: "Upgrade four resource points" },
  { id: "prepare-the-assault", label: "Prepare the assault" },
  { id: "destroy-the-enemy-base", label: "Destroy the enemy base" },
  { id: "mission-completion", label: "After Da Beastboss" },
];

const relatedLinks = [
  { href: "/dawn-of-war-4/ork-campaign", label: "Ork Campaign Walkthrough" },
  { href: "/dawn-of-war-4/prologue", label: "Prologue Walkthrough" },
  { href: "/dawn-of-war-4/campaign", label: "Campaign Guide" },
  { href: "/dawn-of-war-4", label: "Dawn of War 4 Guide" },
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
        width: 1614,
        height: 1000,
        alt: "Da Beastboss objectives showing four resource points, two Beast Snagga Huts and ten units",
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
        { "@type": "ListItem", position: 2, name: "Dawn of War 4", item: `${siteUrl}${gameHref}` },
        { "@type": "ListItem", position: 3, name: "Da Beastboss Walkthrough", item: pageUrl },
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
      datePublished: "2026-12-01",
      dateModified: "2026-12-01",
      articleSection: "Dawn of War 4 Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Warhammer 40,000: Dawn of War IV",
          url: `${siteUrl}${gameHref}`,
        },
        { "@type": "Thing", name: "Da Beastboss" },
        { "@type": "Thing", name: "Beast Snagga Huts" },
        { "@type": "Thing", name: "Waaagh! Banners" },
        { "@type": "Thing", name: "Resource Point upgrades" },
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
          gameTitle="Dawn of War 4"
          gameHref={gameHref}
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 1, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <DawnOfWar4DaBeastbossContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
