// Resizes the real atom logo renders into web-sized WebP files. Never redraws the logo.
import sharp from "sharp";
import path from "node:path";

const SRC = "C:/Users/craft/Downloads/atom/renders";
const OUT = path.resolve("public/brand");

const jobs = [
  ["atom_logo_transparent.png", "atom-512.webp", 512],
  ["atom_logo_transparent.png", "atom-1024.webp", 1024],
  ["atom_logo_white.png", "atom-white-1024.webp", 1024],
];

for (const [src, out, size] of jobs) {
  const info = await sharp(path.join(SRC, src))
    .resize(size, size)
    .webp({ quality: 82, alphaQuality: 90 })
    .toFile(path.join(OUT, out));
  console.log(out, Math.round(info.size / 1024) + " KB");
}
