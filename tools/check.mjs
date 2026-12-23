/**
 * Renders the link card and walks every page at 1280 and 390 through the local server in
 * tools/serve.mjs: page errors, console errors, horizontal overflow, broken images, 404s,
 * dashes, and bytes per page. Screenshots go to --out. Adapted from linden/tools/check.mjs.
 * The card is only re-rendered with --card, so a plain check never changes a committed file.
 * Run from the glazedweb repo so playwright-core resolves:
 *   cd C:/Users/hersh/Glazedweb/glazedweb && node C:/Users/hersh/Glazedweb/YDO/tools/check.mjs --out <dir>
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const LIB = pathToFileURL("C:/Users/hersh/Glazedweb/glazedweb/glaze/scripts/lib/browser.mjs").href;
const { loadChromium, launchOpts, arg } = await import(LIB);
const { start } = await import(pathToFileURL("C:/Users/hersh/Glazedweb/YDO/tools/serve.mjs").href);

const ROOT = "C:/Users/hersh/Glazedweb/YDO";
const OUT = arg("out", path.join(ROOT, "tools/out"));
fs.mkdirSync(OUT, { recursive: true });
const PORT = 4193, BASE = `http://127.0.0.1:${PORT}`;
const server = await start(PORT);
const chromium = await loadChromium();
const browser = await chromium.launch({ headless: true, ...launchOpts() });
const summary = { pages: {} };

// 1. The link card, with --card only.
summary.og = { bytes: 0 };
if (process.argv.includes("--card")) {
  const src = "og-card", out = "og";
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(`${BASE}/${src}.html`, { waitUntil: "load" });
  await page.waitForTimeout(300);
  const og = path.join(ROOT, `assets/${out}.jpg`);
  await page.screenshot({ path: og, type: "jpeg", quality: 84 });
  await page.screenshot({ path: path.join(OUT, `${out}-center-630.jpg`), type: "jpeg", quality: 84, clip: { x: 285, y: 0, width: 630, height: 630 } });
  summary.og.bytes += fs.statSync(og).size;
  await page.close();
}

// 2. Every page, two widths.
const routes = ["/", "/hope-bridge", "/programs", "/about", "/partner", "/news", "/contact", "/before-launch", "/404"];
for (const [w, h, name] of [[1280, 900, "desk"], [390, 844, "phone"]]) {
  const context = await browser.newContext({ viewport: { width: w, height: h } });
  for (const route of routes) {
    const page = await context.newPage();
    const errors = [], failed = [];
    let bytes = 0, requests = 0;
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 140)));
    page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text().slice(0, 140)); });
    page.on("response", async (r) => { requests++; if (r.status() >= 400) failed.push(r.status() + " " + r.url().replace(BASE, "")); try { const b = await r.body(); bytes += b.length; } catch {} });
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: "html{scroll-behavior:auto !important} " });
    const slug = route.slice(1) || "home";
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    const stops = route === "/" ? [0, 0.14, 0.3, 0.46, 0.62, 0.78, 0.94] : [0, 0.35, 0.7];
    for (let i = 0; i < stops.length; i++) {
      await page.evaluate((y) => window.scrollTo(0, y), Math.round(total * stops[i]));
      await page.waitForTimeout(900); // blocks rise in over 0.7s, so wait for them to land
      await page.screenshot({ path: path.join(OUT, `${name}-${slug}-${i}.png`) });
    }
    // A photograph in the sideways strip loads only once it is scrolled to, so walk the strip and the page first.
    for (let y = 0; y < total; y += 500) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(60); }
    await page.evaluate(() => document.querySelector(".strip")?.scrollIntoView({ block: "center" }));
    for (let x = 0; x <= 4000; x += 350) { await page.evaluate((v) => document.querySelectorAll(".strip").forEach((s) => { s.scrollLeft = v; }), x); await page.waitForTimeout(120); }
    await page.waitForLoadState("networkidle");
    await page.evaluate(() => document.querySelectorAll(".strip").forEach((s) => { s.scrollLeft = 0; }));
    await page.waitForTimeout(300);
    const m = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth,
      broken: [...document.images].filter((i) => i.getClientRects().length && (!i.complete || i.naturalWidth === 0)).map((i) => i.getAttribute("src")),
      h1: document.querySelector("h1")?.innerText, title: document.title,
      emDash: (document.body.innerText.match(/[\u2014\u2013]/g) || []).length,
    }));
    summary.pages[`${name}${route}`] = { ...m, errors, failed, requests, kb: Math.round(bytes / 1024), overflow: m.scrollWidth > m.clientWidth };
    await page.close();
  }
  await context.close();
}
await browser.close(); server.close();
fs.writeFileSync(path.join(OUT, "summary.json"), JSON.stringify(summary, null, 2));
const bad = Object.entries(summary.pages).filter(([, v]) => v.errors.length || v.failed.length || v.overflow || v.broken.length || v.emDash);
console.log("og", summary.og.bytes, "bytes");
for (const [k, v] of Object.entries(summary.pages)) console.log(k.padEnd(22), String(v.kb).padStart(5) + "KB", String(v.requests).padStart(3) + " req", v.overflow ? "OVERFLOW " + v.scrollWidth : "", v.errors.length ? "ERR " + v.errors.length : "", v.failed.length ? "FAIL " + v.failed.join(",") : "", v.broken.length ? "BROKEN " + v.broken.join(",") : "", v.emDash ? "EMDASH " + v.emDash : "");
console.log(bad.length ? `\n${bad.length} page renders need attention` : "\nall clean");
