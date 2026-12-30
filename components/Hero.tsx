import Link from "next/link";
import { PuzzleLoop } from "@/components/PuzzleLoop";
import { PuzzlePiece } from "@/components/PuzzlePiece";
import { PUZZLE_PAIR_OFFSET, PUZZLE_PAIR_SIZE } from "@/lib/puzzle";

const pieces = [
  {
    src: "/images/founders.jpeg",
    alt: "Joey Ong and Jinny Liu, co-founders of Jvish, on site at the Syahirah launch",
    edges: { top: "tab", right: "tab", bottom: "tab", left: "blank" } as const,
    left: "0%",
    top: "0%",
    delay: "0ms",
    dx: "-42px",
    dy: "28px",
    from: "-12deg",
  },
  {
    src: "/videos/jvish-hero-poster-v3.jpg",
    alt: "Jvish crew building event sets, from empty halls to finished activations",
    edges: { top: "blank", right: "tab", bottom: "tab", left: "blank" } as const,
    left: PUZZLE_PAIR_OFFSET,
    top: "0%",
    delay: "140ms",
    dx: "46px",
    dy: "-22px",
    from: "10deg",
    video: true,
  },
  {
    src: "/images/ginvera-reset-movement-2026.jpg",
    alt: "Ginvera World Spa and Guardian Reset Movement activation",
    edges: { top: "blank", right: "tab", bottom: "blank", left: "tab" } as const,
    left: "0%",
    top: PUZZLE_PAIR_OFFSET,
    delay: "260ms",
    dx: "-28px",
    dy: "38px",
    from: "8deg",
  },
  {
    src: "/images/ebene-sky-race-2026.jpg",
    alt: "EBENE finish-line zone at The IHH Sky Race 2026",
    edges: { top: "blank", right: "blank", bottom: "tab", left: "blank" } as const,
    left: PUZZLE_PAIR_OFFSET,
    top: PUZZLE_PAIR_OFFSET,
    delay: "380ms",
    dx: "32px",
    dy: "30px",
    from: "-9deg",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper pb-20 md:pb-0">
      <div className="pointer-events-none absolute -left-16 top-20 hidden w-40 md:block md:w-52">
        <PuzzlePiece color="#F79A86" rotate={-22} edges={{ top: "tab", right: "blank", bottom: "tab", left: "flat" }} />
      </div>
      <div className="pointer-events-none absolute -right-16 bottom-6 hidden w-40 md:block md:-right-20 md:bottom-10 md:w-60">
        <PuzzlePiece color="#BFC5FF" rotate={18} edges={{ top: "blank", right: "flat", bottom: "tab", left: "tab" }} />
      </div>
      <div className="mx-auto grid max-w-6xl items-center gap-4 px-5 pb-16 pt-8 md:grid-cols-[0.92fr_1.08fr] md:gap-8 md:pb-16 md:pt-14">
        <div className="relative z-10">
          <p className="font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink/55">
            Kuala Lumpur · Malaysia-wide
          </p>
          <h1 className="mt-5 max-w-xl font-display text-5xl font-extrabold leading-[0.92] tracking-[-0.05em] text-ink md:text-7xl">
            We piece it together. <span className="marker">In person.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted md:text-lg">
            Jvish is an event management and brand activation agency in Kuala Lumpur that builds booths and stages in its own workshop. Joey Ong and Jinny Liu piece strategy, logistics, and creativity together and run your event on the ground, anywhere in Malaysia.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#enquiry"
              className="bg-ink px-5 py-3 font-editorial text-sm font-bold text-white"
            >
              Brief the founders
            </Link>
            <Link
              href="/work"
              className="border border-ink/20 px-5 py-3 font-editorial text-sm font-bold text-ink"
            >
              See our work
            </Link>
          </div>
        </div>
        <div className="relative mx-auto mb-8 aspect-square w-full max-w-[248px] -rotate-3 overflow-visible sm:max-w-[420px] md:mb-0 md:max-w-[640px]">
          {pieces.map((piece) => (
            <div
              key={piece.src}
              className="slot-piece absolute"
              style={{
                left: piece.left,
                top: piece.top,
                width: PUZZLE_PAIR_SIZE,
                animationDelay: piece.delay,
                ["--dx" as string]: piece.dx,
                ["--dy" as string]: piece.dy,
                ["--from-rotate" as string]: piece.from,
                ["--to-rotate" as string]: "0deg",
              }}
            >
              {"video" in piece && piece.video ? (
                <PuzzleLoop edges={piece.edges} poster={piece.src} label={piece.alt} />
              ) : (
                <PuzzlePiece
                  imageSrc={piece.src}
                  imageAlt={piece.alt}
                  edges={piece.edges}
                  seam
                  className="block h-auto w-full"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
