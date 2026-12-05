import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/dumpster-gang/snow-day.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/dumpster-gang`;
const pageUrl = `${gameUrl}/snow-day`;

const metadataTitle = "Dumpster Gang Snow Day Walkthrough";
const metadataDescription =
  "Find musical instruments, complete the volcano experiment and trigger the wall fire alarms to set off the sprinklers in Dumpster Gang Snow Day.";
const articleDescription =
  "A Snow Day walkthrough covering musical instruments, the principal’s office, the volcano experiment, the lab skeleton, snowballs, fire sprinkler activation and optional challenge requirements.";

const imageUrls = [
  `${siteUrl}/images/dumpster-gang/dumpster-gang-snow-day-fire-alarm-glass.webp`,
];

// Content was revised on this date. Add publishedTime/datePublished at actual publication.
const modifiedAt = "2026-12-05";

const toc = [
  { id: "steal-musical-instruments", label: "Musical instruments" },
  { id: "principals-office", label: "Principal’s office" },
  { id: "volcano-experiment", label: "Volcano experiment" },
  { id: "find-soda-and-mints", label: "Soda and mints" },
  { id: "lab-skeleton", label: "Lab skeleton" },
  { id: "snowball-fight", label: "Snowball fight" },
  { id: "fire-sprinklers", label: "Fire sprinklers" },
  { id: "activate-fire-alarms", label: "Activate fire alarms" },
  { id: "missing-fire-alarm", label: "Missing fire alarm" },
  { id: "snow-day-challenges", label: "Optional challenges" },
];

const relatedLinks = [
  { href: "/dumpster-gang/back-to-school", label: "Back to School Walkthrough" },
  { href: "/dumpster-gang/cut-the-power", label: "Cut the Power Walkthrough" },
  { href: "/dumpster-gang/hats", label: "Hats & Unlock Guide" },
  { href: "/dumpster-gang/achievements", label: "Achievements Guide" },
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
    modifiedTime: modifiedAt,
    images: [
      {
        url: imageUrls[0],
        width: 777,
        height: 482,
        alt: "Wall-mounted FIRE alarm targeted during the Snow Day sprinkler objective",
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
          name: "Dumpster Gang",
          item: gameUrl,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Snow Day",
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
      dateModified: modifiedAt,
      articleSection: "Dumpster Gang Guides",
      about: [
        {
          "@type": "VideoGame",
          name: "Dumpster Gang",
          url: gameUrl,
        },
        { "@type": "Thing", name: "Snow Day" },
        { "@type": "Thing", name: "Volcano experiment" },
        { "@type": "Thing", name: "Fire sprinklers" },
        { "@type": "Thing", name: "Snowballs" },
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
        description={"Use the school’s science room, snowy outdoor areas and wall-mounted fire alarms to tackle the winter mission’s objectives."}
        gameTitle="Dumpster Gang"
        gameHref="/dumpster-gang"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt="December 5, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <Content />
      </GuideArticlePage>

      <Footer />
    </>
  );
}
