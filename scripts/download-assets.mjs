#!/usr/bin/env node
/**
 * Prépare les images du site (portrait + bannière) vers public/images/,
 * converties en .webp via ffmpeg (sharp est blacklisté côté agence).
 *
 * Source : dossier ../liam-linkedin/ (portrait + bannière LinkedIn de Liam).
 * Quand Liam fournit l'URL de son site, scraper les visuels et les déposer
 * dans SRC_DIR avant de relancer ce script.
 *
 * Usage : npm run download-assets
 */

import { mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const OUT_DIR = join(ROOT, "public", "images");
const SRC_DIR = join(ROOT, "..", "liam-linkedin");

const ASSETS = [
  { src: "liam-profil.png", out: "portrait-liam.webp", maxW: 1000 },
  { src: "image.png", out: "hero/banner.webp", maxW: 1600 },
];

async function hasFFmpeg() {
  try {
    await execFileAsync("ffmpeg", ["-version"]);
    return true;
  } catch {
    return false;
  }
}

async function run() {
  if (!(await hasFFmpeg())) {
    console.error("ffmpeg requis (libwebp). Installe-le puis relance.");
    process.exit(1);
  }

  let ok = 0;
  for (const a of ASSETS) {
    const srcPath = join(SRC_DIR, a.src);
    if (!existsSync(srcPath)) {
      console.log(`  ✗ source absente : ${a.src}`);
      continue;
    }
    const outPath = join(OUT_DIR, a.out);
    await mkdir(dirname(outPath), { recursive: true });
    await execFileAsync("ffmpeg", [
      "-y",
      "-hide_banner",
      "-loglevel", "error",
      "-i", srcPath,
      "-vf", `scale='min(${a.maxW},iw)':-2`,
      "-c:v", "libwebp",
      "-qscale", "82",
      outPath,
    ]);
    console.log(`  ✓ ${a.out}`);
    ok++;
  }
  console.log(`\nTerminé : ${ok}/${ASSETS.length} images.`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
