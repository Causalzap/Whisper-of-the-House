
import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import AutomationContent from "@/data/quadrillion-carrots/automation.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/quadrillion-carrots`;
const pageUrl = `${gameUrl}/automation`;

const metadataTitle = "Quadrillion Carrots Automation & Robots Guide";

const metadataDescription =
  "Automate harvesting with Pluckers, Collectors and Haulers. Learn robot upgrade priorities, Propellers, Beacon, Instant Call, and how to fix stuck robots.";

const articleDescription =
  "Build an automated harvesting operation in Quadrillion Carrots, understand robot roles and repair costs, improve collection and transportation, and move robots between fields using the Beacon.";

const imageUrls = [
  `${siteUrl}/images/quadrillion-carrots/quadrillion-carrots-plucker-robot.webp`,
];

const toc = [
  { id: "robot-types", label: "Robot types and repair costs" },
  { id: "first-automation", label: "Automate your first field" },
  { id: "robot-upgrades", label: "Best robot upgrades" },
  { id: "automation-bottlenecks", label: "Automation bottlenecks" },
  { id: "move-robots", label: "Moving robots between fields" },
  { id: "propellers", label: "Propellers" },
  { id: "beacon", label: "Beacon and Instant Call" },
  { id: "automatic-boxing", label: "Automatic Boxing and Haulers" },
  { id: "robots-not-working", label: "Robots not working" },
  { id: "iron-perfection", label: "Iron Perfection" },
];

const relatedLinks = [
  {
    href: "/quadrillion-carrots",
    label: "Quadrillion Carrots Walkthrough & Guide",
  },
  {
    href: "/quadrillion-carrots/upgrades",
    label: "Best Tools & Upgrades",
  },
  {
    href: "/quadrillion-carrots/secrets",
    label: "Secrets & Puzzle Solutions",
  },
  {
    href: "/quadrillion-carrots/achievements",
    label: "Achievements Guide",
  },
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
    publishedTime: "2026-12-04",
    modifiedTime: "2026-12-04",
    images: [
      {
        url: imageUrls[0],
        width: 1008,
        height: 579,
        alt: "Plucker robot uprooting carrots in Terraced Hills",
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
          name: "Quadrillion Carrots",
          item: gameUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: metadataTitle,
          item: pageUrl,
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
      datePublished: "2026-12-04",
      dateModified: "2026-12-04",
      articleSection: "Quadrillion Carrots Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Quadrillion Carrots",
          url: gameUrl,
        },
        {
          "@type": "Thing",
          name: "Plucker",
        },
        {
          "@type": "Thing",
          name: "Collector",
        },
        {
          "@type": "Thing",
          name: "Hauler",
        },
        {
          "@type": "Thing",
          name: "Beacon",
        },
        {
          "@type": "Thing",
          name: "Instant Call",
        },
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

      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />

        <GuideArticlePage
          title={metadataTitle}
          description="Put Pluckers, Collectors and Haulers to work, identify which stage of harvesting is falling behind, and move your robots wherever they are needed."
          gameTitle="Quadrillion Carrots"
          gameHref="/quadrillion-carrots"
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 4, 2026"
          toc={toc}
          relatedLinks={relatedLinks}
        >
          <AutomationContent />
        </GuideArticlePage>
      </main>

      <Footer />
    </>
  );
}
