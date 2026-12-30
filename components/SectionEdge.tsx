const FILLS = {
  paper: "#f7f5f0",
  yellow: "#ffef7d",
  peri: "#bfc5ff",
  periLight: "#e4e6ff",
  cream: "#f6f3ec",
  coral: "#19b8a6",
  orange: "#ff8c42",
} as const;

export type Band = keyof typeof FILLS;

function edgePath() {
  const width = 1440;
  const base = 26;
  const count = 10;
  const step = width / count;
  let d = `M0 40 L0 ${base}`;
  for (let i = 0; i < count; i += 1) {
    const mid = i * step + step / 2;
    const rise = i % 2 === 0 ? -16 : 12;
    d += ` L${mid - 18} ${base} C${mid - 18} ${base + rise}, ${mid + 18} ${base + rise}, ${mid + 18} ${base}`;
  }
  d += ` L${width} ${base} L${width} 40 Z`;
  return d;
}

const PATH = edgePath();

export function SectionEdge({ fill }: { fill: Band }) {
  return (
    <svg
      className="section-edge"
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATH} fill={FILLS[fill]} />
    </svg>
  );
}
