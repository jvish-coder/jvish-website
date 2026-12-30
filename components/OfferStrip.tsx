import { PuzzlePiece } from "@/components/PuzzlePiece";
import { PUZZLE_COLORS, puzzleOverlap, type PuzzleEdges } from "@/lib/puzzle";

const offers = [
  {
    title: "Coordinate",
    detail: "Planning, vendors, logistics, run-of-show",
    color: PUZZLE_COLORS.yellow,
  },
  {
    title: "Fabricate",
    detail: "Booths, stages, backdrops built in our own workshop",
    color: PUZZLE_COLORS.flame,
  },
  {
    title: "Activate",
    detail: "Roadshows, launches, on-ground brand activations",
    color: PUZZLE_COLORS.coral,
  },
] as const;

const DESKTOP_PIECE = 280;
const MOBILE_PIECE = 250;

function horizontalEdges(index: number): PuzzleEdges {
  return {
    top: "flat",
    right: index === offers.length - 1 ? "flat" : "tab",
    bottom: "flat",
    left: index === 0 ? "flat" : "blank",
  };
}

function verticalEdges(index: number): PuzzleEdges {
  return {
    top: index === 0 ? "flat" : "blank",
    right: "flat",
    bottom: index === offers.length - 1 ? "flat" : "tab",
    left: "flat",
  };
}

function OfferPiece({
  title,
  detail,
  color,
  edges,
  size,
  padClass,
}: {
  title: string;
  detail: string;
  color: string;
  edges: PuzzleEdges;
  size: number;
  padClass: string;
}) {
  return (
    <div className="relative" style={{ width: size }}>
      <PuzzlePiece color={color} edges={edges} label={`${title}. ${detail}`} />
      <div
        className={`pointer-events-none absolute text-center text-ink ${padClass}`}
        style={{ left: "23%", top: "24%", width: "54%", height: "40%" }}
      >
        <p className="font-display text-xl font-extrabold tracking-[-0.04em] md:text-2xl">{title}</p>
        <p className="mt-1 text-xs font-medium leading-4">{detail}</p>
      </div>
    </div>
  );
}

export function OfferStrip() {
  const desktopOverlap = puzzleOverlap(DESKTOP_PIECE);
  const mobileOverlap = puzzleOverlap(MOBILE_PIECE);

  return (
    <section className="band-paper py-8 md:py-10" aria-label="Coordinate, fabricate, and activate">
      <div className="mx-auto hidden max-w-6xl items-start justify-center px-5 md:flex">
        {offers.map((offer, index) => (
          <div
            key={offer.title}
            className="relative"
            style={{ marginLeft: index === 0 ? 0 : -desktopOverlap, zIndex: index + 1 }}
          >
            <OfferPiece
              {...offer}
              edges={horizontalEdges(index)}
              size={DESKTOP_PIECE}
              padClass={index === 0 ? "pr-2" : "pl-8 pr-2"}
            />
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-xs flex-col items-center px-5 md:hidden">
        {offers.map((offer, index) => (
          <div
            key={offer.title}
            className="relative"
            style={{ marginTop: index === 0 ? 0 : -mobileOverlap, zIndex: index + 1 }}
          >
            <OfferPiece
              {...offer}
              edges={verticalEdges(index)}
              size={MOBILE_PIECE}
              padClass={index === 0 ? "pb-2" : "pt-5"}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
