import { ClosingCta } from "@/components/ClosingCta";
import { FoundersSection } from "@/components/FoundersSection";
import { JsonLd } from "@/components/JsonLd";
import { ProcessPuzzle } from "@/components/ProcessPuzzle";
import { PuzzlePiece } from "@/components/PuzzlePiece";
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
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-12 top-8 hidden w-32 md:block">
          <PuzzlePiece color="#F79A86" rotate={14} edges={{ top: "tab", right: "flat", bottom: "blank", left: "tab" }} />
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-6 pt-16">
          <p className="font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink/55">About Jvish</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] md:text-6xl">
            Joey and Jinny piece every event together, in person.
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-muted">
            Jvish pieces strategy, logistics, and creativity together for roadshows, carnivals, and brand experiences. Joey Ong and Jinny Liu run every project personally. The company was founded in March 2021 and is based at Bandar Sri Damansara, Kuala Lumpur, with Malaysia-wide execution.
          </p>
        </div>
      </section>
      <FoundersSection />
      <section className="bg-paper py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-4xl font-extrabold tracking-[-0.04em]">From brief to build to live.</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Discovery, Concept, Proposal, Build, Execution, Wrap-Up, and Debrief. Both founders stay accountable. After the event, a post-event summary and outcomes within 5 working days.
          </p>
          <div className="mt-8">
            <ProcessPuzzle />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-4xl font-extrabold tracking-[-0.04em]">Malaysian market coverage</h2>
        <p className="mt-3 max-w-2xl text-muted">
          KL-based, Malaysia-wide. Delivery sites include Klang Valley malls, Dataran DBKL, Stadium Merdeka, and Merdeka 118.
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {["Klang Valley", "1 Utama", "Dataran DBKL", "Stadium Merdeka", "Merdeka 118", "Nationwide Malaysia"].map((place) => (
            <li key={place} className="font-editorial text-sm font-semibold text-ink">
              {place}
            </li>
          ))}
        </ul>
      </section>
      <ClosingCta />
    </>
  );
}
