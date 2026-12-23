/**
 * Pastes the screenshots from tools/check.mjs into a few contact sheets, so a whole page can
 * be looked over at once. Run from the glazedweb repo so sharp resolves:
 *   cd C:/Users/hersh/Glazedweb/glazedweb && node C:/Users/hersh/Glazedweb/YDO/tools/sheet.mjs <prefix> [cols] [scale]
 * e.g. `desk-home` or `phone-partner`. Writes tools/out/sheet-<prefix>.jpg.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const sharp = createRequire("C:/Users/hersh/Glazedweb/glazedweb/package.json")("sharp");
const OUT = "C:/Users/hersh/Glazedweb/YDO/tools/out";
const [, , prefix, colsArg, scaleArg] = process.argv;
const files = fs.readdirSync(OUT).filter((f) => f.startsWith(prefix + "-") && f.endsWith(".png")).sort((a, b) => parseInt(a.match(/-(\d+)\.png$/)[1]) - parseInt(b.match(/-(\d+)\.png$/)[1]));
const first = await sharp(path.join(OUT, files[0])).metadata();
const scale = Number(scaleArg || 0.5), cols = Number(colsArg || 2);
const w = Math.round(first.width * scale), h = Math.round(first.height * scale);
const comps = [];
for (let i = 0; i < files.length; i++) comps.push({ input: await sharp(path.join(OUT, files[i])).resize(w, h).toBuffer(), left: (i % cols) * (w + 8), top: Math.floor(i / cols) * (h + 8) });
await sharp({ create: { width: cols * (w + 8), height: Math.ceil(files.length / cols) * (h + 8), channels: 3, background: "#ff00ff" } }).composite(comps).jpeg({ quality: 82 }).toFile(path.join(OUT, `sheet-${prefix}.jpg`));
console.log(files.length, "shots ->", `sheet-${prefix}.jpg`);
