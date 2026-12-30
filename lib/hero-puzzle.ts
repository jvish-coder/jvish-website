export type HeroPiece = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  alt: string;
  src?: string;
  color?: string;
  video?: boolean;
  lift?: boolean;
  imageAnchor?: string;
};

export const HERO_VIEWBOX = "-40 -36 830 620";

export const HERO_PIECES: HeroPiece[] = [
  { id: "fitarch", x: 52, y: 48, w: 198, h: 130, src: "/images/fitarch-walkathon-2026.jpg", alt: "FitArch Walkathon 2026 participants at Dataran DBKL" },
  { id: "video", x: 250, y: 26, w: 214, h: 152, src: "/videos/jvish-hero-poster-v3.jpg", alt: "Jvish crew building event sets, from empty halls to finished activations", video: true },
  { id: "ginvera", x: 464, y: 42, w: 186, h: 136, src: "/images/ginvera-reset-movement-2026.jpg", alt: "Ginvera World Spa and Guardian Reset Movement activation" },
  { id: "coral", x: 16, y: 178, w: 74, h: 172, color: "#19B8A6", alt: "" },
  { id: "ebene", x: 90, y: 178, w: 160, h: 172, src: "/images/event-01.jpeg", alt: "EBENE Bio-Ray Healthcare CNY PR Launch at Sunway Velocity Mall" },
  { id: "founders", x: 250, y: 178, w: 276, h: 220, src: "/images/founders.jpeg", alt: "Joey Ong and Jinny Liu, co-founders of Jvish", imageAnchor: "xMidYMid slice" },
  { id: "skyrace", x: 526, y: 178, w: 148, h: 172, src: "/images/ebene-sky-race-2026.jpg", alt: "EBENE finish-line zone at The IHH Sky Race 2026" },
  { id: "peri", x: 674, y: 200, w: 62, h: 128, color: "#BFC5FF", alt: "" },
  { id: "goldbell", x: 52, y: 350, w: 198, h: 146, src: "/images/event-02.jpeg", alt: "Goldbell Equipment forklift brand launch event produced by Jvish" },
  { id: "syahirah", x: 250, y: 398, w: 276, h: 122, src: "/images/event-03.jpg", alt: "Syahirah Malaysia PR launch and roadshow produced by Jvish" },
  { id: "bimage", x: 526, y: 350, w: 184, h: 154, src: "/images/event-04.jpeg", alt: "BIMAGE Consulting exhibition booth fabricated and installed by Jvish", lift: true },
];

type Side = "top" | "right" | "bottom" | "left";

type Point = { x: number; y: number };

type Cmd =
  | { t: "L"; x: number; y: number }
  | { t: "C"; c1x: number; c1y: number; c2x: number; c2y: number; x: number; y: number }
  | { t: "A"; r: number; sweep: 0 | 1; x: number; y: number };

type Segment = {
  start: number;
  end: number;
  cmds?: Cmd[];
  reverse?: Cmd[];
};

function round(value: number) {
  return Number(value.toFixed(2));
}

function hash(text: string) {
  let value = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    value ^= text.charCodeAt(i);
    value = Math.imul(value, 16777619);
  }
  return (value >>> 0) / 4294967296;
}

function emit(cmds: Cmd[]) {
  return cmds
    .map((cmd) => {
      if (cmd.t === "L") return `L ${round(cmd.x)} ${round(cmd.y)}`;
      if (cmd.t === "A") return `A ${round(cmd.r)} ${round(cmd.r)} 0 0 ${cmd.sweep} ${round(cmd.x)} ${round(cmd.y)}`;
      return `C ${round(cmd.c1x)} ${round(cmd.c1y)} ${round(cmd.c2x)} ${round(cmd.c2y)} ${round(cmd.x)} ${round(cmd.y)}`;
    })
    .join(" ");
}

function reverseCmds(cmds: Cmd[], start: Point) {
  const points = [start, ...cmds.map((cmd) => ({ x: cmd.x, y: cmd.y }))];
  const reversed: Cmd[] = [{ t: "L", x: points[points.length - 1].x, y: points[points.length - 1].y }];
  for (let i = cmds.length - 1; i >= 0; i -= 1) {
    const cmd = cmds[i];
    const prev = points[i];
    if (cmd.t === "L") reversed.push({ t: "L", x: prev.x, y: prev.y });
    else if (cmd.t === "A") reversed.push({ t: "A", r: cmd.r, sweep: cmd.sweep === 1 ? 0 : 1, x: prev.x, y: prev.y });
    else reversed.push({ t: "C", c1x: cmd.c2x, c1y: cmd.c2y, c2x: cmd.c1x, c2y: cmd.c1y, x: prev.x, y: prev.y });
  }
  return reversed;
}

/** Classic knob along the edge. flip 1 sends the head toward the positive perpendicular of travel. */
function knob(x1: number, y1: number, x2: number, y2: number, flip: number, shift: number) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy * flip;
  const py = ux * flip;
  const radius = Math.max(10, Math.min(16.5, len * 0.105));
  const neck = radius * 0.82;
  const reach = neck + radius * 0.2;
  const maxShift = Math.max(0, len / 2 - reach - 10);
  const mid = len / 2 + Math.max(-maxShift, Math.min(maxShift, shift));
  const at = (along: number, perp: number): Point => ({
    x: x1 + ux * along + px * perp,
    y: y1 + uy * along + py * perp,
  });
  const start = at(mid - reach, 0);
  const end = at(mid + reach, 0);
  const arcStart = at(mid - radius, radius);
  const arcEnd = at(mid + radius, radius);
  const neckCtrl = radius * 0.46;
  const bendCtrl = radius * 0.64;
  // Semicircle bulging toward +perp. Sweep follows the travel direction and tab side.
  const sweep: 0 | 1 = flip > 0 ? 0 : 1;
  const cmds: Cmd[] = [
    { t: "L", x: start.x, y: start.y },
    {
      t: "C",
      c1x: at(mid - reach, neckCtrl).x,
      c1y: at(mid - reach, neckCtrl).y,
      c2x: at(mid - radius, bendCtrl).x,
      c2y: at(mid - radius, bendCtrl).y,
      x: arcStart.x,
      y: arcStart.y,
    },
    { t: "A", r: radius, sweep, x: arcEnd.x, y: arcEnd.y },
    {
      t: "C",
      c1x: at(mid + radius, bendCtrl).x,
      c1y: at(mid + radius, bendCtrl).y,
      c2x: at(mid + reach, neckCtrl).x,
      c2y: at(mid + reach, neckCtrl).y,
      x: end.x,
      y: end.y,
    },
  ];
  return { cmds, reverse: reverseCmds(cmds, { x: x1, y: y1 }), start, end };
}

function overlap(a0: number, a1: number, b0: number, b1: number) {
  const start = Math.max(a0, b0);
  const end = Math.min(a1, b1);
  return end - start > 36 ? { start, end } : null;
}

function sideLine(piece: HeroPiece, side: Side) {
  if (side === "top") return { x1: piece.x, y1: piece.y, x2: piece.x + piece.w, y2: piece.y, horizontal: true };
  if (side === "bottom") return { x1: piece.x + piece.w, y1: piece.y + piece.h, x2: piece.x, y2: piece.y + piece.h, horizontal: true };
  if (side === "right") return { x1: piece.x + piece.w, y1: piece.y, x2: piece.x + piece.w, y2: piece.y + piece.h, horizontal: false };
  return { x1: piece.x, y1: piece.y + piece.h, x2: piece.x, y2: piece.y, horizontal: false };
}

function seamShift(key: string, len: number) {
  return (hash(key) - 0.5) * Math.min(18, len * 0.12);
}

/** Canonical flip: +1 points down on a horizontal seam and left on a vertical seam. Founders keep outward tabs so faces stay clear. */
function seamFlip(piece: HeroPiece, other: HeroPiece, side: Side) {
  const founders = piece.id === "founders" ? piece : other.id === "founders" ? other : null;
  if (founders) {
    if (side === "top" || side === "bottom") {
      const foundersIsUpper = founders.y < (founders === piece ? other.y : piece.y);
      return foundersIsUpper ? 1 : -1;
    }
    const foundersIsLeft = founders.x < (founders === piece ? other.x : piece.x);
    return foundersIsLeft ? -1 : 1;
  }
  const key = [piece.id, other.id].sort().join(":");
  return hash(key) > 0.5 ? 1 : -1;
}

function segmentsFor(piece: HeroPiece, side: Side, pieces: HeroPiece[]): Segment[] {
  const line = sideLine(piece, side);
  const axis0 = line.horizontal ? Math.min(line.x1, line.x2) : Math.min(line.y1, line.y2);
  const axis1 = line.horizontal ? Math.max(line.x1, line.x2) : Math.max(line.y1, line.y2);
  const found: Segment[] = [];

  for (const other of pieces) {
    if (other.id === piece.id) continue;
    let hit: { start: number; end: number } | null = null;
    if (side === "top" && Math.abs(other.y + other.h - piece.y) < 0.5) {
      hit = overlap(piece.x, piece.x + piece.w, other.x, other.x + other.w);
    } else if (side === "bottom" && Math.abs(other.y - (piece.y + piece.h)) < 0.5) {
      hit = overlap(piece.x, piece.x + piece.w, other.x, other.x + other.w);
    } else if (side === "left" && Math.abs(other.x + other.w - piece.x) < 0.5) {
      hit = overlap(piece.y, piece.y + piece.h, other.y, other.y + other.h);
    } else if (side === "right" && Math.abs(other.x - (piece.x + piece.w)) < 0.5) {
      hit = overlap(piece.y, piece.y + piece.h, other.y, other.y + other.h);
    }
    if (!hit) continue;
    const horizontal = side === "top" || side === "bottom";
    const x1 = horizontal ? hit.start : side === "left" ? piece.x : piece.x + piece.w;
    const y1 = horizontal ? (side === "top" ? piece.y : piece.y + piece.h) : hit.start;
    const x2 = horizontal ? hit.end : x1;
    const y2 = horizontal ? y1 : hit.end;
    const flip = seamFlip(piece, other, side);
    const curve = knob(x1, y1, x2, y2, flip, seamShift(`${Math.round(x1)}:${Math.round(y1)}:${Math.round(x2)}:${Math.round(y2)}`, hit.end - hit.start));
    found.push({ start: hit.start, end: hit.end, cmds: curve.cmds, reverse: curve.reverse });
  }

  found.sort((a, b) => a.start - b.start);
  const filled: Segment[] = [];
  let cursor = axis0;
  const pushOuter = (start: number, end: number) => {
    if (end - start < 10) return;
    if (end - start < 58) {
      filled.push({ start, end });
      return;
    }
    const horizontal = side === "top" || side === "bottom";
    const x1 = horizontal ? start : side === "left" ? piece.x : piece.x + piece.w;
    const y1 = horizontal ? (side === "top" ? piece.y : piece.y + piece.h) : start;
    const x2 = horizontal ? end : x1;
    const y2 = horizontal ? y1 : end;
    const outward = side === "top" || side === "left" ? -1 : 1;
    const tabOut = hash(`${piece.id}:${side}:${Math.round(start)}`) > 0.38;
    const curve = knob(x1, y1, x2, y2, tabOut ? outward : -outward, seamShift(`${piece.id}:${side}`, end - start));
    filled.push({ start, end, cmds: curve.cmds, reverse: curve.reverse });
  };

  for (const segment of found) {
    pushOuter(cursor, segment.start);
    filled.push(segment);
    cursor = segment.end;
  }
  pushOuter(cursor, axis1);

  const walkingForward = side === "top" || side === "right";
  return walkingForward ? filled : filled.slice().reverse();
}

export function heroPiecePath(piece: HeroPiece, pieces: HeroPiece[]) {
  const parts = [`M ${round(piece.x)} ${round(piece.y)}`];
  (["top", "right", "bottom", "left"] as Side[]).forEach((side) => {
    const line = sideLine(piece, side);
    const segments = segmentsFor(piece, side, pieces);
    const walkingForward = side === "top" || side === "right";
    for (const segment of segments) {
      const horizontal = side === "top" || side === "bottom";
      const enter = walkingForward ? segment.start : segment.end;
      const leave = walkingForward ? segment.end : segment.start;
      const enterX = horizontal ? enter : line.x1;
      const enterY = horizontal ? line.y1 : enter;
      const leaveX = horizontal ? leave : line.x1;
      const leaveY = horizontal ? line.y1 : leave;
      parts.push(`L ${round(enterX)} ${round(enterY)}`);
      if (segment.cmds && segment.reverse) parts.push(emit(walkingForward ? segment.cmds : segment.reverse));
      parts.push(`L ${round(leaveX)} ${round(leaveY)}`);
    }
    parts.push(`L ${round(line.x2)} ${round(line.y2)}`);
  });
  parts.push("Z");
  return parts.join(" ");
}
