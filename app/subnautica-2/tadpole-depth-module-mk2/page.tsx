import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import TadpoleDepthModuleMk2Content from "@/data/subnautica-2/tadpole-depth-module-mk2.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/tadpole-depth-module-mk2`;

const metadataTitle =
  "Subnautica 2 Tadpole Depth Module MK.2: Location & Recipe";
const metadataDescription =
  "Find the Tadpole Depth Module MK.2 recipe in the Axom Shed, restore power, gather Tar Graphene and Troilite, and upgrade your Tadpole to 800m.";
const articleTitle =
  "Where Is Tadpole Depth Module MK.2 in Subnautica 2?";
const articleDescription =
  "Unlock the Axom Shed, collect the MK.2 recipe, gather four Tar Graphene and four Troilite and install the 800m depth upgrade.";
const jsonLdDescription =
  "Tadpole Depth Module MK.2 progression in Subnautica 2, including Axom Shed access, Karakorum power, Tar Graphene and Troilite requirements, crafting and installation.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-tadpole-depth-module-mk2-800m.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-delta-surface-contact.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-axom-shed-exterior.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tadpole-depth-module-mk2-blueprint.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-axom-shed-power-unlocked.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tar-graphene-deposit.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-troilite-deposit.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-tadpole-depth-module-mk2-recipe.webp`,
];

const toc = [
  { id: "before-you-leave", label: "Required equipment" },
  { id: "depth-module-mk2-location", label: "MK.2 recipe location" },
  { id: "axom-shed-locked", label: "Unlock the Axom Shed" },
  { id: "mk2-crafting-materials", label: "Crafting materials" },
  { id: "craft-and-install-mk2", label: "Craft and install MK.2" },
  { id: "depth-module-mk2-problems", label: "Troubleshooting" },
  { id: "what-to-do-after-mk2", label: "After installing MK.2" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/tadpole-submarine", label: "Tadpole Submarine" },
  { href: "/subnautica-2/alien-power-plant", label: "Alien Power Plant" },
  { href: "/subnautica-2/sonic-resonator-guide", label: "Sonic & Feedback Resonator" },
  { href: "/subnautica-2/frog-chassis", label: "Seafrog Chassis (FROG)" },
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
        width: 1122,
        height: 1042,
        alt: "Tadpole vehicle display showing an increased maximum depth of 800 meters after installing Depth Module MK.2",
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
        { "@type": "ListItem", position: 3, name: "Tadpole Depth Module MK.2", item: pageUrl },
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
        { "@type": "Thing", name: "Depth Module MK.2" },
        { "@type": "Thing", name: "Tadpole" },
        { "@type": "Thing", name: "Axom Shed" },
        { "@type": "Thing", name: "Tar Graphene" },
        { "@type": "Thing", name: "Troilite" },
        { "@type": "Thing", name: "Modification Station" },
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
          <TadpoleDepthModuleMk2Content />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
