import { PuzzlePiece } from "@/components/PuzzlePiece";
import { SiteImage } from "@/components/SiteImage";
import { PUZZLE_COLORS } from "@/lib/puzzle";

const shots = [
  {
    src: "/images/bts-3.jpg",
    alt: "Jvish workshop with a BIMAGE booth counter and printed signage in progress",
    label: "Workshop fabrication",
  },
  {
    src: "/images/bts-4.jpg",
    alt: "Jvish team fabricating branded structures in the workshop",
    label: "Workshop build",
  },
  {
    src: "/images/bts-1.jpg",
    alt: "Jvish team installing the Syahirah Aura On activation on site",
    label: "On-site install",
  },
  {
    src: "/images/bts-2.jpg",
    alt: "BIMAGE exhibition booth being installed on site",
    label: "Booth install",
  },
  {
    src: "/images/bts-5.jpeg",
    alt: "Jvish team installing a Comvita activation in a mall",
    label: "Mall install",
  },
];

const colors = [PUZZLE_COLORS.coral, PUZZLE_COLORS.orange, PUZZLE_COLORS.peri, PUZZLE_COLORS.flame, PUZZLE_COLORS.yellow];

export function WorkshopStrip() {
  return (
    <section className="relative overflow-hidden bg-paper py-20">
      <div className="pointer-events-none absolute -right-12 -top-6 w-28 xl:-left-12 xl:right-auto xl:top-8">
        <PuzzlePiece color="#ffef7d" rotate={-20} edges={{ top: "tab", right: "blank", bottom: "tab", left: "flat" }} />
      </div>
      <div className="mx-auto max-w-6xl px-5">
        <p className="font-editorial text-xs font-bold uppercase tracking-[0.22em] text-ink/55">
          Built in our own workshop
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">
          The team fabricates, prints, wires, and loads — then runs it on site.
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Jvish plans, fabricates, and executes under one roof. Booth structures, signage, stage sets, and branded installations are built by the same team that shows up on the ground.
        </p>
      </div>
      <div className="mt-10 flex gap-3 overflow-x-auto px-5 pb-2 md:grid md:grid-cols-5 md:overflow-visible">
        {shots.map((shot, index) => (
          <figure key={shot.src} className="group relative min-w-[70%] md:min-w-0">
            <div className="relative aspect-[3/4] overflow-hidden">
              <SiteImage
                src={shot.src}
                alt={shot.alt}
                fill
                className="photo-zoom object-cover"
                sizes="(max-width: 768px) 70vw, 20vw"
                preload
              />
            </div>
            <div className="pointer-events-none absolute -right-2 -top-3 w-12">
              <PuzzlePiece color={colors[index]} rotate={index % 2 === 0 ? 14 : -10} />
            </div>
            <figcaption className="mt-3 font-editorial text-sm font-semibold text-muted">{shot.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
