// Text-free LinkedIn banner (1584x396): data pipeline network + finance trend line.
const sharp = require("sharp");
const out = process.argv[2];
const W = 1584, H = 396;
const NAVY = "#10121b", TEAL = "#2dd4bf";

// Deterministic pseudo-random
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// Pipeline columns: sources -> processing -> services -> outputs
const cols = [
  { x: 640, n: 6 },
  { x: 880, n: 4 },
  { x: 1120, n: 5 },
  { x: 1360, n: 3 },
];
const nodes = cols.map((c, ci) =>
  Array.from({ length: c.n }, (_, i) => ({
    x: c.x + (rnd() - 0.5) * 40,
    y: 60 + ((H - 120) / (c.n - 1)) * i + (rnd() - 0.5) * 24,
    r: ci === 1 || ci === 2 ? 5 + rnd() * 3 : 3.5 + rnd() * 2,
    ci,
  }))
);

let links = "";
for (let ci = 0; ci < nodes.length - 1; ci++) {
  for (const a of nodes[ci]) {
    const targets = [...nodes[ci + 1]].sort(() => rnd() - 0.5).slice(0, 2);
    for (const b of targets) {
      const mx = (a.x + b.x) / 2;
      const op = (0.12 + rnd() * 0.28).toFixed(2);
      links += `<path d="M${a.x} ${a.y} C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}" stroke="${TEAL}" stroke-opacity="${op}" stroke-width="1.2" fill="none"/>`;
      // a "data packet" somewhere along some links
      if (rnd() > 0.55) {
        const t = 0.3 + rnd() * 0.4;
        const px = (1 - t) ** 3 * a.x + 3 * (1 - t) ** 2 * t * mx + 3 * (1 - t) * t ** 2 * mx + t ** 3 * b.x;
        const py = (1 - t) ** 3 * a.y + 3 * (1 - t) ** 2 * t * a.y + 3 * (1 - t) * t ** 2 * b.y + t ** 3 * b.y;
        links += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="2" fill="${TEAL}" fill-opacity="0.9"/>`;
      }
    }
  }
}

let dots = "";
for (const col of nodes)
  for (const n of col) {
    const core = n.ci === 1 || n.ci === 2;
    dots += `<circle cx="${n.x}" cy="${n.y}" r="${n.r * 3}" fill="${TEAL}" fill-opacity="${core ? 0.08 : 0.04}"/>`;
    dots += `<circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${NAVY}" stroke="${TEAL}" stroke-width="1.5" stroke-opacity="${core ? 0.95 : 0.6}"/>`;
    if (core) dots += `<circle cx="${n.x}" cy="${n.y}" r="${(n.r * 0.45).toFixed(1)}" fill="${TEAL}"/>`;
  }

// Faint "market" trend line + area across the lower band
let pts = [];
let noise = 0;
for (let x = 380; x <= W + 10; x += 18) {
  const t = (x - 380) / (W - 370);
  noise = noise * 0.6 + (rnd() - 0.5) * 26;
  pts.push([x, 335 - t * 150 + noise]);
}
// Volume-style bars along the bottom right
let bars = "";
for (let x = 1180; x < W - 20; x += 16) {
  const h = 14 + rnd() * 40 + ((x - 1180) / 400) * 20;
  bars += `<rect x="${x}" y="${H - h}" width="8" height="${h.toFixed(1)}" rx="1.5" fill="${TEAL}" fill-opacity="${(0.10 + rnd() * 0.12).toFixed(2)}"/>`;
}
const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1].toFixed(1)}`).join(" ");
const area = `${line} L${W + 10} ${H} L380 ${H} Z`;

// Dotted grid
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs>
  <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
    <stop offset="0" stop-color="#0d0f17"/><stop offset="1" stop-color="#131726"/>
  </linearGradient>
  <radialGradient id="glow" cx="72%" cy="45%" r="55%">
    <stop offset="0" stop-color="${TEAL}" stop-opacity="0.14"/><stop offset="1" stop-color="${TEAL}" stop-opacity="0"/>
  </radialGradient>
  <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
    <circle cx="2" cy="2" r="1" fill="#e8eaf0" fill-opacity="0.07"/>
  </pattern>
  <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
    <stop offset="0" stop-color="${TEAL}" stop-opacity="0.10"/><stop offset="1" stop-color="${TEAL}" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="fadeL" x1="0" x2="1">
    <stop offset="0" stop-color="#0d0f17" stop-opacity="1"/>
    <stop offset="0.38" stop-color="#0d0f17" stop-opacity="0.85"/>
    <stop offset="0.55" stop-color="#0d0f17" stop-opacity="0"/>
  </linearGradient>
</defs>
<rect width="100%" height="100%" fill="url(#bg)"/>
<rect width="100%" height="100%" fill="url(#dots)"/>
<rect width="100%" height="100%" fill="url(#glow)"/>
<path d="${area}" fill="url(#area)"/>
${bars}
<path d="${line}" stroke="${TEAL}" stroke-opacity="0.35" stroke-width="1.5" fill="none"/>
${links}
${dots}
<rect width="100%" height="100%" fill="url(#fadeL)"/>
</svg>`;

sharp(Buffer.from(svg)).jpeg({ quality: 92, mozjpeg: true }).toFile(out).then(() => console.log("ok"));
