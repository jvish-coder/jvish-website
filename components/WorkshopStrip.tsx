import { SectionEdge } from "@/components/SectionEdge";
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
    <section className="relative band-yellow puzzle-texture py-20">
      <SectionEdge fill="yellow" />
      <div className="mx-auto max-w-6xl px-5">
        <p className="sticker sticker-coral" style={{ transform: "rotate(-2deg)" }}>
          Built in our own workshop
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-4xl font-extrabold tracking-[-0.04em] md:text-5xl">
          The team fabricates, prints, wires, and loads — then runs it <span className="marker">on site.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-ink">
          Jvish plans, fabricates, and executes under one roof. Booth structures, signage, stage sets, and branded installations are built by the same team that shows up on the ground.
        </p>
      </div>
      <div className="mt-10 flex gap-3 overflow-x-auto px-5 pb-2 md:grid md:grid-cols-5 md:overflow-visible">
        {shots.map((shot, index) => (
          <figure key={shot.src} className="group relative min-w-[70%] md:min-w-0">
            <div className="relative aspect-[3/4] overflow-hidden border-2 border-ink" style={{ boxShadow: `6px 6px 0 ${colors[index]}` }}>
              <SiteImage
                src={shot.src}
                alt={shot.alt}
                fill
                className="photo-zoom object-cover"
                sizes="(max-width: 768px) 70vw, 20vw"
                preload
              />
            </div>
            <figcaption className="mt-3 font-editorial text-sm font-semibold text-ink">{shot.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
