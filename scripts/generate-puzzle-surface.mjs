import { writeFileSync } from "node:fs";

const COLS = 6;
const ROWS = 4;
const WIDTH = 720;
const HEIGHT = 480;

// Same-hue strokes at about 5% contrast against each section colour.
const TONES = {
  paper: "#f1efeb",
  yellow: "#f9ea7a",
  peri: "#bbc0f9",
  peach: "#f9d3c7",
  coral: "#18b3a2",
  orange: "#f98940",
};

function mulberry32(seed) {
  return function rand() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(20261230);

function stops(count, total) {
  const weights = Array.from({ length: count }, () => 0.68 + rand() * 0.7);
  const sum = weights.reduce((a, b) => a + b, 0);
  const edges = [0];
  let cursor = 0;
  for (const weight of weights) {
    cursor += (weight / sum) * total;
    edges.push(cursor);
  }
  edges[edges.length - 1] = total;
  return edges;
}

const xs = stops(COLS, WIDTH);
const ys = stops(ROWS, HEIGHT);

function seamSpec(index, span, count) {
  const wrapped = index % count;
  const flip = (wrapped + span * 3) % 2 === 0 ? 1 : -1;
  const size = 13 + ((wrapped * 2 + span) % 4) * 1.7;
  const shift = ((wrapped * 5 + span * 2) % 7) - 3;
  return { flip, size, shift };
}

function knob(x1, y1, x2, y2, flip, size, shift) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy * flip;
  const py = ux * flip;
  const radius = Math.min(size, len * 0.16);
  const reach = radius * 1.05;
  const maxShift = Math.max(0, len / 2 - reach - 8);
  const mid = len / 2 + Math.max(-maxShift, Math.min(maxShift, shift));
  const at = (along, perp) => ({
    x: x1 + ux * along + px * perp,
    y: y1 + uy * along + py * perp,
  });
  const start = at(mid - reach, 0);
  const end = at(mid + reach, 0);
  const arcStart = at(mid - radius, radius);
  const arcEnd = at(mid + radius, radius);
  const c1 = at(mid - reach, radius * 0.46);
  const c2 = at(mid - radius, radius * 0.64);
  const c3 = at(mid + radius, radius * 0.64);
  const c4 = at(mid + reach, radius * 0.46);
  const sweep = flip > 0 ? 0 : 1;
  const n = (value) => value.toFixed(2);
  return [
    `L ${n(start.x)} ${n(start.y)}`,
    `C ${n(c1.x)} ${n(c1.y)} ${n(c2.x)} ${n(c2.y)} ${n(arcStart.x)} ${n(arcStart.y)}`,
    `A ${n(radius)} ${n(radius)} 0 0 ${sweep} ${n(arcEnd.x)} ${n(arcEnd.y)}`,
    `C ${n(c3.x)} ${n(c3.y)} ${n(c4.x)} ${n(c4.y)} ${n(end.x)} ${n(end.y)}`,
  ].join(" ");
}

const paths = [];

for (let row = 0; row <= ROWS; row += 1) {
  const y = ys[row % ROWS] + (row === ROWS ? HEIGHT : 0);
  let d = `M 0 ${y.toFixed(2)}`;
  for (let col = 0; col < COLS; col += 1) {
    const spec = seamSpec(row, col, ROWS);
    d += ` ${knob(xs[col], y, xs[col + 1], y, spec.flip, spec.size, spec.shift)} L ${xs[col + 1].toFixed(2)} ${y.toFixed(2)}`;
  }
  paths.push(d);
}

for (let col = 0; col <= COLS; col += 1) {
  const x = xs[col % COLS] + (col === COLS ? WIDTH : 0);
  let d = `M ${x.toFixed(2)} 0`;
  for (let row = 0; row < ROWS; row += 1) {
    const spec = seamSpec(col, row + 1, COLS);
    d += ` ${knob(x, ys[row], x, ys[row + 1], spec.flip, spec.size, spec.shift)} L ${x.toFixed(2)} ${ys[row + 1].toFixed(2)}`;
  }
  paths.push(d);
}

const wrapped = [];
for (const d of paths) {
  wrapped.push(`<path d="${d}"/>`);
  wrapped.push(`<path d="${d}" transform="translate(${WIDTH} 0)"/>`);
  wrapped.push(`<path d="${d}" transform="translate(${-WIDTH} 0)"/>`);
  wrapped.push(`<path d="${d}" transform="translate(0 ${HEIGHT})"/>`);
  wrapped.push(`<path d="${d}" transform="translate(0 ${-HEIGHT})"/>`);
}

for (const [name, stroke] of Object.entries(TONES)) {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" fill="none">
  <g fill="none" stroke="${stroke}" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round">
    ${wrapped.join("\n    ")}
  </g>
</svg>
`;
  writeFileSync(new URL(`../public/images/puzzle-${name}.svg`, import.meta.url), svg);
}

console.log("wrote tone-on-tone puzzle tiles", paths.length, "seams");
console.log("cols", xs.map((n) => n.toFixed(1)).join(" "));
console.log("rows", ys.map((n) => n.toFixed(1)).join(" "));
