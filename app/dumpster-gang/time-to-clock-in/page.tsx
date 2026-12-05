import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/dumpster-gang/time-to-clock-in.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/dumpster-gang`;
const pageUrl = `${gameUrl}/time-to-clock-in`;

const metadataTitle = "Dumpster Gang Time to Clock In Walkthrough";
const metadataDescription =
  "Find office keycards, collect robot vacuums, steal the manager’s portrait, get vending machine snacks and locate the hiding gnome in Dumpster Gang.";
const articleDescription =
  "A Time to Clock In walkthrough covering donuts, coffee mugs, robot vacuums, keycards, the manager’s office and portrait, vending machine snacks and the hiding gnome.";

const imageUrls = [
  `${siteUrl}/images/dumpster-gang/dumpster-gang-office-managers-portrait.webp`,
];

// Content was revised on this date. Add publishedTime/datePublished at actual publication.
const modifiedAt = "2026-12-05";

const toc = [
  { id: "donuts-mugs-and-vacuums", label: "Donuts, mugs and robot vacuums" },
  { id: "managers-office", label: "Open the manager’s office" },
  { id: "destroy-managers-office", label: "Destroy the office" },
  { id: "steal-managers-portrait", label: "Manager’s portrait" },
  { id: "break-room-and-vending-machine", label: "Break room and vending machines" },
  { id: "break-room-keycard", label: "Break room keycard" },
  { id: "get-vending-machine-snacks", label: "Vending machine snacks" },
  { id: "office-challenges", label: "Optional challenges" },
  { id: "hidden-gnome", label: "Hiding gnome" },
  { id: "timed-office-clear", label: "Fourteen-minute challenge" },
  { id: "escape-the-office", label: "Escape the office" },
];

const relatedLinks = [
  { href: "/dumpster-gang/cut-the-power", label: "Cut the Power Walkthrough" },
  { href: "/dumpster-gang/back-to-school", label: "Back to School Walkthrough" },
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
        width: 953,
        height: 692,
        alt: "Two raccoons carrying the manager’s large portrait in the office",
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
          name: "Time to Clock In",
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
        { "@type": "Thing", name: "Time to Clock In" },
        { "@type": "Thing", name: "Keycard" },
        { "@type": "Thing", name: "Vending machines" },
        { "@type": "Thing", name: "Hiding gnome" },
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
        description={"Open the manager’s office and break room, finish the required office tasks and find the gnome under the conference table."}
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
