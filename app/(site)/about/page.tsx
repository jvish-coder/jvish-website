import { ClosingCta } from "@/components/ClosingCta";
import { FoundersSection } from "@/components/FoundersSection";
import { GutterPiece } from "@/components/GutterPiece";
import { JsonLd } from "@/components/JsonLd";
import { ProcessPuzzle } from "@/components/ProcessPuzzle";
import { SectionEdge } from "@/components/SectionEdge";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Jvish Sdn Bhd is a founder-led event management and brand activation agency in Kuala Lumpur. Joey Ong and Jinny Liu are on the ground at every event.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <section className="relative overflow-x-clip band-paper puzzle-texture">
        <GutterPiece side="right" color="#19B8A6" rotate={14} edges={{ top: "tab", right: "flat", bottom: "blank", left: "tab" }} />
        <div className="mx-auto max-w-6xl px-5 pb-6 pt-16">
          <p className="sticker" style={{ transform: "rotate(-2deg)" }}>About Jvish</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-6xl">
            Joey and Jinny piece every event together, <span className="marker">in person.</span>
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-ink">
            Jvish pieces strategy, logistics, and creativity together for roadshows, carnivals, and brand experiences. Joey Ong and Jinny Liu run every project personally. The company was founded in March 2021 and is based at Bandar Sri Damansara, Kuala Lumpur, with Malaysia-wide execution.
          </p>
        </div>
      </section>
      <FoundersSection />
      <section className="relative band-yellow puzzle-texture py-16">
        <SectionEdge fill="yellow" />
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-4xl font-extrabold tracking-[-0.04em]">From brief to build to live.</h2>
          <p className="mt-3 max-w-2xl text-ink">
            Discovery, Concept, Proposal, Build, Execution, Wrap-Up, and Debrief. Both founders stay accountable. After the event, a post-event summary and outcomes within 5 working days.
          </p>
          <div className="mt-8">
            <ProcessPuzzle />
          </div>
        </div>
      </section>
      <section className="relative band-peach puzzle-texture py-16">
        <SectionEdge fill="peach" />
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-4xl font-extrabold tracking-[-0.04em]">Malaysian market coverage</h2>
          <p className="mt-3 max-w-2xl text-ink">
            KL-based, Malaysia-wide. Delivery sites include Klang Valley malls, Dataran DBKL, Stadium Merdeka, and Merdeka 118.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {["Klang Valley", "1 Utama", "Dataran DBKL", "Stadium Merdeka", "Merdeka 118", "Nationwide Malaysia"].map((place, index) => (
              <li key={place} className={`sticker ${index % 2 === 0 ? "sticker-coral" : "sticker-peri"}`} style={{ transform: `rotate(${index % 2 === 0 ? -2 : 2}deg)` }}>
                {place}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ClosingCta />
    </>
  );
}
