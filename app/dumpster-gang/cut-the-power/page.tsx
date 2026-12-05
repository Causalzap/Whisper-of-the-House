import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/dumpster-gang/cut-the-power.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/dumpster-gang`;
const pageUrl = `${gameUrl}/cut-the-power`;

const metadataTitle = "Dumpster Gang Cut the Power Walkthrough";
const metadataDescription =
  "Destroy electrical panels, pry open the second-floor entrance, fill cups with water and use Splash Water on the servers in Dumpster Gang Cut the Power.";
const articleDescription =
  "A Cut the Power walkthrough covering electrical panels, the second-floor entrance, cups and water sources, the server interaction and optional challenge requirements.";

const imageUrls = [
  `${siteUrl}/images/dumpster-gang/dumpster-gang-power-server-room.webp`,
];

// Content was revised on this date. Add publishedTime/datePublished at actual publication.
const modifiedAt = "2026-12-05";

const toc = [
  { id: "office-and-electrical-panels", label: "Wreck the office" },
  { id: "destroy-electrical-panels", label: "Destroy electrical panels" },
  { id: "missing-electrical-panels", label: "Missing electrical panels" },
  { id: "second-floor", label: "Break into the second floor" },
  { id: "water-and-servers", label: "Water and servers" },
  { id: "find-cups-and-water", label: "Find cups and water" },
  { id: "dump-water-on-servers", label: "Splash water on servers" },
  { id: "cannot-fill-cup", label: "Trouble filling a cup" },
  { id: "power-challenges", label: "Optional challenges" },
  { id: "timed-clear", label: "Sixteen-minute challenge" },
];

const relatedLinks = [
  { href: "/dumpster-gang/time-to-clock-in", label: "Time to Clock In Walkthrough" },
  { href: "/dumpster-gang/snow-day", label: "Snow Day Walkthrough" },
  { href: "/dumpster-gang/behind-enemy-lines", label: "Behind Enemy Lines Walkthrough" },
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
        width: 859,
        height: 615,
        alt: "Splash Water interaction in front of the computer servers",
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
          name: "Cut the Power",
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
        { "@type": "Thing", name: "Cut the Power" },
        { "@type": "Thing", name: "Electrical panels" },
        { "@type": "Thing", name: "Computer servers" },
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
        description={"Cut the office power, open the locked route upstairs and find a working water source for the server objective."}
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
