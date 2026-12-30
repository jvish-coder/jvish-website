import Link from "next/link";
import { AssembledPuzzle } from "@/components/AssembledPuzzle";
import { GutterPiece } from "@/components/GutterPiece";

const HERO_POSTER = "/videos/jvish-hero-poster-v3.jpg";

const pieces = [
  {
    src: "/images/fitarch-walkathon-2026.jpg",
    alt: "FitArch Walkathon 2026 participants at Dataran DBKL",
  },
  {
    src: HERO_POSTER,
    alt: "Jvish crew building event sets, from empty halls to finished activations",
    videoSrc: {
      webm: "/videos/jvish-hero-loop-v3.webm",
      mp4: "/videos/jvish-hero-loop-v3.mp4",
    },
  },
  {
    src: "/images/ginvera-reset-movement-2026.jpg",
    alt: "Ginvera World Spa and Guardian Reset Movement activation",
  },
  {
    src: "/images/event-01.jpeg",
    alt: "EBENE Bio-Ray Healthcare CNY PR Launch at Sunway Velocity Mall",
  },
  {
    src: "/images/founders.jpeg",
    alt: "Joey Ong and Jinny Liu, co-founders of Jvish, on site at the Syahirah launch",
  },
  {
    src: "/images/ebene-sky-race-2026.jpg",
    alt: "EBENE finish-line zone at The IHH Sky Race 2026",
  },
  {
    src: "/images/event-02.jpeg",
    alt: "Goldbell Equipment forklift brand launch event produced by Jvish",
  },
  {
    src: "/images/event-03.jpg",
    alt: "Syahirah Malaysia PR launch and roadshow produced by Jvish",
  },
  {
    src: "/images/event-04.jpeg",
    alt: "BIMAGE Consulting exhibition booth fabricated and installed by Jvish",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-x-clip band-paper puzzle-texture pb-16 md:pb-0">
      <GutterPiece side="left" color="#F79A86" rotate={-22} edges={{ top: "tab", right: "blank", bottom: "tab", left: "flat" }} />
      <GutterPiece side="right" color="#BFC5FF" rotate={18} edges={{ top: "blank", right: "flat", bottom: "tab", left: "tab" }} />
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-16 pt-8 md:grid-cols-[0.92fr_1.08fr] md:pb-16 md:pt-14">
        <div className="relative z-10">
          <p className="font-editorial text-xs font-bold uppercase tracking-[0.22em] text-muted">
            Kuala Lumpur · Malaysia-wide
          </p>
          <h1 className="mt-5 max-w-xl font-display text-5xl font-extrabold leading-[0.92] tracking-[-0.05em] text-ink md:text-7xl">
            We piece it together. <span className="marker">In person.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted md:text-lg">
            Jvish is an event management and brand activation agency in Kuala Lumpur that builds booths and stages in its own workshop. Joey Ong and Jinny Liu piece strategy, logistics, and creativity together and run your event on the ground, anywhere in Malaysia.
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
          pieces={pieces}
          cols={3}
          prioritySrc={HERO_POSTER}
          label="A finished puzzle of Jvish events, with Joey Ong and Jinny Liu in the centre piece"
          className="w-full"
        />
      </div>
    </section>
  );
}
