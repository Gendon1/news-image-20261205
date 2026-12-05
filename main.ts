// Entry for make.fun news-image-20261205 (Node 22, standard library only).
// Copies the front page entry.png sitting beside this file into the output
// directory (MAKEFUN_OUTPUT_DIR, else /output), creating it if needed, after
// checking the image is a non-empty PNG or JPEG no larger than 1 MiB. Exits
// non-zero with a clear message if the source is missing, invalid, or the
// written copy does not match it byte for byte.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1048576; // 1 MiB gate limit
const SOURCE = new URL('./entry.png', import.meta.url);
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const OUTPUT_FILE = join(OUTPUT_DIR, 'entry.png');

function isPng(buf: Uint8Array): boolean {
  return (
    buf.length >= 8 &&
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 &&
    buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a
  );
}

function isJpeg(buf: Uint8Array): boolean {
  return buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
}

const MAX_DIM = 1024;

// Read pixel dimensions from a PNG (IHDR) or JPEG (SOF0–SOF15) header; null if
// the header is too short or does not parse.
function dimensions(buf: Uint8Array): { width: number; height: number } | null {
  if (isPng(buf) && buf.length >= 24 &&
      String.fromCharCode(buf[12], buf[13], buf[14], buf[15]) === 'IHDR') {
    const w = (buf[16] << 24) | (buf[17] << 16) | (buf[18] << 8) | buf[19];
    const h = (buf[20] << 24) | (buf[21] << 16) | (buf[22] << 8) | buf[23];
    return { width: w >>> 0, height: h >>> 0 };
  }
  if (isJpeg(buf)) {
    let at = 2;
    while (at + 9 <= buf.length && buf[at] === 0xff) {
      const marker = buf[at + 1];
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        const height = (buf[at + 5] << 8) | buf[at + 6];
        const width = (buf[at + 7] << 8) | buf[at + 8];
        return { width, height };
      }
      if (marker === 0xd8 || marker === 0xd9 || marker === 0xda) break;
      at += 2 + ((buf[at + 2] << 8) | buf[at + 3]);
    }
  }
  return null;
}

let image: Buffer;
try {
  image = readFileSync(SOURCE);
} catch {
  console.error(`error: cannot read source image at ${SOURCE.pathname}`);
  process.exit(1);
}

if (image.length === 0 || (!isPng(image) && !isJpeg(image))) {
  console.error('error: source image is not a non-empty PNG or JPEG');
  process.exit(1);
}
if (image.length > MAX_BYTES) {
  console.error(`error: source image is ${image.length} bytes, above the 1 MiB limit`);
  process.exit(1);
}
const size = dimensions(image);
if (size === null) {
  console.error('error: source image header does not parse as PNG or JPEG');
  process.exit(1);
}
if (size.width > MAX_DIM || size.height > MAX_DIM) {
  console.error(`error: source image is ${size.width}x${size.height} pixels, above 1024x1024`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, image);

const written = readFileSync(OUTPUT_FILE);
if (!written.equals(image)) {
  console.error('error: output copy does not match the source bytes');
  process.exit(1);
}

console.log(`ok: wrote ${OUTPUT_FILE} (${written.length} bytes)`);
