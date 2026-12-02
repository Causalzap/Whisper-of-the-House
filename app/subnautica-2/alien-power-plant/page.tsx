import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import AlienPowerPlantContent from "@/data/subnautica-2/alien-power-plant.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/alien-power-plant`;

const metadataTitle =
  "Subnautica 2 Alien Power Plant Walkthrough & Guide";
const metadataDescription =
  "Activate the Alien Power Plant in Subnautica 2: clear Angel Comb parasites, unlock Axum Vision, solve control panels, repair the turbine and reach the Observatory.";
const articleTitle =
  "How Do You Activate the Alien Power Plant in Subnautica 2?";
const articleDescription =
  "Clear the Angel Comb with the Feedback Resonator, align the controls, reconstruct the damaged Karakorum turbine and investigate the Observatory.";
const jsonLdDescription =
  "The Alien Power Plant investigation in Subnautica 2, including Angel Comb parasites, Axum Vision, turbine controls, reconstruction, Observatory exploration and power to the Axom Shed.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-power-plant-feedback-resonator-target.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-power-plant-angel-comb-right-branch.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-power-plant-angel-comb-wreck-entrance.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-power-plant-angel-comb-open.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-power-plant-lower-control-room.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-power-plant-control-panel-alignment.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-power-plant-turbine-reconstruction.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-power-plant-central-activation.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-power-plant-alien-tower-entrance.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-power-plant-alien-sphere-scan.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-axom-shed-power-unlocked.webp`,
];

const toc = [
  { id: "power-plant-requirements", label: "Required equipment" },
  { id: "power-plant-location", label: "Power Plant location" },
  { id: "clear-angel-comb-parasites", label: "Clear Angel Comb parasites" },
  { id: "start-the-turbine", label: "Start the turbine" },
  { id: "power-plant-control-panels", label: "Align control panels" },
  { id: "repair-damaged-turbine", label: "Repair the turbine" },
  { id: "activate-alien-power-plant", label: "Activate the facility" },
  { id: "after-power-plant-activation", label: "Observatory investigation" },
  { id: "power-plant-not-working", label: "Troubleshooting" },
  { id: "power-plant-tar-trek-progression", label: "Power for Tar Trek" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/sonic-resonator-guide", label: "Sonic & Feedback Resonator" },
  { href: "/subnautica-2/tadpole-submarine", label: "Tadpole Submarine" },
  { href: "/subnautica-2/biomods-guide", label: "Biomods & Bioscanner" },
  { href: "/subnautica-2/tadpole-depth-module-mk2", label: "Tadpole Depth Module MK.2" },
  { href: "/subnautica-2/tar-delta-walkthrough", label: "Tar Delta Walkthrough" },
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
        width: 1382,
        height: 850,
        alt: "Feedback Resonator aimed at an exposed purple Angel Comb parasite",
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
        { "@type": "ListItem", position: 3, name: "Alien Power Plant", item: pageUrl },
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
      datePublished: "2026-12-02",
      dateModified: "2026-12-02",
      about: [
        { "@type": "VideoGame", name: "Subnautica 2" },
        { "@type": "Thing", name: "Alien Power Plant" },
        { "@type": "Thing", name: "Angel Comb" },
        { "@type": "Thing", name: "Feedback Resonator" },
        { "@type": "Thing", name: "Axum Vision" },
        { "@type": "Thing", name: "Karakorum Turbine" },
        { "@type": "Thing", name: "Observatory" },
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
          <AlienPowerPlantContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
