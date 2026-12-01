import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import DawnOfWar4PrologueContent from "@/data/dawn-of-war-4/prologue.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/dawn-of-war-4";
const pageUrl = `${siteUrl}${gameHref}/prologue`;

const metadataTitle = "Dawn of War 4 Prologue Walkthrough: Both Missions";
const metadataDescription =
  "Complete Ork Hunt and Angels of the Emperor in Dawn of War 4, rescue the Astra Militarum, defend the Forward Command and repel the final Ork attack.";

const articleTitle =
  "Dawn of War 4 Prologue Walkthrough: How Do You Complete Both Missions?";
const articleDescription =
  "Clear the Ork positions, rescue the Astra Militarum and defend the Forward Command across both Prologue missions.";
const jsonLdDescription =
  "Complete Ork Hunt and Angels of the Emperor, use Lieutenant Dansk's Voice of Command, coordinate armored support, rescue Imperial troops and defend the Forward Command.";

const imageUrls = [
  `${siteUrl}/images/dawn-of-war-4/prologue-ork-hunt-objectives.webp`,
  `${siteUrl}/images/dawn-of-war-4/prologue-rogal-dorn-reinforcements.webp`,
  `${siteUrl}/images/dawn-of-war-4/prologue-ork-hunt-missed-objective.webp`,
  `${siteUrl}/images/dawn-of-war-4/prologue-astra-militarum-rescue.webp`,
  `${siteUrl}/images/dawn-of-war-4/prologue-forward-command-defense.webp`,
  `${siteUrl}/images/dawn-of-war-4/prologue-final-wave.webp`,
];

const toc = [
  { id: "ork-hunt", label: "Ork Hunt" },
  { id: "angels-of-the-emperor", label: "Angels of the Emperor" },
  { id: "fall-back-to-base", label: "Return to the base" },
  { id: "forward-command", label: "Defend the Forward Command" },
  { id: "after-prologue", label: "After the Prologue" },
];

const relatedLinks = [
  { href: "/dawn-of-war-4/da-beastboss", label: "Da Beastboss Walkthrough" },
  { href: "/dawn-of-war-4/campaign", label: "Campaign Guide" },
  { href: "/dawn-of-war-4/ork-campaign", label: "Ork Campaign Walkthrough" },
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
        width: 2048,
        height: 1126,
        alt: "Ork Hunt objective panel and Lieutenant Dansk's Voice of Command ability",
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
        { "@type": "ListItem", position: 3, name: "Prologue Walkthrough", item: pageUrl },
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
        { "@type": "Thing", name: "Ork Hunt" },
        { "@type": "Thing", name: "Angels of the Emperor" },
        { "@type": "Thing", name: "Voice of Command" },
        { "@type": "Thing", name: "Forward Command defense" },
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
          <DawnOfWar4PrologueContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
