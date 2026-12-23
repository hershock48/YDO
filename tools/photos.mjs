/**
 * Cuts every photograph and both logos for the site. Run it after changing a crop:
 *   node tools/photos.mjs
 *
 * Originals sit in _src/ on this machine only (the folder is in .gitignore); the cuts in
 * assets/ are committed. sharp re-encodes each file, so no camera or location data survives.
 *
 * Where the originals came from:
 *   _src/ban/         photographs already published on beanumber.org (Be A Number's repo,
 *                     public/images, public/christmas and public/news), copied 2026-12-22.
 *   _src/newsletter/  pictures and logos embedded in YDO's own quarterly newsletter,
 *                     July to September 2026 (the PDF Simon sent Kevin).
 *
 * sharp is borrowed from the glazedweb repo so this repo needs no install at all.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
const sharp = createRequire("C:/Users/hersh/Glazedweb/glazedweb/package.json")("sharp");
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "_src");
const OUT = path.join(ROOT, "assets");

// name, source, width, height, and the part to keep: [left, top, width] as fractions of the original.
const B = "ban/", N = "newsletter/";
const JOBS = [
  // The front page picture, in a wide cut for desks and a squarer one for phones.
  ["hero", B + "images__homepage__hero-community-group.jpg", 1920, 1080, [0, 0.2, 1]],
  ["hero-1280", B + "images__homepage__hero-community-group.jpg", 1280, 720, [0, 0.2, 1]],
  ["hero-phone", B + "images__homepage__hero-community-group.jpg", 800, 640, [0.1, 0.25, 0.8]],
  // The same gathering again, for the top of the About page.
  ["community", B + "images__homepage__hero-community-group.jpg", 1400, 788, [0, 0.2, 1]],
  // Hope Bridge School
  ["graduates", B + "christmas__graduates-red-road.jpg", 1008, 567, [0, 0, 1]],
  ["blackboard", B + "christmas__graduation-blackboard.jpg", 1008, 567, [0, 0, 1]],
  ["band", B + "news__2026-12__graduation-band.jpg", 1008, 567, [0, 0, 1]],
  ["assembly", N + "img-5-1439x809.jpg", 1400, 788, [0, 0, 1]],
  ["classroom", N + "img-32-1439x648.jpg", 1152, 648, [0.1, 0, 0.8]],
  ["nursery", N + "img-42-1439x809.jpg", 1400, 788, [0, 0, 1]],
  // Hope Bridge Medical Center: the vaccination day, with the school behind.
  ["outreach", N + "img-35-1439x809.jpg", 1400, 788, [0, 0, 1]],
  // Vocational Training Centre
  ["sewing", B + "images__partnerships__sewing-classroom-training.jpg", 1200, 900, [0, 0, 1]],
  // Adult literacy
  ["literacy-class", B + "news__2026-12__literacy-class.jpg", 1008, 567, [0, 0, 1]],
  ["literacy-board", B + "news__2026-12__literacy-board.jpg", 1008, 567, [0, 0, 1]],
  ["literacy-writing", B + "news__2026-12__literacy-writing.jpg", 1008, 567, [0, 0, 1]],
  // People
  ["mother", B + "images__impact-page__lead-image.jpg", 1200, 900, [0, 0, 1]],
  ["children", B + "images__story__kids-hugging.jpg", 1200, 900, [0, 0, 1]],
  ["simon", B + "images__story__simon-leader.jpg", 900, 1200, [0, 0, 1]],
  ["water", B + "images__impact-page__secondary-image.jpg", 900, 1200, [0, 0, 1]],
  ["kevin", B + "images__story__kevin-elder.jpg", 1200, 900, [0, 0, 1]],
  ["partner", B + "images__impact__mother-child-portrait.jpg", 1200, 675, [0, 0, 1]],
];

// build.mjs reads the sizes from this list, so every <img> states its width and height.
const sizes = {};
for (const [name, src, w, h, [l, t, fw]] of JOBS) {
  sizes[name] = [w, h];
  const buf = await sharp(path.join(SRC, src)).rotate().toBuffer();
  const m = await sharp(buf).metadata();
  const cw = Math.min(m.width, Math.round(m.width * fw));
  const ch = Math.min(m.height, Math.round((cw * h) / w));
  const left = Math.min(Math.round(m.width * l), m.width - cw);
  const top = Math.min(Math.round(m.height * t), m.height - ch);
  const out = path.join(OUT, `${name}.jpg`);
  await sharp(buf).extract({ left, top, width: cw, height: ch }).resize(w, h, { fit: "cover" }).jpeg({ quality: 74, mozjpeg: true }).toFile(out);
  // A phone asks for about 800 pixels across, so each photograph also gets an 800px cut.
  // Measured on a slow-phone profile, the full-size files alone put /hope-bridge over the 2.5s bar.
  let small = "";
  if (w > 900 && !name.startsWith("hero")) {
    const o2 = path.join(OUT, `${name}-800.jpg`);
    await sharp(buf).extract({ left, top, width: cw, height: ch }).resize(800, Math.round((800 * h) / w), { fit: "cover" }).jpeg({ quality: 72, mozjpeg: true }).toFile(o2);
    small = " +800: " + Math.round(fs.statSync(o2).size / 1024) + "KB";
    sizes[name].push(800);
  }
  console.log(name.padEnd(18), `${cw}x${ch} -> ${w}x${h}`, Math.round(fs.statSync(out).size / 1024) + "KB" + small);
}

// The two logos. The newsletter stores each as a picture plus a separate see-through mask,
// with the colour already multiplied by the mask (PDF "Matte"), so divide it back out.
// These are small (about 320px). A larger original from Simon replaces them: see README.
async function logo(rgbFile, maskFile, name, sizes) {
  const { data: rgb, info } = await sharp(path.join(SRC, rgbFile)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { data: a } = await sharp(path.join(SRC, maskFile)).extractChannel(0).raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const al = a[i];
    for (let c = 0; c < 3; c++) out[i * 4 + c] = al ? Math.min(255, Math.round((rgb[i * 3 + c] * 255) / al)) : 0;
    out[i * 4 + 3] = al;
  }
  for (const s of sizes) {
    const f = path.join(OUT, `${name}-${s}.webp`);
    await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).resize(s, s, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).webp({ quality: 86, alphaQuality: 90 }).toFile(f);
    console.log(`${name}-${s}`.padEnd(18), Math.round(fs.statSync(f).size / 1024) + "KB");
  }
  return { out, info };
}
const ydo = await logo(N + "img-28-305x296.jpg", N + "mask-ydo.png", "logo-ydo", [296, 160, 96]);
await logo(N + "img-26-329x319.jpg", N + "mask-hopebridge.png", "logo-hopebridge", [320, 160]);

// Browser tab and home screen icons, from YDO's own mark.
for (const s of [180, 96, 32]) {
  const f = path.join(OUT, `icon-${s}.png`);
  await sharp(ydo.out, { raw: { width: ydo.info.width, height: ydo.info.height, channels: 4 } })
    .resize(Math.round(s * 0.92), Math.round(s * 0.92), { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .extend({ top: Math.round(s * 0.04), bottom: s - Math.round(s * 0.92) - Math.round(s * 0.04), left: Math.round(s * 0.04), right: s - Math.round(s * 0.92) - Math.round(s * 0.04), background: "#ffffff" })
    .flatten({ background: "#ffffff" }).png().toFile(f);
}
fs.writeFileSync(path.join(OUT, "photos.json"), JSON.stringify(sizes, null, 1) + "\n");
console.log("done");
