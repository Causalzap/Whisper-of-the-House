import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import UnharvestContent from "@/data/unharvest/index.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/unharvest`;
const pageUrl = gameUrl;

const metadataTitle = "Unharvest Walkthrough & Guide";
const metadataDescription = "Beat Unharvest from the City and Farm to the Cosmos. Follow upgrade priorities, Rats, Locusts, Rebirth progression, and the final clear.";
const description = "Follow the three stages of Unharvest, build efficient upgrades as each field expands, and use Rebirth to overcome the Cosmos timer.";
const jsonLdDescription = "A walkthrough of Unharvest from the City and Farm through the Cosmos and Requiem, with upgrade priorities, clearing strategies, Rebirth progression, and exploration reminders.";

const publishedAt = "2026-12-08";
const modifiedAt = "2026-12-08";

const imageUrls = [
  `${siteUrl}/images/unharvest/unharvest-golden-flowers.webp`,
];

const toc = [
  { id: "city", label: "Stage 1: City" },
  { id: "farm", label: "Stage 2: Farm" },
  { id: "cosmos", label: "Stage 3: Cosmos" },
  { id: "ending", label: "Requiem and the ending" },
];

const relatedLinks = [
  { href: "/unharvest/stage-3", label: "Unharvest Stage 3 & Rebirth Guide" },
  { href: "/unharvest/achievements", label: "Unharvest Achievements Guide" },
  { href: "/unharvest/collectibles", label: "Unharvest Collectibles & Star Locations" },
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
    publishedTime: publishedAt,
    modifiedTime: modifiedAt,
    images: [
      {
        url: imageUrls[0],
        width: 1128,
        height: 828,
        alt: "Golden flowers growing among the white flowers in the Cosmos",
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
          name: "Unharvest",
          item: gameUrl,
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": pageUrl,
      url: pageUrl,
      name: metadataTitle,
      description: metadataDescription,
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      isPartOf: { "@id": `${siteUrl}#website` },
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      headline: metadataTitle,
      description: jsonLdDescription,
      url: pageUrl,
      image: imageUrls,
      inLanguage: "en",
      datePublished: publishedAt,
      dateModified: modifiedAt,
      articleSection: "Unharvest Guides",
      about: [
        { "@type": "VideoGame", name: "Unharvest", url: gameUrl },
        { "@type": "Thing", name: "City and Farm progression" },
        { "@type": "Thing", name: "Cosmos and Rebirth" },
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

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <GuideArticlePage
        title={metadataTitle}
        description={description}
        gameTitle="Unharvest"
        gameHref="/unharvest"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        hideCurrentTitleInBreadcrumb={true}
        updatedAt="December 8, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <UnharvestContent />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
