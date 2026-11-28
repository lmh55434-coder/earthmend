// Prepares raw photos and films in public/media for the web.
//   Images (.jpg/.png/.webp) → <name>-640/1080/1600.webp and .avif
//   Videos (.mov/.mp4)       → <name>.mp4 (H.264, 1080p, faststart), <name>.webm, <name>.jpg poster
// Usage: npm run media            (processes everything new under public/media)
// Then set `optimized: true` on images in src/data/products.ts.
import { readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, extname, basename } from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const dir = new URL("../public/media", import.meta.url).pathname;
const WIDTHS = [640, 1080, 1600];
async function* walk(d) {
  for (const f of await readdir(d)) {
    const p = join(d, f);
    if ((await stat(p)).isDirectory()) yield* walk(p);
    else yield p;
  }
}
for await (const file of walk(dir)) {
  const ext = extname(file).toLowerCase();
  const stem = file.slice(0, -ext.length);
  if (/-(640|1080|1600)$/.test(stem) || basename(file).startsWith(".")) continue;
  if ([".jpg", ".jpeg", ".png", ".webp"].includes(ext)) {
    for (const w of WIDTHS) {
      if (existsSync(`${stem}-${w}.webp`)) continue;
      const img = sharp(file).resize({ width: w, withoutEnlargement: true });
      await img.clone().webp({ quality: 80 }).toFile(`${stem}-${w}.webp`);
      await img.clone().avif({ quality: 55 }).toFile(`${stem}-${w}.avif`);
    }
    console.log("image", file);
  } else if ([".mov", ".mp4", ".m4v"].includes(ext) && !file.endsWith(".web.mp4")) {
    const out = `${stem}.web.mp4`;
    if (existsSync(out)) continue;
    const scale = ["-vf", "scale='min(1920,iw)':-2", "-an"];
    execFileSync("ffmpeg", ["-y", "-i", file, ...scale, "-c:v", "libx264", "-crf", "23", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out], { stdio: "inherit" });
    execFileSync("ffmpeg", ["-y", "-i", file, ...scale, "-c:v", "libvpx-vp9", "-crf", "34", "-b:v", "0", `${stem}.webm`], { stdio: "inherit" });
    execFileSync("ffmpeg", ["-y", "-i", file, "-frames:v", "1", "-q:v", "3", `${stem}.jpg`], { stdio: "inherit" });
    console.log("video", file, "→ use", out.replace(dir, "/media"));
  }
}
