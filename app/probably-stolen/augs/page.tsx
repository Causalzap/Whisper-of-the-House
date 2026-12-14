import type { Metadata } from "next";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";

import AugsContent from "@/data/probably-stolen/augs.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const hubUrl = `${siteUrl}/probably-stolen`;
const pageUrl = `${hubUrl}/augs`;

const metadataTitle = "Probably Stolen Augs: How to Identify and Kill Them";
const metadataDescription = "Spot Augs in Probably Stolen, check eyes and dialogue, use the Aug Scanner, fix shotgun restrictions and understand Aug Menace.";
const articleDescription = "Use the Augmented Identification Guide, compare actual dialogue examples, check the Aug Scanner, resolve shotgun restrictions, and understand Aug Presence, Aug Menace and Aug Hunter.";

const imageUrls = [
  `${siteUrl}/images/probably-stolen/aug-confirmed-kill-101-credits.webp`,
  `${siteUrl}/images/probably-stolen/aug-identification-guide.webp`,
  `${siteUrl}/images/probably-stolen/aug-suspicious-host-dialogue.webp`,
  `${siteUrl}/images/probably-stolen/aug-unit-dialogue.webp`,
  `${siteUrl}/images/probably-stolen/aug-scanner-detection.webp`,
  `${siteUrl}/images/probably-stolen/aug-shotgun-cannot-equip-landlord.webp`,
  `${siteUrl}/images/probably-stolen/aug-menace-starting-perk.webp`,
];

export const metadata: Metadata = {
  title: metadataTitle,
  description: metadataDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "article",
    url: pageUrl,
    title: metadataTitle,
    description: metadataDescription,
    siteName: "Whisper of the House",
    images: [{ url: imageUrls[0], alt: "Probably Stolen confirmed Aug elimination with a 101 Credits reward" }],
  },
  twitter: {
    card: "summary_large_image",
    title: metadataTitle,
    description: metadataDescription,
    images: [imageUrls[0]],
  },
};

const toc = [
  { id: "when-augs-appear", label: "When Augs Appear" },
  { id: "identify-augs", label: "Identify an Aug" },
  { id: "aug-scanner", label: "Use the Aug Scanner" },
  { id: "shotgun", label: "Shotgun Not Equipping" },
  { id: "shooting-results", label: "Confirmed Kills & Mistakes" },
  { id: "aug-menace", label: "Aug Menace Starting Perk" },
  { id: "missed-augs", label: "When an Aug Escapes" },
  { id: "aug-hunter", label: "Aug Hunter Achievement" },
];

const relatedLinks = [
  { href: "/probably-stolen", label: "Probably Stolen Walkthrough & Guide" },
  { href: "/probably-stolen/achievements", label: "Aug Hunter & All Achievements" },
  { href: "/probably-stolen/factions", label: "Security and Faction Reputation" },
  { href: "/probably-stolen/security-investigation", label: "Security Investigation & Fixers Calculator" },
  { href: "/probably-stolen/wanted-list#report-criminals", label: "How to Identify & Report Wanted Criminals" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Probably Stolen", item: hubUrl },
        { "@type": "ListItem", position: 3, name: "Augs", item: pageUrl },
      ],
    },
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      headline: "How Do You Identify and Kill Augs in Probably Stolen?",
      description: articleDescription,
      image: imageUrls,
      inLanguage: "en",
      datePublished: "2026-10-29",
      dateModified: "2026-12-14",
      about: [
        { "@type": "VideoGame", name: "Probably Stolen" },
        { "@type": "Thing", name: "Aug detection" },
        { "@type": "Thing", name: "Aug Scanner" },
        { "@type": "Thing", name: "Shotgun equip conditions" },
        { "@type": "Thing", name: "Aug Menace perk" },
        { "@type": "Thing", name: "Aug elimination and rewards" },
        { "@type": "Thing", name: "Aug Hunter achievement" },
        {
          "@type": "Thing",
          name: "Augmented Identification Guide",
        },
        {
          "@type": "Thing",
          name: "Aug Presence",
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
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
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
        title="How Do You Identify and Kill Augs in Probably Stolen?"
        description={articleDescription}
        gameTitle="Probably Stolen"
        gameHref="/probably-stolen"
        breadcrumbBaseHref="/"
        breadcrumbBaseLabel="Home"
        updatedAt="December 14, 2026"
        toc={toc}
        relatedLinks={relatedLinks}
      >
        <AugsContent />
      </GuideArticlePage>
      <Footer />
    </>
  );
}
