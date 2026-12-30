import Link from "next/link";
import { AssembledPuzzle } from "@/components/AssembledPuzzle";
import { GutterPiece } from "@/components/GutterPiece";

const HERO_POSTER = "/videos/jvish-hero-poster-v3.jpg";

export function Hero() {
  return (
    <section className="relative overflow-x-clip band-paper pb-16 md:pb-0">
      <GutterPiece side="left" color="#19B8A6" rotate={-22} edges={{ top: "tab", right: "blank", bottom: "tab", left: "flat" }} />
      <GutterPiece side="right" color="#BFC5FF" rotate={18} edges={{ top: "blank", right: "flat", bottom: "tab", left: "tab" }} />
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-16 pt-8 md:grid-cols-[0.92fr_1.08fr] md:pb-16 md:pt-14">
        <div className="relative z-10">
          <p className="font-editorial text-xs font-bold uppercase tracking-[0.16em] text-muted md:tracking-[0.18em]">
            <span className="whitespace-nowrap">On{"\u2011"}ground activation</span>
            <span aria-hidden="true"> · </span>
            <span className="whitespace-nowrap">Ideation</span>
            <span aria-hidden="true"> · </span>
            <span className="whitespace-nowrap">Event management</span>
            <span aria-hidden="true"> · </span>
            <span className="whitespace-nowrap">Fabrication</span>
          </p>
          <h1 className="mt-5 max-w-xl font-display text-5xl font-extrabold leading-[0.92] tracking-[-0.05em] text-ink md:text-7xl">
            We piece it together. <span className="marker">In person.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted md:text-lg">
            Jvish is an on-ground activation company in Kuala Lumpur. We work directly with project owners and organisers, from the first idea to the last guest: we shape the concept, manage every detail, build your booths and stages in our own workshop, and run your activation on the ground, anywhere in Malaysia. Joey Ong and Jinny Liu lead every project themselves.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#enquiry" className="btn btn-flame">
              Brief the founders
            </Link>
            <Link href="/work" className="btn btn-yellow">
              See our work
            </Link>
          </div>
        </div>
        <AssembledPuzzle
          prioritySrc={HERO_POSTER}
          label="A finished puzzle of Jvish events, with Joey Ong and Jinny Liu in the centre piece"
          className="w-full"
        />
      </div>
    </section>
  );
}
