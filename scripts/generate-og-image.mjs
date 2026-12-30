import { mkdir, writeFile, access } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fontDir = path.join(root, "scripts", ".og-fonts");
const outPath = path.join(root, "public", "images", "og-jvish-2026.jpg");

const WIDTH = 1200;
const HEIGHT = 630;
const PAPER = "#FAF8F3";
const INK = "#141414";
const MUTED = "#5C5C5C";
const PAD = 22;
const VIEW = 100 + PAD * 2;

const COLORS = {
  coral: "#19B8A6",
  flame: "#F2481D",
  orange: "#FF8C42",
  peri: "#BFC5FF",
  yellow: "#FFEF7D",
};

const FONTS = [
  {
    file: "Montserrat-ExtraBold.ttf",
    url: "https://github.com/JulietaUla/Montserrat/raw/master/fonts/ttf/Montserrat-ExtraBold.ttf",
  },
  {
    file: "Montserrat-SemiBold.ttf",
    url: "https://github.com/JulietaUla/Montserrat/raw/master/fonts/ttf/Montserrat-SemiBold.ttf",
  },
];

const KNOB = 18;
const NECK = 34;
const INSET = 18;

function topEdge(kind) {
  if (kind === "flat") return "L 100 0";
  const sign = kind === "tab" ? -1 : 1;
  const y = sign * INSET;
  const sweep = kind === "tab" ? 1 : 0;
  return `L ${NECK} 0 C ${NECK} ${sign * 8} ${50 - KNOB} ${sign * (INSET - 4)} ${50 - KNOB} ${y} A ${KNOB} ${KNOB} 0 1 ${sweep} ${50 + KNOB} ${y} C ${50 + KNOB} ${sign * (INSET - 4)} ${100 - NECK} ${sign * 8} ${100 - NECK} 0 L 100 0`;
}

function rightEdge(kind) {
  if (kind === "flat") return "L 100 100";
  const sign = kind === "tab" ? 1 : -1;
  const x = 100 + sign * INSET;
  const sweep = kind === "tab" ? 1 : 0;
  return `L 100 ${NECK} C ${100 + sign * 8} ${NECK} ${100 + sign * (INSET - 4)} ${50 - KNOB} ${x} ${50 - KNOB} A ${KNOB} ${KNOB} 0 1 ${sweep} ${x} ${50 + KNOB} C ${100 + sign * (INSET - 4)} ${50 + KNOB} ${100 + sign * 8} ${100 - NECK} 100 ${100 - NECK} L 100 100`;
}

function bottomEdge(kind) {
  if (kind === "flat") return "L 0 100";
  const sign = kind === "tab" ? 1 : -1;
  const y = 100 + sign * INSET;
  const sweep = kind === "tab" ? 1 : 0;
  return `L ${100 - NECK} 100 C ${100 - NECK} ${100 + sign * 8} ${50 + KNOB} ${100 + sign * (INSET - 4)} ${50 + KNOB} ${y} A ${KNOB} ${KNOB} 0 1 ${sweep} ${50 - KNOB} ${y} C ${50 - KNOB} ${100 + sign * (INSET - 4)} ${NECK} ${100 + sign * 8} ${NECK} 100 L 0 100`;
}

function leftEdge(kind) {
  if (kind === "flat") return "L 0 0";
  const sign = kind === "tab" ? -1 : 1;
  const x = sign * INSET;
  const sweep = kind === "tab" ? 1 : 0;
  return `L 0 ${100 - NECK} C ${sign * 8} ${100 - NECK} ${sign * (INSET - 4)} ${50 + KNOB} ${x} ${50 + KNOB} A ${KNOB} ${KNOB} 0 1 ${sweep} ${x} ${50 - KNOB} C ${sign * (INSET - 4)} ${50 - KNOB} ${sign * 8} ${NECK} 0 ${NECK} L 0 0`;
}

function puzzlePath(edges) {
  return ["M 0 0", topEdge(edges.top), rightEdge(edges.right), bottomEdge(edges.bottom), leftEdge(edges.left), "Z"].join(" ");
}

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function download(url, dest) {
  const response = await fetch(url);
  if (!response.ok || !response.body) {
    throw new Error(`Failed to download ${url}: ${response.status}`);
  }
  await pipeline(response.body, createWriteStream(dest));
}

async function ensureFonts() {
  await mkdir(fontDir, { recursive: true });
  for (const font of FONTS) {
    const dest = path.join(fontDir, font.file);
    if (!(await exists(dest))) {
      await download(font.url, dest);
    }
  }
  const conf = path.join(fontDir, "fonts.conf");
  await writeFile(
    conf,
    `<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig>
  <dir>${fontDir}</dir>
  <include ignore_missing="yes">/etc/fonts/fonts.conf</include>
</fontconfig>
`,
  );
  process.env.FONTCONFIG_FILE = conf;
}

function svgBuffer(svg) {
  return Buffer.from(svg);
}

async function renderSvg(svg) {
  return sharp(svgBuffer(svg)).png().toBuffer();
}

function pieceCanvas(size) {
  return Math.round(size * (VIEW / 100));
}

async function finishPiece(buffer, rotate) {
  let image = sharp(buffer);
  if (rotate) {
    image = image.rotate(rotate, { background: { r: 0, g: 0, b: 0, alpha: 0 } });
  }
  const output = await image.png().toBuffer();
  const meta = await sharp(output).metadata();
  return { buffer: output, width: meta.width, height: meta.height };
}

async function flatPiece({ size, color, edges, rotate = 0 }) {
  const canvas = pieceCanvas(size);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas}" height="${canvas}" viewBox="-${PAD} -${PAD} ${VIEW} ${VIEW}">
    <path d="${puzzlePath(edges)}" fill="${color}"/>
  </svg>`;
  return finishPiece(await renderSvg(svg), rotate);
}

async function photoPiece({ src, size, edges, rotate = 0, extract }) {
  const canvas = pieceCanvas(size);
  const mask = await renderSvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${canvas}" height="${canvas}" viewBox="-${PAD} -${PAD} ${VIEW} ${VIEW}">
    <path d="${puzzlePath(edges)}" fill="#ffffff"/>
  </svg>`);
  const stroke = await renderSvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${canvas}" height="${canvas}" viewBox="-${PAD} -${PAD} ${VIEW} ${VIEW}">
    <path d="${puzzlePath(edges)}" fill="none" stroke="rgba(20,20,20,0.2)" stroke-width="1.6" stroke-linejoin="round"/>
  </svg>`);

  let photo = sharp(src).rotate();
  if (extract) {
    photo = photo.extract(extract);
  }
  const clipped = await photo
    .resize(canvas, canvas, { fit: "cover", position: "centre" })
    .ensureAlpha()
    .composite([
      { input: mask, blend: "dest-in" },
      { input: stroke, blend: "over" },
    ])
    .png()
    .toBuffer();
  return finishPiece(clipped, rotate);
}

async function main() {
  await ensureFonts();

  const decorations = [
    { color: COLORS.coral, size: 156, rotate: -20, x: -70, y: -58, edges: { top: "tab", right: "blank", bottom: "tab", left: "flat" } },
    { color: COLORS.yellow, size: 128, rotate: 14, x: -48, y: 492, edges: { top: "blank", right: "tab", bottom: "flat", left: "tab" } },
    { color: COLORS.peri, size: 164, rotate: 16, x: 1092, y: -52, edges: { top: "blank", right: "flat", bottom: "tab", left: "tab" } },
    { color: COLORS.orange, size: 140, rotate: -12, x: 1104, y: 498, edges: { top: "tab", right: "flat", bottom: "blank", left: "tab" } },
    { color: COLORS.flame, size: 84, rotate: 10, x: 92, y: 268, edges: { top: "tab", right: "blank", bottom: "tab", left: "blank" } },
  ];

  const layers = [];
  for (const item of decorations) {
    const piece = await flatPiece(item);
    layers.push({ input: piece.buffer, left: Math.round(item.x), top: Math.round(item.y) });
  }

  const founders = await photoPiece({
    src: path.join(root, "public", "images", "founders.jpeg"),
    size: 252,
    rotate: -3,
    extract: { left: 200, top: 0, width: 800, height: 800 },
    edges: { top: "tab", right: "tab", bottom: "blank", left: "blank" },
  });
  const setup = await photoPiece({
    src: path.join(root, "public", "images", "ginvera-reset-movement-2026.jpg"),
    size: 196,
    rotate: 5,
    edges: { top: "blank", right: "blank", bottom: "tab", left: "tab" },
  });

  layers.push({ input: setup.buffer, left: 678, top: 322 });
  layers.push({ input: founders.buffer, left: 378, top: 286 });

  const logo = await sharp(path.join(root, "public", "images", "jvish-logo.png"))
    .resize({ width: 236 })
    .png()
    .toBuffer();
  const logoMeta = await sharp(logo).metadata();
  layers.push({
    input: logo,
    left: Math.round((WIDTH - logoMeta.width) / 2),
    top: 28,
  });

  const type = await renderSvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
    <text x="600" y="162" text-anchor="middle" font-family="Montserrat ExtraBold, Montserrat" font-size="54" font-weight="800" fill="${INK}">We piece it</text>
    <text x="600" y="222" text-anchor="middle" font-family="Montserrat ExtraBold, Montserrat" font-size="54" font-weight="800" fill="${INK}">together. In person.</text>
    <text x="600" y="264" text-anchor="middle" font-family="Montserrat SemiBold, Montserrat" font-size="18" font-weight="600" fill="${MUTED}">On-ground activation · Ideation · Event management · Fabrication</text>
  </svg>`);
  layers.push({ input: type, left: 0, top: 0 });

  let quality = 86;
  let output;
  for (;;) {
    output = await sharp({
      create: {
        width: WIDTH,
        height: HEIGHT,
        channels: 3,
        background: PAPER,
      },
    })
      .composite(layers)
      .jpeg({ quality, mozjpeg: true, chromaSubsampling: "4:2:0" })
      .toBuffer();
    if (output.length < 300 * 1024 || quality <= 62) break;
    quality -= 4;
  }

  if (output.length >= 300 * 1024) {
    throw new Error(`Share image is ${output.length} bytes, over the 300 KB limit`);
  }

  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, output);
  const meta = await sharp(output).metadata();
  console.log(`Wrote ${path.relative(root, outPath)} ${meta.width}x${meta.height} ${output.length} bytes q=${quality}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
