import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import WelcomeCenterHabitatBuilderContent from "@/data/subnautica-2/welcome-center-habitat-builder.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/welcome-center-habitat-builder`;

const metadataTitle =
  "Subnautica 2 Habitat Builder & Welcome Center Guide";
const metadataDescription =
  "Find Habitat Builder fragments, power the Welcome Center Biolab, unlock the Room blueprint and begin building your first base in Subnautica 2.";
const articleTitle =
  "How Do You Unlock the Habitat Builder at the Welcome Center in Subnautica 2?";
const articleDescription =
  "Locate both construction fragments, restore power to the Biolab and unlock the habitat pieces needed for your first base.";
const jsonLdDescription =
  "Welcome Center exploration in Subnautica 2, covering Habitat Builder fragments, crafting, battery power, Biolab access and Room blueprint progression.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-welcome-center-exterior.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-habitat-builder-crafting-recipe.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-welcome-center-battery-outlet.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-welcome-center-biolab-biomods.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-room-blueprint-station.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-first-base-room-hatch.webp`,
];

const toc = [
  { id: "route-overview", label: "Route" },
  { id: "before-you-leave", label: "Checklist" },
  { id: "habitat-builder-fragment-locations", label: "Fragments" },
  { id: "crafting-recipe", label: "Recipe" },
  { id: "welcome-center-power", label: "Welcome Center" },
  { id: "room-blueprint", label: "Room blueprint" },
  { id: "build-first-base", label: "First base" },
  { id: "where-to-build", label: "Base location" },
  { id: "common-mistakes", label: "Mistakes" },
  { id: "what-to-do-next", label: "Next steps" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/what-to-do-first", label: "What to Do First" },
  { href: "/subnautica-2/early-resources", label: "Early Resources" },
  { href: "/subnautica-2/biomods-guide", label: "Biomods & Bioscanner" },
  { href: "/subnautica-2/first-base-setup", label: "First Base Setup" },
  { href: "/subnautica-2/fully-functional-fabricator", label: "Fully Functional Fabricator" },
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
        width: 1600,
        height: 900,
        alt: "Subnautica 2 Welcome Center exterior southeast of the Lifepod.",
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
        { "@type": "ListItem", position: 3, name: "Welcome Center & Habitat Builder", item: pageUrl },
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
      datePublished: "2026-05-18",
      dateModified: "2026-12-02",
      about: [
        { "@type": "VideoGame", name: "Subnautica 2" },
        { "@type": "Thing", name: "Welcome Center" },
        { "@type": "Thing", name: "Habitat Builder" },
        { "@type": "Thing", name: "Biolab" },
        { "@type": "Thing", name: "Room" },
        { "@type": "Thing", name: "Processor" },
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
          <WelcomeCenterHabitatBuilderContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
