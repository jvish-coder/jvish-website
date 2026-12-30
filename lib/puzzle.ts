export type PuzzleEdge = "flat" | "tab" | "blank";

export type PuzzleEdges = {
  top: PuzzleEdge;
  right: PuzzleEdge;
  bottom: PuzzleEdge;
  left: PuzzleEdge;
};

export const PUZZLE_COLORS = {
  coral: "#19B8A6",
  flame: "#F2481D",
  orange: "#FF8C42",
  peri: "#BFC5FF",
  yellow: "#ffef7d",
  ink: "#141414",
} as const;

export const PUZZLE_PAD = 40;
export const PUZZLE_SIZE = 100 + PUZZLE_PAD * 2;
export const PUZZLE_VIEWBOX = `-${PUZZLE_PAD} -${PUZZLE_PAD} ${PUZZLE_SIZE} ${PUZZLE_SIZE}`;

/** Share of a square board taken by one piece when two pieces lock on each axis. */
export const PUZZLE_PAIR_SIZE = `${(PUZZLE_SIZE / (PUZZLE_SIZE + 100)) * 100}%`;
/** Offset of the second piece when two pieces lock. */
export const PUZZLE_PAIR_OFFSET = `${(100 / (PUZZLE_SIZE + 100)) * 100}%`;

/** How far to pull the next piece left so neighbouring bodies meet. */
export function puzzleOverlap(piecePx: number) {
  return (piecePx * (PUZZLE_SIZE - 100)) / PUZZLE_SIZE;
}

const KNOB = 18;
const NECK = 34;
const INSET = 18;

function topEdge(kind: PuzzleEdge) {
  if (kind === "flat") return "L 100 0";
  const sign = kind === "tab" ? -1 : 1;
  const y = sign * INSET;
  const sweep = kind === "tab" ? 1 : 0;
  return `L ${NECK} 0 C ${NECK} ${sign * 8} ${50 - KNOB} ${sign * (INSET - 4)} ${50 - KNOB} ${y} A ${KNOB} ${KNOB} 0 1 ${sweep} ${50 + KNOB} ${y} C ${50 + KNOB} ${sign * (INSET - 4)} ${100 - NECK} ${sign * 8} ${100 - NECK} 0 L 100 0`;
}

function rightEdge(kind: PuzzleEdge) {
  if (kind === "flat") return "L 100 100";
  const sign = kind === "tab" ? 1 : -1;
  const x = 100 + sign * INSET;
  const sweep = kind === "tab" ? 1 : 0;
  return `L 100 ${NECK} C ${100 + sign * 8} ${NECK} ${100 + sign * (INSET - 4)} ${50 - KNOB} ${x} ${50 - KNOB} A ${KNOB} ${KNOB} 0 1 ${sweep} ${x} ${50 + KNOB} C ${100 + sign * (INSET - 4)} ${50 + KNOB} ${100 + sign * 8} ${100 - NECK} 100 ${100 - NECK} L 100 100`;
}

function bottomEdge(kind: PuzzleEdge) {
  if (kind === "flat") return "L 0 100";
  const sign = kind === "tab" ? 1 : -1;
  const y = 100 + sign * INSET;
  const sweep = kind === "tab" ? 1 : 0;
  return `L ${100 - NECK} 100 C ${100 - NECK} ${100 + sign * 8} ${50 + KNOB} ${100 + sign * (INSET - 4)} ${50 + KNOB} ${y} A ${KNOB} ${KNOB} 0 1 ${sweep} ${50 - KNOB} ${y} C ${50 - KNOB} ${100 + sign * (INSET - 4)} ${NECK} ${100 + sign * 8} ${NECK} 100 L 0 100`;
}

function leftEdge(kind: PuzzleEdge) {
  if (kind === "flat") return "L 0 0";
  const sign = kind === "tab" ? -1 : 1;
  const x = sign * INSET;
  const sweep = kind === "tab" ? 1 : 0;
  return `L 0 ${100 - NECK} C ${sign * 8} ${100 - NECK} ${sign * (INSET - 4)} ${50 + KNOB} ${x} ${50 + KNOB} A ${KNOB} ${KNOB} 0 1 ${sweep} ${x} ${50 - KNOB} C ${sign * (INSET - 4)} ${50 - KNOB} ${sign * 8} ${NECK} 0 ${NECK} L 0 0`;
}

export function puzzlePath(edges: PuzzleEdges) {
  return ["M 0 0", topEdge(edges.top), rightEdge(edges.right), bottomEdge(edges.bottom), leftEdge(edges.left), "Z"].join(" ");
}
