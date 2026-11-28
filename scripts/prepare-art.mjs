/**
 * Rebuilds web images from brand/originals.
 * You do not need to run this for a normal site update.
 * It needs poppler (pdftoppm) only because it redraws the PDF previews.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const originals = path.join(root, "brand/originals");
const artDir = path.join(root, "src/assets/art");
const previewDir = path.join(root, "src/assets/previews");
const publicDir = path.join(root, "public");

await mkdir(artDir, { recursive: true });
await mkdir(previewDir, { recursive: true });
await mkdir(path.join(publicDir, "samples"), { recursive: true });

function knockOutWhite(data) {
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const avg = (r + g + b) / 3;
    const sat = max - min;
    if (avg > 250 && sat < 8) {
      data[i + 3] = 0;
    } else if (avg > 238 && sat < 12) {
      const t = (avg - 238) / (250 - 238);
      data[i + 3] = Math.max(0, Math.round(255 * (1 - t)));
    } else {
      data[i + 3] = 255;
    }
  }
  return data;
}

async function cutout(name, file, width) {
  const img = sharp(path.join(originals, file)).resize({ width, withoutEnlargement: true }).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  knockOutWhite(data);
  const out = path.join(artDir, name);
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png({ compressionLevel: 9, palette: true, quality: 90, effort: 8 })
    .toFile(out);
  console.log("cutout", name, info.width, info.height);
}

async function photo(name, file, width) {
  const out = path.join(artDir, name);
  await sharp(path.join(originals, file))
    .resize({ width, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(out);
  const meta = await sharp(out).metadata();
  console.log("photo", name, meta.width, meta.height, meta.size);
}

await photo("village.jpg", "village.jpg", 2000);
await photo("pond.jpg", "pond.jpg", 2000);
await cutout("holly.png", "holly.jpg", 900);
await cutout("reindeer-band.png", "reindeer-band.jpg", 2000);
await cutout("reindeer-full.png", "reindeer-full.jpg", 2000);

const tmp = path.join(root, ".tmp-previews");
await mkdir(tmp, { recursive: true });

const pdfs = [
  ["public/samples/santas-personal-letter-emma-en.pdf", "personal-emma", 1],
  ["public/samples/santas-special-surprise-leo-fr.pdf", "surprise-leo", 2],
  ["public/samples/library-letter-fill-in-name-en.pdf", "library-fill-in-name", 1],
];

for (const [file, stem, pages] of pdfs) {
  execFileSync("pdftoppm", ["-png", "-r", "130", path.join(root, file), path.join(tmp, stem)], {
    stdio: "inherit",
  });
  for (let n = 1; n <= pages; n++) {
    const src = path.join(tmp, `${stem}-${n}.png`);
    const destName = pages === 1 ? `${stem}.jpg` : `${stem}-${n}.jpg`;
    await sharp(src)
      .resize({ width: 1100, withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(path.join(previewDir, destName));
    console.log("preview", destName);
  }
}

const ogW = 1200;
const ogH = 630;
const village = await sharp(path.join(artDir, "village.jpg"))
  .resize({ width: 1400, height: ogH, fit: "cover", position: "centre" })
  .toBuffer();

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${ogW}" height="${ogH}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f6efe4" stop-opacity="0.96"/>
      <stop offset="0.48" stop-color="#f6efe4" stop-opacity="0.88"/>
      <stop offset="0.78" stop-color="#f6efe4" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${ogW}" height="${ogH}" fill="url(#fade)"/>
  <text x="64" y="168" fill="#6e1524" font-family="Liberation Serif" font-size="28" letter-spacing="4">HOLLYBERRY LETTERS</text>
  <text x="64" y="280" fill="#5c1024" font-family="Liberation Serif" font-size="68" font-weight="700">Have you written</text>
  <text x="64" y="358" fill="#5c1024" font-family="Liberation Serif" font-size="68" font-weight="700">to Santa yet?</text>
  <text x="64" y="440" fill="#4a3b2f" font-family="Liberation Sans" font-size="26">Keepsake letters, emailed to parents.</text>
  <text x="64" y="548" fill="#1c4634" font-family="Liberation Sans" font-size="22">Gatineau, Québec</text>
</svg>`;

await sharp(village)
  .resize(ogW, ogH)
  .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(path.join(publicDir, "og.jpg"));
console.log("og.jpg");

const iconSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
  <rect width="180" height="180" rx="40" fill="#f6efe4"/>
  <path d="M90 28c18 28 28 46 28 62 0 10-6 16-14 16-6 0-10-4-14-12-4 8-8 12-14 12-8 0-14-6-14-16 0-16 10-34 28-62z" fill="#1c4634"/>
  <path d="M48 78c22 6 36 24 42 46-16-2-28-12-42-28 6-8 8-14 0-18z" fill="#24543e"/>
  <path d="M132 78c-22 6-36 24-42 46 16-2 28-12 42-28-6-8-8-14 0-18z" fill="#24543e"/>
  <circle cx="74" cy="104" r="11" fill="#8f1d32"/>
  <circle cx="96" cy="118" r="11" fill="#6e1524"/>
  <circle cx="112" cy="98" r="9" fill="#a32038"/>
</svg>`;

await writeFile(path.join(publicDir, "favicon.svg"), `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="7" fill="#f6efe4"/>
  <path d="M16 4c3.4 5.2 5.2 8.4 5.2 11.2 0 1.9-1.1 3-2.6 3-1.1 0-1.8-.7-2.6-2.2-.8 1.5-1.5 2.2-2.6 2.2-1.5 0-2.6-1.1-2.6-3C10.8 12.4 12.6 9.2 16 4z" fill="#1c4634"/>
  <path d="M7.5 14.2c4.2 1.1 6.8 4.4 8 8.4-3-.4-5.2-2.2-7.8-5.2 1.1-1.5 1.5-2.6-.2-3.2z" fill="#24543e"/>
  <path d="M24.5 14.2c-4.2 1.1-6.8 4.4-8 8.4 3-.4 5.2-2.2 7.8-5.2-1.1-1.5-1.5-2.6.2-3.2z" fill="#24543e"/>
  <circle cx="13.2" cy="19" r="2" fill="#8f1d32"/>
  <circle cx="17.2" cy="21.4" r="2" fill="#6e1524"/>
  <circle cx="20.2" cy="17.8" r="1.7" fill="#a32038"/>
</svg>
`);

await sharp(Buffer.from(iconSvg)).resize(180, 180).png().toFile(path.join(publicDir, "apple-touch-icon.png"));
console.log("icons");
