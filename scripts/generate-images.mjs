// Generates optimised images, favicons and the social preview card.
// Run with `npm run images` after replacing a source file in assets-src/.
// Outputs are committed to public/ so the normal build does not need sharp.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const out = (...p) => path.join(root, "public", ...p);

const NAVY = "#10121b";
const TEAL = "#2dd4bf";

// Headshot: crop region is in source-image pixels (4:5 portrait).
// When you replace assets-src/headshot-source.jpg, adjust `crop` so the face
// sits roughly one third from the top with some headroom.
const headshot = {
  src: "assets-src/headshot-source.jpg",
  name: "headshot",
  crop: { left: 410, top: 110, width: 1480, height: 1850 },
  widths: [480, 800, 1200],
};

async function buildHeadshot() {
  await fs.mkdir(out("images"), { recursive: true });
  const base = sharp(path.join(root, headshot.src)).rotate().extract(headshot.crop);
  for (const w of headshot.widths) {
    const img = base.clone().resize({ width: w });
    await img.clone().avif({ quality: 55, effort: 6 }).toFile(out("images", `${headshot.name}-${w}.avif`));
    await img.clone().webp({ quality: 78 }).toFile(out("images", `${headshot.name}-${w}.webp`));
    await img.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(out("images", `${headshot.name}-${w}.jpg`));
  }
}

const monogram = (size, { padding = 0, radius = 0.22 } = {}) => {
  const inner = size - padding * 2;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${padding ? 0 : size * radius}" fill="${NAVY}"/>
  <text x="50%" y="50%" dy="0.35em" text-anchor="middle" fill="${TEAL}"
    font-family="Helvetica Neue, Arial, sans-serif" font-weight="700"
    font-size="${inner * 0.46}" letter-spacing="${-inner * 0.02}">SJ</text>
</svg>`);
};

// An .ico file may contain PNG data directly: 6-byte header + 16-byte entry + PNG.
async function writeIco(file, pngSize) {
  const png = await sharp(monogram(pngSize)).png().toBuffer();
  const header = Buffer.alloc(22);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  header.writeUInt8(pngSize, 6);
  header.writeUInt8(pngSize, 7);
  header.writeUInt16LE(1, 10);
  header.writeUInt16LE(32, 12);
  header.writeUInt32LE(png.length, 14);
  header.writeUInt32LE(22, 18);
  await fs.writeFile(file, Buffer.concat([header, png]));
}

async function buildIcons() {
  await fs.writeFile(out("favicon.svg"), monogram(64));
  await writeIco(out("favicon.ico"), 32);
  await sharp(monogram(180, { padding: 1 })).png().toFile(out("apple-touch-icon.png"));
  await sharp(monogram(192)).png().toFile(out("icon-192.png"));
  await sharp(monogram(512)).png().toFile(out("icon-512.png"));
  // Maskable icons need the mark inside the central 80% safe zone.
  await sharp(monogram(512, { padding: 80 })).png().toFile(out("icon-maskable-512.png"));
}

async function buildSocialCard() {
  const W = 1200;
  const H = 630;
  const photoW = 420;
  const photo = await sharp(path.join(root, headshot.src))
    .rotate()
    .extract(headshot.crop)
    .resize({ width: photoW, height: H, fit: "cover", position: "top" })
    .toBuffer();
  const text = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="fade" x1="0" x2="1">
      <stop offset="0" stop-color="${NAVY}" stop-opacity="1"/>
      <stop offset="1" stop-color="${NAVY}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect x="${W - photoW}" y="0" width="120" height="${H}" fill="url(#fade)"/>
  <rect x="80" y="150" width="56" height="4" fill="${TEAL}"/>
  <g font-family="Helvetica Neue, Arial, sans-serif">
    <text x="80" y="230" fill="#e8eaf0" font-size="68" font-weight="700" letter-spacing="-1.5">Shubham Joshi</text>
    <text x="80" y="290" fill="${TEAL}" font-size="30" font-weight="600">Full Stack Engineer</text>
    <text x="80" y="360" fill="#aeb4c4" font-size="28">Scalable applications and data</text>
    <text x="80" y="400" fill="#aeb4c4" font-size="28">platforms for financial services.</text>
    <text x="80" y="540" fill="#8b92a5" font-size="22" letter-spacing="1">shubham-joshi.com</text>
  </g>
</svg>`);
  await sharp({ create: { width: W, height: H, channels: 3, background: NAVY } })
    .composite([
      { input: photo, left: W - photoW, top: 0 },
      { input: text, left: 0, top: 0 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(out("og-image.jpg"));
}

await buildHeadshot();
await buildIcons();
await buildSocialCard();
console.log("Images generated in public/");
