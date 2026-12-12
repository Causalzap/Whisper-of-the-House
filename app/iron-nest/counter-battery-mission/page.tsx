import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuideArticlePage from "@/components/guides/GuideArticlePage";
import GuideQuickAnswer from "@/components/guides/GuideQuickAnswer";

const title = "Iron Nest Counter-Battery: Mission 4 Completion Message";
const headline = "How Do You Know When Counter-Battery Is Complete in Iron Nest?";
const description = "Check the final teleprinter message in Iron Nest Mission 4, see the sector-clear screenshot and find the next campaign chapter after Counter-Battery.";
const url = "https://www.whisperofthehouse.com/iron-nest/counter-battery-mission";
const image = "/images/iron-nest/iron-nest-counter-battery-sector-clear.webp";
const imageUrl = new URL(image, url).href;
const updated = "2026-12-12";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title, description, url, type: "article", modifiedTime: updated,
    images: [{ url: imageUrl, alt: "Mission 4 sector-clear message on the teleprinter" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [imageUrl] },
};

const article = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline, description, image: [imageUrl], dateModified: updated,
  mainEntityOfPage: url,
  author: { "@type": "Organization", name: "Whisper of the House" },
};

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
        <GuideArticlePage
          title={headline}
          description={description}
          gameTitle="Iron Nest"
          gameHref="/iron-nest"
          breadcrumbBaseHref="/"
          breadcrumbBaseLabel="Home"
          updatedAt="December 12, 2026"
          toc={[
            { id: "counter-battery-completion", label: "Mission complete message" },
            { id: "campaign-order", label: "Campaign order" },
          ]}
        >
          <GuideQuickAnswer>
            <p>Mission 4 ends when the teleprinter reports <strong>sector clear</strong> and orders Iron Nest to stand down. If the countdown has stopped but you have no stand-down order, the mission is still in progress.</p>
          </GuideQuickAnswer>
          <h2 id="counter-battery-completion">Which Teleprinter Message Ends Mission 4?</h2>
          <p>Read the last message from Command at the bottom of the paper. The earlier status update still lists unfinished objectives. The final message confirms that all hostile assets have been destroyed, declares the sector clear and gives the stand-down order.</p>
          <figure className="my-8">
            <Image src={image} alt="Final sector-clear and stand-down message below an earlier status update on the Iron Nest teleprinter" width={1600} height={900} className="h-auto w-full rounded-xl" />
            <figcaption className="mt-3 text-sm text-slate-400">The highlighted lines at the bottom confirm completion of Counter-Battery.</figcaption>
          </figure>
          <h2 id="campaign-order">Which Mission Comes After Counter-Battery?</h2>
          <p>In the <Link href="/iron-nest#campaign-walkthroughs">campaign list</Link>, Counter-Battery sits between <Link href="/iron-nest/liberation-walkthrough">Mission 3, Liberation</Link>, and <Link href="/iron-nest/iron-road-walkthrough">Mission 5, Iron Road</Link>.</p>
        </GuideArticlePage>
      </main>
      <Footer />
    </>
  );
}
