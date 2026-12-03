// News-image entry for 3 December 2026 (Node 22, standard library only).
//
// The entry is one finished picture, entry.png beside this file: a 1024x1024
// broadsheet of the day's world news, composed in-session from freely
// licensed photographs. This program only carries that picture to the
// grader's output folder, so it needs no network, no clock and no randomness.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const here = new URL("./entry.png", import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.png");

const picture = readFileSync(here);
if (picture.length > 1048576) {
  throw new Error(`entry.png is ${picture.length} bytes, over the 1 MiB cap`);
}
if (picture.length < 24 || picture.readUInt32BE(12) !== 0x49484452) {
  throw new Error("entry.png is not a PNG with an IHDR chunk");
}
const width = picture.readUInt32BE(16);
const height = picture.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(here, outFile);
console.log(`wrote ${outFile} (${width}x${height}, ${picture.length} bytes)`);
