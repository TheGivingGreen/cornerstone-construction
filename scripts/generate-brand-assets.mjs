// Builds the favicon set, touch icon, manifest icons and social image from the
// Cornerstone diamond mark. Run with: npm run icons
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const TEAL = '#4ec1d3';
const NAVY = '#153858';

const diamond = (x, y, fill) =>
  `<rect x="${x - 48}" y="${y - 48}" width="96" height="96" rx="9" fill="${fill}" transform="rotate(45 ${x} ${y})"/>`;

const mark = `${diamond(200, 94, TEAL)}${diamond(104, 190, TEAL)}${diamond(296, 190, TEAL)}${diamond(200, 286, NAVY)}
<path d="M221 268a28 28 0 1 0 0 36" fill="none" stroke="${TEAL}" stroke-width="15"/>`;

// A white tile keeps the navy diamond visible on dark browser tabs.
const icon = (radius, pad) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${28 - pad} ${18 - pad} ${344 + pad * 2} ${344 + pad * 2}"><rect x="${28 - pad}" y="${18 - pad}" width="${344 + pad * 2}" height="${344 + pad * 2}" rx="${radius}" fill="#fff"/>${mark}</svg>`;

const png = (svg, size) => sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png().toBuffer();

const small = icon(50, 0);
await writeFile('app/icon.svg', small);

const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => png(small, s)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
images.forEach((image, i) => {
  const at = 6 + i * 16;
  header.writeUInt8(sizes[i], at);
  header.writeUInt8(sizes[i], at + 1);
  header.writeUInt16LE(1, at + 4);
  header.writeUInt16LE(32, at + 6);
  header.writeUInt32LE(image.length, at + 8);
  header.writeUInt32LE(offset, at + 12);
  offset += image.length;
});
await writeFile('app/favicon.ico', Buffer.concat([header, ...images]));

const large = icon(0, 40);
await writeFile('app/apple-icon.png', await png(large, 180));
await writeFile('public/brand/icon-192.png', await png(large, 192));
await writeFile('public/brand/icon-512.png', await png(large, 512));

const logo = await sharp('public/cornerstone-logo-alt.png').trim().resize({ width: 860 }).toBuffer();
const social = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<rect width="1200" height="630" fill="#fff"/>
<rect y="450" width="1200" height="180" fill="#163250"/>
<rect y="442" width="1200" height="8" fill="#35a8b0"/>
<g font-family="Inter, sans-serif" text-anchor="middle">
<text x="600" y="530" font-size="42" font-weight="700" fill="#fff">Every trade under one roof.</text>
<text x="600" y="585" font-size="26" fill="#b0ecee">Licensed General Contractor • Missouri + Illinois</text>
</g></svg>`;
await sharp(Buffer.from(social))
  .composite([{ input: logo, left: 170, top: 90 }])
  .png({ palette: true })
  .toFile('public/og-image.png');
