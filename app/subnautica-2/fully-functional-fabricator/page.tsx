import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import FabricatorContent from "@/data/subnautica-2/fully-functional-fabricator.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/fully-functional-fabricator`;

const metadataTitle =
  "Subnautica 2 Fully Functional Fabricator Fix";
const metadataDescription =
  "Fix the Fully Functional Fabricator message by unlocking the Habitat Builder, building a powered habitat and obtaining the Processor in Subnautica 2.";
const articleTitle =
  "How Do You Get a Fully Functional Fabricator in Subnautica 2?";
const articleDescription =
  "Unlock a working base Fabricator, restore power and establish the Processor for advanced equipment and vehicle materials.";
const jsonLdDescription =
  "The Fully Functional Fabricator restriction in Subnautica 2, including habitat construction, power, material requirements, Processor access and preparation for vehicle construction.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-habitat-builder-scan.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-welcome-center-exterior.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-processor-scan-location.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-fabricator-progression-flow.webp`,
];

const toc = [
  { id: "what-the-message-means", label: "What it means" },
  { id: "quick-route", label: "Quick route" },
  { id: "materials", label: "Materials" },
  { id: "power", label: "Power" },
  { id: "common-fixes", label: "Common fixes" },
  { id: "beacon-tip", label: "Beacon tip" },
  { id: "processor", label: "Processor" },
  { id: "moonpool", label: "Vehicle construction" },
  { id: "progression-chain", label: "Progression chain" },
  { id: "next", label: "What to do next" },
  { id: "faq", label: "FAQ" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/welcome-center-habitat-builder", label: "Welcome Center & Habitat Builder" },
  { href: "/subnautica-2/early-resources", label: "Early Resources" },
  { href: "/subnautica-2/first-base-setup", label: "First Base Setup" },
  { href: "/subnautica-2/sonic-resonator-guide", label: "Sonic & Feedback Resonator" },
  { href: "/subnautica-2/tadpole-submarine", label: "Tadpole Submarine" },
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
        alt: "Subnautica 2 Habitat Builder fragment scan at the Welcome Center.",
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
        { "@type": "ListItem", position: 3, name: "Fully Functional Fabricator", item: pageUrl },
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
      datePublished: "2026-05-14",
      dateModified: "2026-12-02",
      about: [
        { "@type": "VideoGame", name: "Subnautica 2" },
        { "@type": "Thing", name: "Fabricator" },
        { "@type": "Thing", name: "Habitat Builder" },
        { "@type": "Thing", name: "Processor" },
        { "@type": "Thing", name: "Power" },
        { "@type": "Thing", name: "Moonpool" },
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
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Where should I place Solar Panels for the best early power?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Place Solar Panels outside on the top or upper exterior of a shallow base, with clear open water above and as little terrain obstruction as possible. Avoid cramped caves, shaded overhangs, and spots you plan to cover with future rooms.",
          },
        },
      ],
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
          <FabricatorContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
