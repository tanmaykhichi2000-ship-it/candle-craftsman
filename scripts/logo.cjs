/* Makes the site's logo files from the originals in brand-assets/logo/.
   It only crops, resizes and pads: the drawing, colours and proportions are never changed.
   Run with: npm run logo */
const fs = require("fs");
const sharp = require("sharp");

const BROWN = "brand-assets/logo/candle-craftsman-logo.webp";
const WHITE = "brand-assets/logo/candle-craftsman-logo-white.webp";
const IVORY = "#faf6ef";
// the exact edges of the artwork inside the 2000 × 2000 originals, so it centres truly
const FULL = { left: 310, top: 635, width: 1382, height: 686 };
const MARK = { left: 648, top: 635, width: 704, height: 449 };
const WORD = { left: 310, top: 1226, width: 1382, height: 95 };

const cut = (area, source = BROWN) => sharp(source).extract(area).toBuffer();
/** the brown artwork centred on ivory */
async function on(area, artWidth, width, height, file) {
  const art = await sharp(await cut(area)).resize({ width: artWidth }).toBuffer();
  await sharp({ create: { width, height, channels: 3, background: IVORY } })
    .composite([{ input: art }])
    .png({ compressionLevel: 9 })
    .toFile(file);
}

(async () => {
  for (const dir of ["public/brand", "brand-kit/logo"]) fs.mkdirSync(dir, { recursive: true });
  const parts = [["logo", FULL, 800], ["logo-mark", MARK, 352], ["logo-wordmark", WORD, 800]];
  for (const [name, area, width] of parts) {
    for (const [suffix, source] of [["", BROWN], ["-white", WHITE]]) {
      const art = await cut(area, source);
      await sharp(art).resize({ width }).webp({ lossless: true }).toFile(`public/brand/${name}${suffix}.webp`);
      await sharp(art).png({ compressionLevel: 9 }).toFile(`brand-kit/logo/candle-craftsman-${name}${suffix}.png`);
    }
  }
  await on(MARK, 424, 512, 512, "app/icon.png");
  await on(MARK, 132, 180, 180, "app/apple-icon.png");
  await on(FULL, 400, 512, 512, "public/brand/logo-square.png"); // for search engines
  await on(FULL, 680, 1200, 630, "app/opengraph-image.png"); // shown when a link is shared
  console.log("logo files written");
})();
