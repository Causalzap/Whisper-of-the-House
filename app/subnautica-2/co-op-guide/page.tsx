import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import CoopGuideContent from "@/data/subnautica-2/co-op-guide.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const gameHref = "/subnautica-2";
const pageUrl = `${siteUrl}${gameHref}/co-op-guide`;

const metadataTitle =
  "Subnautica 2 Co-op Guide: Crossplay, Roles & Saves";
const metadataDescription =
  "Set up Subnautica 2 multiplayer, invite friends, convert saves, manage guest progression, share storage and coordinate vehicles and expeditions.";
const articleTitle =
  "How Do You Play Co-op in Subnautica 2?";
const articleDescription =
  "Host a world, manage guest progress and shared resources, coordinate exploration roles and prepare vehicles for group expeditions.";
const jsonLdDescription =
  "Multiplayer in Subnautica 2, including crossplay, hosting, save conversion, guest progression, team roles, storage, death recovery and vehicle logistics.";

const imageUrls = [
  `${siteUrl}/images/subnautica-2/subnautica-2-coop-crossplay-invite.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-coop-save-convert-menu.webp`,
  `${siteUrl}/images/subnautica-2/subnautica-2-dive-elevator-resource-transport.webp`,
];

const toc = [
  { id: "last-updated", label: "Prepare a multiplayer world" },
  { id: "coop-roles", label: "Roles" },
  { id: "phase-plan", label: "Phase plan" },
  { id: "new-guest-quick-start", label: "New guest" },
  { id: "platforms-crossplay", label: "Crossplay" },
  { id: "playable-characters", label: "Characters" },
  { id: "session-settings", label: "Session settings" },
  { id: "convert-solo-save", label: "Solo to co-op" },
  { id: "convert-back-single-player", label: "Back to solo" },
  { id: "share-save-host", label: "Share save" },
  { id: "host-save", label: "Host" },
  { id: "shared-vs-personal", label: "Shared vs personal" },
  { id: "dynamic-scaling", label: "Scaling" },
  { id: "storage-base-risk", label: "Storage risk" },
  { id: "death-items", label: "Death" },
  { id: "known-issues", label: "Known issues" },
  { id: "coop-vs-solo", label: "Solo vs co-op" },
  { id: "no-tether", label: "Tether" },
  { id: "vehicles", label: "Vehicles" },
  { id: "dive-elevator", label: "Dive Elevator" },
  { id: "creative-mode", label: "Creative" },
  { id: "related-guides", label: "Further exploration" },
  { id: "faq", label: "FAQ" },
];

const relatedLinks = [
  { href: "/subnautica-2", label: "Subnautica 2 Guide" },
  { href: "/subnautica-2/what-to-do-first", label: "What to Do First" },
  { href: "/subnautica-2/first-base-setup", label: "First Base Setup" },
  { href: "/subnautica-2/navigation-guide", label: "Navigation & Beacons" },
  { href: "/subnautica-2/tadpole-submarine", label: "Tadpole Submarine" },
  { href: "/subnautica-2/biomods-guide", label: "Biomods & Bioscanner" },
  { href: "/subnautica-2/frog-chassis", label: "Seafrog Chassis (FROG)" },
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
        alt: "Subnautica 2 co-op invite flow showing host world, platform friends, in-game friends, Friend Code, Steam, Epic, Windows Store and Xbox.",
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
        { "@type": "ListItem", position: 3, name: "Co-op Guide", item: pageUrl },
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
        { "@type": "Thing", name: "Co-op" },
        { "@type": "Thing", name: "Crossplay" },
        { "@type": "Thing", name: "Save Conversion" },
        { "@type": "Thing", name: "Guest Progress" },
        { "@type": "Thing", name: "Shared Storage" },
        { "@type": "Thing", name: "Dive Elevator" },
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
          name: "Do I need mods for Subnautica 2 co-op?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Subnautica 2 has native co-op support, so you do not need a multiplayer mod.",
          },
        },
        {
          "@type": "Question",
          name: "Can I switch a multiplayer save back to solo?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Use world or session options to convert the multiplayer world back to single player, then continue alone.",
          },
        },
        {
          "@type": "Question",
          name: "Can a friend host my save instead?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, if you deliberately share a copy of the save with a trusted teammate. Confirm the correct save location for your platform or storefront first.",
          },
        },
        {
          "@type": "Question",
          name: "Can a teammate recover my dropped items?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, if they can safely reach the death location. A teammate may be able to pick up dropped items, but the team should still regroup after recovery.",
          },
        },
        {
          "@type": "Question",
          name: "Does a new guest get my adaptations?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Treat DNA Adaptations and personal body upgrades as personal progression. A new guest should check their own survival setup first.",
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
          <CoopGuideContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
