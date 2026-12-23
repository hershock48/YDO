// Tests the motion script against the running preview server on 4192.
// Start the preview server first, then run from the glazedweb repo so playwright-core resolves:
//   cd C:/Users/hersh/Glazedweb/glazedweb && node C:/Users/hersh/Glazedweb/YDO/tools/motion-test.mjs
import { pathToFileURL } from "node:url";
const LIB = pathToFileURL("C:/Users/hersh/Glazedweb/glazedweb/glaze/scripts/lib/browser.mjs").href;
const { loadChromium, launchOpts } = await import(LIB);
const chromium = await loadChromium();
const browser = await chromium.launch({ headless: true, ...launchOpts() });
const BASE = "http://127.0.0.1:4192";
const routes = ["/", "/hope-bridge", "/programs", "/about", "/partner", "/news", "/contact", "/before-launch", "/404"];
const NUMS = ".stats dt,.band4 dt,.bar .num";
const readNums = () => [...document.querySelectorAll(".stats dt,.band4 dt,.bar .num")].map((e) => e.firstChild.textContent);
let bad = 0;
const fail = (m) => { bad++; console.log("FAIL " + m); };

for (const [w, h, name] of [[1280, 900, "desk"], [390, 844, "phone"]]) {
  // 1. Motion on.
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  for (const route of routes) {
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(BASE + route, { waitUntil: "load" });
    const first = await page.evaluate(() => ({
      mo: document.documentElement.classList.contains("mo"),
      rv: document.querySelectorAll(".rv").length,
      nested: [...document.querySelectorAll(".rv")].filter((e) => e.parentElement.closest(".rv")).map((e) => e.className).slice(0, 5),
      hiddenInView: [...document.querySelectorAll(".rv:not(.in)")].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.top < innerHeight * 0.9 && r.bottom > 0; }).length,
    }));
    if (!first.mo) fail(`${name}${route} script did not switch motion on`);
    if (first.nested.length) fail(`${name}${route} nested blocks: ${first.nested.join(" | ")}`);
    const written = await page.evaluate(() => fetch(location.href).then((r) => r.text()).then((t) => { const d = new DOMParser().parseFromString(t, "text/html"); return [...d.querySelectorAll(".stats dt,.band4 dt,.bar .num")].map((e) => e.firstChild.textContent); }));
    // The text of every figure must be the written number at every moment, counting or not.
    for (let k = 0; k < 4; k++) {
      const now = await page.evaluate(readNums);
      if (now.join() !== written.join()) fail(`${name}${route} text read ${now.join(" ")} while counting, page says ${written.join(" ")}`);
      await page.waitForTimeout(150);
    }
    if (route === "/" && w === 1280) {
      await page.reload({ waitUntil: "load" });
      await page.waitForTimeout(350);
      const drawn = await page.evaluate(() => [...document.querySelectorAll(".tk")].map((e) => getComputedStyle(e).getPropertyValue("--n").trim()));
      console.log(`   home figures drawn 0.35s after load: ${drawn.join(" ") || "(not counting)"}   text: ${(await page.evaluate(readNums)).join(" ")}`);
      if (!drawn.length) fail("home figures did not count");
    }
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= total; y += Math.round(h * 0.7)) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(120); }
    await page.waitForTimeout(3300);
    const end = await page.evaluate(() => ({
      stuck: [...document.querySelectorAll(".rv:not(.in)")].filter((e) => e.getClientRects().length).map((e) => e.className + " / " + e.textContent.trim().slice(0, 30)),
      nums: [...document.querySelectorAll(".stats dt,.band4 dt,.bar .num")].map((e) => e.firstChild.textContent),
      faint: [...document.querySelectorAll(".rv.in")].filter((e) => e.getClientRects().length && getComputedStyle(e).opacity !== "1").length,
    }));
    if (end.stuck.length) fail(`${name}${route} still hidden after scrolling: ${end.stuck.slice(0, 4).join(" | ")}`);
    if (end.faint) fail(`${name}${route} ${end.faint} blocks not fully shown`);
    if (end.nums.join() !== written.join()) fail(`${name}${route} figures ended as ${end.nums.join(" ")} but the page says ${written.join(" ")}`);
    if (errors.length) fail(`${name}${route} ${errors[0]}`);
    console.log(`ok ${name}${route}`.padEnd(26), `${first.rv} blocks, ${first.hiddenInView} waiting in view at load, figures end ${end.nums.join(" ") || "(none)"}`);
    await page.close();
  }
  await ctx.close();

  // 2. A visitor who asked for less motion.
  const calm = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  for (const route of ["/", "/hope-bridge"]) {
    const page = await calm.newPage();
    await page.goto(BASE + route, { waitUntil: "load" });
    const s = await page.evaluate(() => ({ mo: document.documentElement.classList.contains("mo"), rv: document.querySelectorAll(".rv").length, nums: [...document.querySelectorAll(".stats dt,.band4 dt,.bar .num")].map((e) => e.firstChild.textContent), heroAnim: getComputedStyle(document.querySelector(".hero-pic img") || document.body).animationName }));
    if (s.mo || s.rv) fail(`${name}${route} motion ran for a reduced-motion visitor`);
    if (route === "/" && s.heroAnim !== "none") fail(`${name}${route} hero photo still moves under reduced motion`);
    console.log(`ok ${name}${route} reduced motion`.padEnd(34), `figures ${s.nums.join(" ")}`);
    await page.close();
  }
  await calm.close();

  // 3. JavaScript off.
  const off = await browser.newContext({ viewport: { width: w, height: h }, javaScriptEnabled: false });
  const page = await off.newPage();
  await page.goto(BASE + "/", { waitUntil: "load" });
  const html = await page.content();
  if (/class="[^"]*\brv\b/.test(html)) fail(`${name} blocks marked hidden with JavaScript off`);
  console.log(`ok ${name}/ JavaScript off`);
  await off.close();
}

// 4. Land on an anchor far down the page, then scroll back up: nothing above stays hidden.
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/#give", { waitUntil: "load" });
  await page.waitForTimeout(600);
  const above = await page.evaluate(() => [...document.querySelectorAll(".rv:not(.in)")].filter((e) => e.getClientRects().length && e.getBoundingClientRect().bottom < 0).length);
  if (above) fail(`anchor landing leaves ${above} blocks above the screen hidden`);
  console.log(`ok landing on /#give: ${above} hidden blocks above the screen`);
  await ctx.close();
}
await browser.close();
console.log(bad ? `${bad} FAILED` : "motion tests passed");
process.exit(bad ? 1 : 0);
