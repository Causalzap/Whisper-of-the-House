import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import SneaslerGuideContent from "@/data/pokemon-champions/incineroar-counter-pokemon-champions-doubles.mdx";

const siteUrl = "https://www.whisperofthehouse.com";
const pageUrl = `${siteUrl}/pokemon-champions/how-to-deal-with-sneasler-pokemon-champions-doubles`;

export const metadata: Metadata = {
  title:
    "How to Deal With Sneasler in Pokemon Champions Doubles | Unburden, Fake Out, and Counterplay",
  description:
    "Learn how to deal with Sneasler in Pokemon Champions Doubles with practical counterplay for Unburden, Fake Out, Dire Claw, and the item patterns that make Sneasler so hard to manage.",
  alternates: {
    canonical: pageUrl,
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
          name: "Pokemon Champions",
          item: `${siteUrl}/pokemon-champions`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "How to Deal With Sneasler in Pokemon Champions Doubles",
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
      headline: "How to Deal With Sneasler in Pokemon Champions Doubles",
      description:
        "A practical counterplay guide for dealing with Sneasler in Pokemon Champions Doubles, including Unburden timing, Fake Out pressure, Dire Claw status pressure, and the cleanest ways to stop Sneasler from taking over a game.",
      image: [
        `${siteUrl}/images/pokemon-champions/pokemon-champions-sneasler-stats-and-weaknesses.webp`,
        `${siteUrl}/images/pokemon-champions/pokemon-champions-sneasler-common-moves.webp`,
        `${siteUrl}/images/pokemon-champions/pokemon-champions-sneasler-utility-variant.webp`,
      ],
      inLanguage: "en",
      dateModified: "2026-04-15",
      about: [
        {
          "@type": "VideoGame",
          name: "Pokemon Champions",
        },
        {
          "@type": "Thing",
          name: "Doubles",
        },
        {
          "@type": "Thing",
          name: "Sneasler",
        },
        {
          "@type": "Thing",
          name: "Unburden",
        },
        {
          "@type": "Thing",
          name: "Fake Out",
        },
        {
          "@type": "Thing",
          name: "Dire Claw",
        },
        {
          "@type": "Thing",
          name: "Speed Control",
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <GuideArticlePage
          title="How to Deal With Sneasler in Pokemon Champions Doubles"
          description="Learn how to beat Sneasler’s Unburden, Fake Out, and Dire Claw pressure in Pokemon Champions Doubles, and which answers actually stop it from taking over speed control."
          gameTitle="Pokemon Champions"
          gameHref="/pokemon-champions"
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="April 15, 2026"
          toc={[
            { id: "why-incineroar-is-so-hard-to-deal-with", label: "Why Incineroar Is So Hard to Deal With" },
            { id: "what-incineroar-is-actually-trying-to-do", label: "What Incineroar Is Actually Trying to Do" },
            { id: "the-best-practical-counters-to-incineroar", label: "The Best Practical Counters to Incineroar" },
            { id: "how-to-handle-fake-out", label: "How to Handle Fake Out" },
            { id: "how-to-stop-parting-shot-from-winning-the-turn", label: "How to Stop Parting Shot From Winning the Turn" },
            { id: "why-bulky-incineroar-cores-are-so-annoying", label: "Why Bulky Incineroar Cores Are So Annoying" },
            { id: "when-you-should-attack-incineroar-and-when-you-should-not", label: "When You Should Attack Incineroar — and When You Should Not" },
            { id: "common-mistakes-players-make-into-incineroar", label: "Common Mistakes Players Make Into Incineroar" },
            { id: "quick-counter-table", label: "Quick Counter Table" },
            { id: "what-kinds-of-teams-handle-incineroar-best", label: "What Kinds of Teams Handle Incineroar Best" },
            { id: "final-thoughts", label: "Final thoughts" },
            { id: "faq", label: "FAQ" },
          ]}
          relatedLinks={[
            {
              href: "/pokemon-champions/how-to-counter-incineroar-pokemon-champions-doubles/",
              label: "How to Counter Incineroar in Pokemon Champions Doubles",
            },
            {
              href: "/pokemon-champions/how-to-beat-tailwind-pokemon-champions-doubles",
              label: "How to Beat Tailwind in Pokemon Champions Doubles",
            },
            {
              href: "/pokemon-champions/how-to-beat-trick-room-pokemon-champions-doubles/",
              label: "How to Beat Trick Room in Pokemon Champions Doubles",
            },
            {
              href: "/pokemon-champions",
              label: "Pokemon Champions Doubles Speed Control Guide",
            },
          ]}
        >
          <SneaslerGuideContent />
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}