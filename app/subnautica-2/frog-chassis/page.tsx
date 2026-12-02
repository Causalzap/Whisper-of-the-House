import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import FrogChassisContent from "@/data/subnautica-2/frog-chassis.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/frog-chassis`;

const metadataTitle =
  "Subnautica 2 FROG Chassis Guide: Fragments & Crafting";
const metadataDescription =
  "Find Seafrog Chassis fragments in the Cicada Frog Bay, gather Hydraulic Bulbs and Graphene Ingots, build the FROG and use its climbing and propulsion abilities.";
const articleTitle =
  "How Do You Unlock and Use the Seafrog Chassis in Subnautica 2?";
const articleDescription =
  "Reach the Cicada Frog Bay, scan the Seafrog fragments, construct the chassis and use it to climb terrain, transport resources and clear barricades.";
const jsonLdDescription =
  "Seafrog Chassis progression in Subnautica 2, including fragment locations, Hydraulic Bulbs, Graphene Ingots, Moonpool clearance, climbing and heavy resource transport.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-frog-chassis-heavy-resource.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-axom-shed-exterior.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-frog-chassis-great-jaw-landmark.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-frog-chassis-wreck-location.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-frog-chassis-wreck-entrance.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-frog-chassis-interior-fragments.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-frog-chassis-exterior-fragments.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-frog-chassis-hydraulic-bulb.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-frog-chassis-moonpool-too-narrow.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-frog-chassis-break-barricade.webp`,
];

const toc = [
  { id: "seafrog-preparation", label: "Equipment to bring" },
  { id: "seafrog-fragment-route", label: "Fragment locations" },
  { id: "seafrog-collector-danger", label: "Avoid Collector attacks" },
  { id: "seafrog-crafting-materials", label: "Crafting materials" },
  { id: "craft-and-deploy-seafrog", label: "Craft and deploy" },
  { id: "seafrog-controls", label: "Controls and movement" },
  { id: "seafrog-barricades", label: "Break barricades" },
  { id: "after-unlocking-seafrog", label: "Next objectives" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/tadpole-depth-module-mk2", label: "Tadpole Depth Module MK.2" },
  { href: "/subnautica-2/tadpole-submarine", label: "Tadpole Submarine" },
  { href: "/subnautica-2/oxygen-air-tank-rebreather", label: "Oxygen, Air Tanks & Rebreather" },
  { href: "/subnautica-2/collector-leviathan", label: "Collector Leviathan" },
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
        width: 1254,
        height: 1012,
        alt: "Seafrog Chassis holding a large resource cluster with its integrated propulsion cannon",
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
        { "@type": "ListItem", position: 3, name: "Seafrog Chassis (FROG)", item: pageUrl },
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
        { "@type": "Thing", name: "Seafrog Chassis" },
        { "@type": "Thing", name: "FROG" },
        { "@type": "Thing", name: "Cicada Frog Bay" },
        { "@type": "Thing", name: "Hydraulic Bulb" },
        { "@type": "Thing", name: "Graphene Ingot" },
        { "@type": "Thing", name: "Propulsion Cannon" },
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
          <FrogChassisContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
