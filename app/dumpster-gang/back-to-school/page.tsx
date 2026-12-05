import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import Content from "@/data/dumpster-gang/back-to-school.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameUrl = `${siteUrl}/dumpster-gang`;
const pageUrl = `${gameUrl}/back-to-school`;

const metadataTitle = "Dumpster Gang Back to School Walkthrough";
const metadataDescription =
  "Find the school frogs, reach the bathrooms, make pizza and tackle dodgeball, trophies and optional challenges in Dumpster Gang Back to School.";
const articleDescription =
  "A Back to School walkthrough covering classroom homework, frog delivery, the pizza recipe, dodgeball, large trophies and the school’s optional challenge requirements.";

const imageUrls = [
  `${siteUrl}/images/dumpster-gang/dumpster-gang-school-pizza-ingredients-oven.webp`,
];

// Content was revised on this date. Add publishedTime/datePublished at actual publication.
const modifiedAt = "2026-12-05";

const toc = [
  { id: "find-homework-and-frogs", label: "Homework and frogs" },
  { id: "frog-room-entrance", label: "Enter the frog room" },
  { id: "put-frogs-in-bathrooms", label: "Deliver frogs" },
  { id: "make-pizza", label: "Make pizza" },
  { id: "prepare-the-pizza", label: "Prepare and cook pizza" },
  { id: "dodgeball-and-trophies", label: "Dodgeball and trophies" },
  { id: "school-challenges", label: "Optional challenges" },
  { id: "chewed-gum-locations", label: "Chewed gum" },
  { id: "beat-within-fifteen-minutes", label: "Fifteen-minute challenge" },
  { id: "escape-the-school", label: "Escape the school" },
];

const relatedLinks = [
  { href: "/dumpster-gang/welcome-to-the-gang", label: "Welcome to the Gang Walkthrough" },
  { href: "/dumpster-gang/snow-day", label: "Snow Day Walkthrough" },
  { href: "/dumpster-gang/time-to-clock-in", label: "Time to Clock In Walkthrough" },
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
        width: 870,
        height: 640,
        alt: "Tomato sauce jar and Splash Tomato Sauce interaction in the school kitchen",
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
          name: "Back to School",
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
        { "@type": "Thing", name: "Back to School" },
        { "@type": "Thing", name: "Pizza" },
        { "@type": "Thing", name: "Frogs" },
        { "@type": "Thing", name: "Dodgeball" },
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
        description={"Reach the frog room and kitchen, finish the pizza recipe and work through the gym objectives before escaping the school."}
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
