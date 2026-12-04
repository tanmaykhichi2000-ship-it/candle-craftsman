/* Builds the brand kit: demo logo system and packaging artwork as outlined SVG + PNG,
   plus design tokens. Colours are read from the store (app/globals.css). Run with: npm run brand
   It does not touch the storefront's images or app/icon.svg. */
const fs = require("fs");
const sharp = require("sharp");
// The font reader bundled with Next: it reads the WOFF2 files in assets-source/fonts.
const fontkitModule = require("next/dist/compiled/@next/font/dist/fontkit");
const openFont = fontkitModule.default || fontkitModule;

const css = fs.readFileSync("app/globals.css", "utf8");
const token = (name) => {
  const hit = css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`));
  if (!hit) throw new Error(`Colour --${name} not found in app/globals.css`);
  return hit[1].toUpperCase();
};
const TOKENS = ["ivory", "cream", "beige", "line", "bronze", "brown", "black", "muted"];
const C = Object.fromEntries(TOKENS.map((t) => [t, token(t)]));
C.lightBronze = "#C9A06E"; // flame on dark grounds, as in app/icon.svg
const TAGLINE = "A Little Flame. A Lasting Feeling.";

/* A variable font fixed at one weight. The bundled reader varies glyph widths for WOFF2 files but
   not their outlines, so the outline deltas are applied here. */
function font(file, weight) {
  const buffer = fs.readFileSync(`assets-source/fonts/${file}.woff2`);
  const shapes = openFont(buffer);
  const metrics = openFont(buffer);
  metrics._decompress();
  metrics.variationCoords = [weight];
  const variation = metrics._variationProcessor;
  shapes.getGlyph(0); // decodes the outlines at the default weight
  metrics._transformedGlyphs = shapes._transformedGlyphs; // the reader cannot decode them with a weight set
  const done = new Set();

  function vary(id) {
    if (done.has(id)) return;
    done.add(id);
    const glyph = shapes._transformedGlyphs[id];
    const composite = glyph.numberOfContours < 0;
    const items = composite ? glyph.components : glyph.points;
    if (!items || !items.length) return;
    if (composite) items.forEach((c) => vary(c.glyphID));

    const sample = shapes._transformedGlyphs.find((g) => g.numberOfContours > 0).points[0];
    const point = (x, y) => Object.assign(sample.copy(), { x, y, onCurve: true, endContour: true });
    const points = composite ? items.map((c) => point(c.dx, c.dy)) : items.map((p) => p.copy());
    for (let i = 0; i < 4; i++) points.push(point(0, 0)); // phantom points
    variation.transformPoints(id, points);
    items.forEach((item, i) => {
      if (composite) Object.assign(item, { dx: points[i].x, dy: points[i].y });
      else Object.assign(item, { x: points[i].x, y: points[i].y });
    });
  }

  return {
    unitsPerEm: metrics.unitsPerEm,
    layout(str) {
      const run = metrics.layout(str);
      return run.glyphs.map((g, i) => {
        vary(g.id);
        return { commands: shapes.getGlyph(g.id).path.commands, advance: run.positions[i].xAdvance };
      });
    },
  };
}

const display = font("cormorant-garamond-latin", 500);
const sans = font("montserrat-latin", 500);
const semi = font("montserrat-latin", 600);

const n = (v) => +v.toFixed(2);
const LETTER = { moveTo: "M", lineTo: "L", quadraticCurveTo: "Q", bezierCurveTo: "C", closePath: "Z" };

/* Outline a string with tracking (em units). Returns path data and advance width. */
function text(face, str, size, x, y, track = 0) {
  const scale = size / face.unitsPerEm;
  const glyphs = face.layout(str);
  let d = "";
  let pen = x;
  glyphs.forEach((g, i) => {
    for (const c of g.commands) {
      d += LETTER[c.command] + c.args.map((v, k) => n(k % 2 ? y - v * scale : pen + v * scale)).join(" ");
    }
    pen += g.advance * scale + (i < glyphs.length - 1 ? track * size : 0);
  });
  return { d, w: pen - x };
}
const centred = (face, str, size, cx, y, track = 0) => text(face, str, size, cx - text(face, str, size, 0, 0, track).w / 2, y, track);

/* The demo mark: a flame above an open vessel. Same shapes as the store and app/icon.svg. */
const FLAME = "M53 8C53 20.5 64.5 27 64.5 40.5A14.5 14.5 0 0 1 35.5 40.5C35.5 27.5 49.5 22.5 53 8Z";
const VESSEL =
  "M12 48H29.5C29.5 59.32 38.68 68.5 50 68.5S70.5 59.32 70.5 48H88C88 68.99 70.99 86 50 86S12 68.99 12 48Z";
const mark = ({ vessel, flame }) => `<path fill="${flame}" d="${FLAME}"/><path fill="${vessel}" d="${VESSEL}"/>`;

const svg = (w, h, body, label = "Candle Craftsman (demo logo)") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(w)} ${n(h)}" width="${Math.round(w)}" height="${Math.round(h)}" role="img" aria-label="${label}">${body}</svg>`;

const SCHEMES = {
  "on-light": { ink: C.black, vessel: C.brown, flame: C.bronze },
  "on-dark": { ink: C.ivory, vessel: C.ivory, flame: C.lightBronze },
  "mono-black": { ink: C.black, vessel: C.black, flame: C.black },
  "mono-ivory": { ink: C.ivory, vessel: C.ivory, flame: C.ivory },
};

function horizontal(s) {
  const t = text(display, "Candle Craftsman", 70, 104, 71);
  return svg(104 + t.w + 8, 94, `<g transform="translate(-4 0)">${mark(s)}</g><path fill="${s.ink}" d="${t.d}"/>`);
}
function stacked(s) {
  const W = Math.ceil(Math.max(text(display, "Candle Craftsman", 58, 0, 0).w, text(semi, TAGLINE.toUpperCase(), 11, 0, 0, 0.2).w)) + 40;
  const name = centred(display, "Candle Craftsman", 58, W / 2, 180);
  const line = centred(semi, TAGLINE.toUpperCase(), 11, W / 2, 218, 0.2);
  return svg(
    W,
    236,
    `<g transform="translate(${n(W / 2 - 62.5)} 4) scale(1.25)">${mark(s)}</g><path fill="${s.ink}" d="${name.d}${line.d}"/>`
  );
}
function wordmark(fill) {
  const t = text(display, "Candle Craftsman", 100, 2, 76);
  return { svg: svg(t.w + 4, 100, `<path fill="${fill}" d="${t.d}"/>`, "Candle Craftsman"), d: t.d, w: t.w + 4 };
}

/* Seal: type set on a circle around the mark */
function ring(str, face, size, radius, cx, cy, fill) {
  const scale = size / face.unitsPerEm;
  const glyphs = face.layout(str);
  const extra = (2 * Math.PI * radius - glyphs.reduce((sum, g) => sum + g.advance * scale, 0)) / glyphs.length;
  let pen = 0;
  let out = "";
  [...str].forEach((char, i) => {
    const advance = glyphs[i].advance * scale;
    const deg = ((pen + advance / 2) / radius) * (180 / Math.PI);
    const { d } = text(face, char, size, -advance / 2, 0);
    if (d) out += `<path transform="rotate(${deg.toFixed(3)} ${cx} ${cy}) translate(${cx} ${cy - radius})" d="${d}"/>`;
    pen += advance + extra;
  });
  return `<g fill="${fill}">${out}</g>`;
}
const SEAL_TEXT = `CANDLE CRAFTSMAN · ${TAGLINE.toUpperCase()} · `;
const sealBody = (s) =>
  `<circle cx="120" cy="120" r="117" fill="none" stroke="${s.ink}"/><circle cx="120" cy="120" r="86" fill="none" stroke="${s.ink}"/>${ring(SEAL_TEXT, semi, 9.2, 98, 120, 120, s.ink)}<g transform="translate(70 73)">${mark(s)}</g>`;

/* Packaging layout studies (1 unit = 0.1 mm). Product details are left blank on purpose. */
function bandLabel() {
  const name = text(display, "[Product name]", 104, 60, 196);
  const family = text(semi, "[FRAGRANCE FAMILY]", 24, 60, 82, 0.2);
  const notes = text(sans, "[Fragrance notes]", 28, 60, 262);
  const meta = text(sans, "SOY WAX CANDLE   /   [NET WEIGHT]   /   BATCH ____", 20, 60, 346, 0.1);
  return svg(
    1400,
    400,
    `<rect width="1400" height="400" fill="${C.brown}"/><path fill="${C.ivory}" d="${name.d}${notes.d}${meta.d}"/><path fill="${C.lightBronze}" d="${family.d}"/><path stroke="${C.ivory}" stroke-opacity=".3" d="M60 304H1000M1050 48V352"/><g transform="translate(1105 87) scale(2.4)">${mark(SCHEMES["on-dark"])}</g>`,
    "Vessel band template"
  );
}
function lidSticker() {
  return svg(
    600,
    600,
    `<circle cx="300" cy="300" r="300" fill="${C.beige}"/><g transform="translate(36 36) scale(2.2)">${sealBody({ ink: C.brown, vessel: C.brown, flame: C.bronze })}</g>`,
    "Lid sticker with the demo seal"
  );
}
function hangTag() {
  const title = centred(display, "A little care.", 64, 250, 316);
  const lines = [
    "Trim the wick before lighting.",
    "Keep on a heat-safe surface,",
    "away from draughts, children",
    "and pets.",
    "Never leave it unattended.",
  ]
    .map((l, i) => centred(sans, l, 22, 250, 394 + i * 40).d)
    .join("");
  const confirm = centred(semi, "[CONFIRM INSTRUCTIONS]", 16, 250, 640, 0.16);
  const name = centred(display, "Candle Craftsman", 46, 250, 800);
  return svg(
    500,
    880,
    `<path fill="${C.cream}" d="M70 0H430L500 70V880H0V70Z"/><circle cx="250" cy="66" r="18" fill="${C.line}"/><g transform="translate(190 124) scale(1.2)">${mark(SCHEMES["on-light"])}</g><path fill="${C.black}" d="${title.d}${lines}${name.d}"/><path fill="${C.bronze}" d="${confirm.d}"/><path stroke="${C.brown}" stroke-opacity=".25" d="M50 716H450"/>`,
    "Care tag layout"
  );
}

const hex = (name) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
function tokens() {
  const color = Object.entries(C);
  fs.writeFileSync(
    "brand-kit/tokens.css",
    `/* Candle Craftsman design tokens. Generated by scripts/brand.cjs from app/globals.css. */\n:root {\n${color.map(([k, v]) => `  --cc-${hex(k)}: ${v.toLowerCase()};`).join("\n")}\n\n  --cc-font-display: "Cormorant Garamond", Georgia, serif; /* headings */\n  --cc-font-body: "Montserrat", system-ui, sans-serif; /* everything else */\n}\n`
  );
  fs.writeFileSync(
    "brand-kit/tokens.json",
    `${JSON.stringify({ name: "Candle Craftsman", tagline: TAGLINE, color: Object.fromEntries(color), font: { display: "Cormorant Garamond", body: "Montserrat" } }, null, 2)}\n`
  );
}

(async () => {
  for (const dir of ["public/brand", "brand-kit/logo", "brand-kit/packaging", "lib"]) fs.mkdirSync(dir, { recursive: true });

  const logos = {};
  for (const [name, s] of Object.entries(SCHEMES)) {
    logos[`demo-logo-horizontal-${name}`] = horizontal(s);
    logos[`demo-logo-stacked-${name}`] = stacked(s);
    logos[`demo-mark-${name}`] = svg(100, 94, mark(s));
  }
  for (const name of ["on-light", "on-dark"]) {
    logos[`demo-wordmark-${name}`] = wordmark(SCHEMES[name].ink).svg;
    logos[`demo-seal-${name}`] = svg(240, 240, sealBody(SCHEMES[name]));
  }
  logos["demo-app-icon"] = fs.readFileSync("app/icon.svg", "utf8").trim(); // the store's icon, as it is

  for (const [name, s] of Object.entries(logos)) {
    fs.writeFileSync(`brand-kit/logo/${name}.svg`, s);
    fs.writeFileSync(`public/brand/${name}.svg`, s);
    const meta = await sharp(Buffer.from(s)).metadata();
    const density = Math.floor((72 * 2400) / Math.max(meta.width, meta.height));
    await sharp(Buffer.from(s), { density }).png().toFile(`brand-kit/logo/${name}.png`);
  }
  fs.writeFileSync(
    "brand-kit/logo/README.txt",
    "DEMO LOGO. These files stand in until the original Candle Craftsman logo is supplied\n(put it in brand-assets/logo/). Do not print or register them as the brand's logo.\n"
  );

  const packs = { "band-label-template": bandLabel(), "lid-sticker": lidSticker(), "hang-tag-care": hangTag() };
  for (const [name, s] of Object.entries(packs)) {
    fs.writeFileSync(`brand-kit/packaging/${name}.svg`, s);
    fs.writeFileSync(`public/brand/${name}.svg`, s);
  }
  tokens();

  const wm = wordmark(C.black);
  fs.writeFileSync(
    "lib/logo-paths.ts",
    `// Generated by scripts/brand.cjs. Do not edit by hand.\nexport const MARK_FLAME = "${FLAME}";\nexport const MARK_VESSEL = "${VESSEL}";\nexport const WORDMARK_WIDTH = ${wm.w.toFixed(2)};\nexport const WORDMARK_PATH = "${wm.d}";\n`
  );

  if (fs.readdirSync("brand-assets/logo").length) {
    console.warn("A file is in brand-assets/logo/, but these files still use the demo logo. Wire the original in, unaltered.");
  }
  console.log("brand assets written");
})();
