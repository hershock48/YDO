/**
 * Builds the Youth Development Organization Uganda site from data.mjs.
 *
 *   node build.mjs
 *
 * Seven pages (front page, Hope Bridge, programs, about, partner, news, contact), the
 * before-launch list written to Simon, a 404, the link card source, sitemap.xml and
 * robots.txt. The output HTML is committed, so the site is plain files with nothing to
 * install and nothing to patch. There is deliberately no `build` script in package.json,
 * or Vercel looks for a `public` folder.
 *
 * The pattern is copied from linden/build.mjs. No page needs JavaScript: the phone menu
 * is a native <details>, so it is closed in the HTML and still opens with scripts off.
 *
 * Copy rules that apply to every string printed here (glaze.md, glaze/standards.md):
 * no em dashes, American spelling, no money amounts, and YDO speaks as "we".
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { site, ban, figures, campusFacts, films, enrollment, quote, campus, programs, needs, partners, strip, timeline, values, faq, news, confirm } from "./data.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const A = "/assets";
const SIZES = JSON.parse(fs.readFileSync(path.join(here, "assets/photos.json"), "utf8"));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const url = (p) => (p === "/" ? site.home + "/" : site.home + p);
const tel = "tel:" + site.phone.replace(/[^\d+]/g, "");
const mail = (subject, to = site.emails[0]) => `mailto:${to}?subject=${encodeURIComponent(subject)}`;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const fmtDate = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${MONTHS[m - 1]} ${d}, ${y}`; };
const XMAS = ban.christmas && new Date().toISOString().slice(0, 10) <= ban.christmas.until; // off after the fund closes
const YEAR = new Date().getFullYear(); // printed at build time; run the build again in January

// One photograph. Every <img> states its size, so nothing jumps while the page loads.
// Photographs with an 800px cut (tools/photos.mjs) offer it to phones through srcset.
const img = (name, alt, { eager = false, cls = "", sizes = "(min-width:860px) 50vw, 100vw", zoom = true } = {}) => {
  const [w, h, small] = SIZES[name];
  const set = small ? ` srcset="${A}/${name}-${small}.jpg ${small}w, ${A}/${name}.jpg ${w}w" sizes="${sizes}"` : "";
  return `<figure class="photo${cls ? " " + cls : ""}">${zoom ? `<a class="zoom" href="${A}/${name}.jpg" aria-label="${esc(alt)}. Open the full photograph.">` : ""}<img src="${A}/${name}.jpg"${set} alt="${esc(alt)}" width="${w}" height="${h}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>${zoom ? "</a>" : ""}</figure>`;
};
const paras = (list) => list.map((p) => `<p>${esc(p)}</p>`).join("");
const arrow = `<span aria-hidden="true">&rarr;</span>`;

const nav = [["Hope Bridge", "/hope-bridge"], ["Programs", "/programs"], ["About", "/about"], ["News", "/news"], ["Contact", "/contact"]];

const orgSchema = {
  "@context": "https://schema.org", "@type": "NGO", "@id": `${site.home}/#org`,
  name: site.name, alternateName: ["YDO Uganda", "YDO-UG"], url: site.home + "/",
  logo: `${site.home}${A}/logo-ydo-296.webp`, image: `${site.home}${A}/og.jpg`,
  slogan: site.tagline, foundingDate: String(site.since),
  founder: { "@type": "Person", name: site.founder.name },
  telephone: site.phone.replace(/\s/g, ""), email: site.emails[0],
  address: { "@type": "PostalAddress", streetAddress: site.office.line1, postOfficeBoxNumber: site.office.line2.replace(/^P\.O\. Box /, ""), addressLocality: site.office.city, addressCountry: "UG" },
  areaServed: `${site.campus.district}, ${site.campus.region}`,
  sameAs: [site.facebook],
};

function shell({ path: p, title, desc, body, current, noindex = false, card = "og" }) {
  const links = () => nav.map(([t, h]) => `<a href="${h}"${current === h ? ' aria-current="page"' : ""}>${t}</a>`).join("");
  const logo = `<a class="logo" href="/" aria-label="${esc(site.name)}, home"><img src="${A}/logo-ydo-96.webp" alt="" width="96" height="96"><span class="wm"><span class="full">Youth Development Organization</span><span class="abbr">YDO</span><span class="sub">Uganda</span></span></a>`;
  return `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${p === "/404" ? "" : `<link rel="canonical" href="${url(p)}">\n`}${noindex ? `<meta name="robots" content="noindex,nofollow">\n` : ""}<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url(p === "/404" ? "/" : p)}">
<meta property="og:image" content="${site.home}${A}/${card}.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Women and children of the community seated together outside a thatched home in Omoro District, Uganda">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b1826">
<link rel="icon" href="${A}/icon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="${A}/icon-96.png" sizes="96x96" type="image/png">
<link rel="apple-touch-icon" href="${A}/icon-180.png">
<link rel="preload" href="${A}/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${A}/fonts/cormorant.woff2" as="font" type="font/woff2" crossorigin>${p === "/" ? `\n<link rel="preload" href="${A}/fonts/cormorant-italic.woff2" as="font" type="font/woff2" crossorigin>` : ""}
<link rel="stylesheet" href="/site.css">
<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
${p === "/" ? `<script type="application/ld+json">${JSON.stringify(orgSchema)}</script>\n` : ""}</head><body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap">
  ${logo}
  <nav class="main" aria-label="Main">${links()}<a class="btn sm" href="/partner"${current === "/partner" ? ' aria-current="page"' : ""}>Give</a></nav>
  <div class="acts"><a class="btn sm" href="/partner"${current === "/partner" ? ' aria-current="page"' : ""}>Give</a><details class="mnav"><summary><span class="o">Menu</span><span class="c">Close</span></summary><div class="sheet">${links()}<a class="btn" href="/partner">Give and partner</a><a class="btn ghost" href="${tel}">Call ${site.phone}</a></div></details></div>
</div><div class="stripe" aria-hidden="true"></div></header>
<main id="main">
${body}
</main>
<footer class="foot"><div class="wrap">
  <p class="line">${esc(site.tagline)}</p>
  <div class="grid">
    <div class="about"><img src="${A}/logo-ydo-160.webp" alt="${esc(site.name)} logo" width="160" height="160" loading="lazy"><p>A community organization in Northern Uganda, at work since ${site.since}.</p></div>
    <div><b>The work</b><p><a href="/hope-bridge">Hope Bridge</a><br><a href="/programs">Programs</a><br><a href="/news">News</a><br><a href="/partner">Give and partner</a></p></div>
    <div><b>Reach us</b><p><a href="${tel}">${site.phone}</a><br>${site.emails.map((e) => `<a href="mailto:${e}">${e}</a>`).join("<br>")}<br><a href="${site.facebook}" rel="noopener">Facebook</a></p></div>
    <div><b>Find us</b><p>${esc(site.office.line1)}<br>${esc(site.office.line2)}, ${esc(site.office.city)}<br>${esc(site.office.country)}</p><p>Hope Bridge campus<br>${esc(site.campus.village)}<br>${esc(site.campus.district)}</p></div>
  </div>
  <div class="legal"><span>&copy; ${YEAR} ${esc(site.name)}. Registered in Gulu District, ${site.registration.number}.</span><span><a href="https://glazedweb.com" rel="noopener">Double Dipped by Glazed Web</a></span><span><a href="#main">Back to top</a></span></div>
</div></footer>
<script>${SCRIPT}</script>
</body></html>`;
}

// The top of an inside page. With `pic`, the photograph fills the right half on a desk and
// sits above the words on a phone.
const srcset = (name, sizes) => { const [w, , small] = SIZES[name]; return small ? ` srcset="${A}/${name}-${small}.jpg ${small}w, ${A}/${name}.jpg ${w}w" sizes="${sizes}"` : ""; };
const pageHero = (k, h, lead, { extra = "", pic = "", alt = "", actions = "" } = {}) => {
  const p = pic ? `<img class="ph-pic" src="${A}/${pic}.jpg"${srcset(pic, "(min-width:860px) 54vw, 100vw")} alt="${esc(alt)}" width="${SIZES[pic][0]}" height="${SIZES[pic][1]}" fetchpriority="high">` : "";
  return `<section class="page-hero${pic ? " has-pic" : ""}">${p}<div class="wrap">${extra}<div><p class="crumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>${h}</span></p><p class="k">${k}</p><h1>${h}</h1>${lead ? `<p class="lead">${lead}</p>` : ""}${actions ? `<div class="row">${actions}</div>` : ""}</div></div></section>`;
};
const needsList = (list, cls = "", ask = false) => `<ol class="needs${cls}">${list.map((n, i) => `<li><span class="num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><h3>${esc(n.name)}</h3><p>${esc(n.why)}</p>${ask ? `<p><a class="more" href="${mail("Helping with: " + n.name)}">Email us about this<span class="vh">: ${esc(n.name)}</span> ${arrow}</a></p>` : ""}</li>`).join("")}</ol>`;
const postCard = (n) => `<article class="post">${img(n.photo, "", { sizes: "(min-width:720px) 33vw, 100vw", zoom: false })}<p class="date">${n.dateLabel || fmtDate(n.date)}</p><h3><a href="/news#${n.id}">${esc(n.title)}</a></h3><p class="ex">${esc(n.body[0])}</p></article>`;
const partnerList = () => `<ul class="plist">${partners.map((x) => `<li><b>${x.href ? `<a href="${x.href}" rel="noopener">${esc(x.name)}</a>` : esc(x.name)}</b><span>${esc(x.where)}</span></li>`).join("")}</ul>`;
const reach = () => `<section class="band"><div class="wrap band-in"><div><h2>Write, call or come and see.</h2><p>Call ${site.phone} or write to ${site.emails[0]}.</p></div><div class="row"><a class="btn" href="/contact">Contact us</a><a class="btn ghost" href="${site.facebook}" rel="noopener">Follow on Facebook</a></div></div></section>`;
// One film. The film itself is not fetched until someone presses play. Its poster loads with
// the page even when it is far down, and three of them slowed the front page's first picture
// by half a second, so the front page carries one film and Hope Bridge carries the rest.
// (A lazy image behind a see-through player does not work: Chrome paints an empty player gray.)
// The only script on the site. It does two things.
// 1. Escape closes the open phone menu and puts focus back on its button.
// 2. Motion, for visitors who have not asked for less of it: the blocks named in RV rise
//    in as they scroll into view, and the figures named in TICK count up to the number
//    already written in the page. The script never changes that number: it wraps it in a
//    span, and the stylesheet hides the span's text for a second and draws a counter over
//    it (.tk in site.css). So a search engine, a screen reader or a saved copy of the page
//    always reads the true figure. If this script never runs, nothing is hidden.
const RV = ".head,.tile,.chart,.quote,.mosaic,.needs>li,.post,.give,.pgrid>*,.band4,.timeline li,.on-grid>a,.film,.gallery>.photo,.ways>article,.vision,.reach>article,.feed .entry,.faq,.prog .wrap>*";
const TICK = ".stats dt,.band4 dt,.bar .num";
const SCRIPT = `(function(){var d=document;
d.addEventListener("keydown",function(e){if(e.key!=="Escape")return;var m=d.querySelector(".mnav[open]");if(m){m.open=false;m.querySelector("summary").focus()}});
if(!("IntersectionObserver"in window)||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var N="${TICK}";
function tick(el){var t=el.firstChild;if(!t||t.nodeType!==3||el.dataset.t||!(window.CSS&&CSS.registerProperty))return;var m=/^(\\d+)(\\D*)$/.exec(t.data);if(!m)return;el.dataset.t=1;var v=+m[1],s=d.createElement("span");s.className="tk";s.dataset.s=m[2];s.style.setProperty("--f",v>1900&&v<2100?v-30:0);s.style.setProperty("--t",v);el.insertBefore(s,t);s.appendChild(t);
function done(){s.className=""}s.addEventListener("animationend",done);setTimeout(done,3000)}
var io=new IntersectionObserver(function(es){var i=0;es.forEach(function(e){var el=e.target;if(!e.isIntersecting){if(e.boundingClientRect.bottom<0){io.unobserve(el);el.classList.remove("rv")}return}io.unobserve(el);el.style.animationDelay=Math.min(i++,5)*70+"ms";el.classList.add("in");(el.matches(N)?[el]:[].slice.call(el.querySelectorAll(N))).forEach(tick)})},{rootMargin:"0px 0px -6% 0px"});
[].forEach.call(d.querySelectorAll("${RV}"),function(el){el.classList.add("rv");io.observe(el)});
[].forEach.call(d.querySelectorAll(".stats"),function(el){io.observe(el)});
d.documentElement.classList.add("mo")})()`.replace(/\n/g, "");

const filmMB = (k) => (fs.statSync(path.join(here, "assets/film", k + ".mp4")).size / 1048576).toFixed(1);
const film = (k) => `<figure class="film"><div class="fb"><video controls preload="none" playsinline poster="${A}/film/${k}.jpg" width="640" height="360" aria-label="${esc(films[k].label)}"><source src="${A}/film/${k}.mp4" type="video/mp4"><a href="${A}/film/${k}.mp4">Download this film (${filmMB(k)} MB)</a></video></div><figcaption>${esc(films[k].title)}<span>${films[k].len}, ${filmMB(k)} MB</span></figcaption></figure>`;
const NEXT = {
  hb: ["/hope-bridge", "Hope Bridge", "The school, the medical center and the training centre"],
  programs: ["/programs", "Programs", "Sponsorship, GAIN, WEEP and discipleship"],
  about: ["/about", "About YDO", "Our vision, our founder and where we work"],
  partner: ["/partner", "Give and partner", "What the campus needs before the 2027 school year"],
  news: ["/news", "News", "What has happened lately at Hope Bridge"],
  contact: ["/contact", "Contact", "Call, write or find us on Facebook"],
};
const onward = (...keys) => `<nav class="onward" aria-label="Keep reading"><div class="wrap"><p class="k">Keep reading</p><div class="on-grid">${keys.map((k) => { const [h, t, d] = NEXT[k]; return `<a href="${h}"><b>${t}</b><span>${d}</span><i aria-hidden="true">&rarr;</i></a>`; }).join("")}</div></div></nav>`;
const stripFig = (x, i, sizes, count) => `<figure><a class="zoom" href="${A}/${x.photo}.jpg" aria-label="${esc(x.alt)}. Open the full photograph."><img src="${A}/${x.photo}.jpg"${srcset(x.photo, sizes)} alt="${esc(x.alt)}" width="${SIZES[x.photo][0]}" height="${SIZES[x.photo][1]}" loading="lazy" decoding="async"></a><figcaption>${count ? `<span class="n">${i + 1}/${strip.length}</span>` : ""}${esc(x.cap)}</figcaption></figure>`;
// One part of the campus as a picture tile. The whole tile is the link.
const tile = (c) => `<article class="tile"><img src="${A}/${c.photo}.jpg"${srcset(c.photo, "(min-width:680px) 50vw, 100vw")} alt="" width="${SIZES[c.photo][0]}" height="${SIZES[c.photo][1]}" loading="lazy" decoding="async"><span class="go" aria-hidden="true">&rarr;</span><div class="tile-in"><p class="k">${esc(c.kind)}</p><h3><a href="/hope-bridge#${c.id}">${esc(c.name)}</a></h3><p>${esc(c.short)}</p></div></article>`;
const top = Math.max(...enrollment.map((e) => e.n));

// ------------------------------------------------------------------ front page
const home = () => `
<section class="hero">
  <picture class="hero-pic">
    <source media="(min-width:720px)" srcset="${A}/hero-1280.jpg 1280w, ${A}/hero.jpg 1920w" sizes="100vw">
    <img src="${A}/hero-phone.jpg" alt="Women and children of the community sit close together, laughing, in the shade of a thatched home" width="800" height="640" fetchpriority="high">
  </picture>
  <div class="wrap hero-in">
    <div>
      <p class="k">${esc(site.campus.district)}, ${esc(site.campus.region)}</p>
      <h1>Rebuilding a community after war, starting with <em>its children and their mothers.</em></h1>
      <p class="lead">${esc(site.name)} runs Hope Bridge School, a medical center and a vocational training centre in ${esc(site.campus.district)}. We have been doing this work since ${site.since}.</p>
      <div class="row"><a class="btn" href="/hope-bridge">See Hope Bridge</a><a class="btn ghost" href="/partner">What the campus needs</a></div>
    </div>
    <dl class="stats">
${figures.map((f) => `      <div><dt>${esc(f.n)}</dt><dd>${esc(f.label)}${f.when ? `<span>${esc(f.when)}</span>` : ""}</dd></div>`).join("\n")}
    </dl>
  </div>
</section>

<nav class="jump flat" aria-label="On this page"><div class="wrap"><a href="#campus">The campus</a><a href="#graduation">Graduation</a><a href="#needs">What we need</a><a href="#pictures">Pictures</a><a href="#news">News</a><a href="#give">Give</a></div></nav>

<section class="sec" id="campus"><div class="wrap">
  <div class="head"><p class="k">The campus</p><h2>Hope Bridge</h2><p class="lead">Most of our work happens on one campus. Children go to school here, families come for medical care, and adults learn a trade or learn to read.</p></div>
  <div class="bento">
${campus.map((c) => "    " + tile(c)).join("\n")}
  </div>
</div></section>

<section class="sec raised"><div class="wrap growth-in">
  <figure class="quote"><blockquote>&ldquo;${esc(quote.text)}&rdquo;</blockquote><figcaption>${esc(quote.from)}</figcaption></figure>
  <div class="chart"><h3>Enrollment at Hope Bridge School</h3>
    <div class="bars">
${enrollment.map((e) => `      <div class="bar${e.n === top ? " hi" : ""}"><span class="lbl">${esc(e.term)}</span><span class="num">${e.n}<span class="vh"> learners</span></span><span class="track"><span class="fill" style="width:${Math.round((e.n / top) * 1000) / 10}%"></span></span></div>`).join("\n")}
    </div>
    <p>Twenty-five children joined when Term III opened on September 14, 2026.</p>
  </div>
</div></section>

<section class="sec" id="graduation"><div class="wrap split">
  <div class="mosaic">
    ${img("graduates", "Children in black graduation gowns and caps walk along a red dirt road with their teachers")}
    ${img("blackboard", "A child in a graduation gown writes on a blackboard that reads: I am in top class. My school is Hope Bridge", { sizes: "(min-width:860px) 25vw, 50vw" })}
    ${img("band", "Children in graduation gowns and caps walk past a brass band at Hope Bridge School", { sizes: "(min-width:860px) 25vw, 50vw" })}
  </div>
  <div><p class="k">${fmtDate("2026-11-27")}</p><h2>The school's <em>first graduation</em></h2>
    <p>Hope Bridge School held its first graduation ceremony this November. The graduates walked the road to the school in caps and gowns.</p>
    <p>Graduates wrote on a blackboard in front of the crowd. One line read, "My school is Hope Bridge."</p>
    ${film("procession")}
    <p><a class="more" href="/hope-bridge#school">More films from graduation day ${arrow}</a></p></div>
</div></section>

<section class="sec raised"><div class="wrap split flip">
  ${img("mother", "A smiling mother carries her young daughter on her back")}
  <div><p class="k">Women and girls</p><h2>Programs for mothers and girls</h2>
    <p>Our logo carries the line "Saving children, fostering a mother's independence." Two of our programs are for women and girls.</p>
    <p>The Women Economic Empowerment Program helps women start small businesses. The Girls Advocacy and Information Network keeps girls in class through their periods.</p>
    <p><a class="more" href="/programs">All four programs ${arrow}</a></p></div>
</div></section>

<section class="sec paper" id="needs"><div class="wrap split start">
  <div><p class="k">Before the 2027 school year</p><h2>What Hope Bridge needs next</h2>
    <p class="lead">Enrollment grew by more than a third in one term, and the campus has to grow with it.</p>
    ${needsList(needs.slice(0, 4))}
    <p><a class="btn" href="/partner">See the full list</a></p></div>
  ${img("water", "A visitor from Be A Number carries two yellow jerrycans of water along a footpath, with two young girls walking beside him", { cls: "tall" })}
</div></section>

<section class="sec" id="pictures">
  <div class="wrap"><div class="head"><p class="k">In pictures</p><h2>Life at Hope Bridge</h2><p class="hint">Swipe sideways to see all ${strip.length} photographs.</p></div>
    <div class="pgrid">
${strip.map((x, i) => "      " + stripFig(x, i, "25vw", false)).join("\n")}
    </div></div>
  <div class="strip" tabindex="0" role="region" aria-label="Photographs from Hope Bridge. Scroll sideways for more.">
${strip.map((x, i) => "    " + stripFig(x, i, "(min-width:560px) 430px, 78vw", true)).join("\n")}
  </div>
</section>

<section class="sec raised" id="news"><div class="wrap">
  <div class="head"><p class="k">News</p><h2>Lately at Hope Bridge</h2></div>
  <div class="posts">${news.slice(0, 3).map(postCard).join("")}</div>
  <p class="after"><a class="more" href="/news">All news ${arrow}</a></p>
</div></section>

<section class="sec" id="give"><div class="wrap"><div class="give">
  <div class="give-in"><p class="k">Friends of YDO</p><h2>We do not do this alone.</h2>
    <p class="lead">People in the United States can give to this work through ${esc(ban.name)}, ${esc(ban.status)}, based in ${esc(ban.where)}.</p>
    <div class="row"><a class="btn" href="${ban.give}" rel="noopener">Give through ${esc(ban.short)}</a><a class="btn ghost" href="/partner">What the campus needs</a></div>
    ${XMAS ? `<p class="xmas"><b>Christmas at Hope Bridge.</b> Every child at the school is getting new clothes and shoes. <a href="${ban.christmas.url}" rel="noopener">The Christmas fund</a> is open until ${ban.christmas.untilLabel}.</p>` : ""}
    ${partnerList()}</div>
  ${img("partner", "Kevin Hershock of Be A Number hands a wrapped gift to a woman outside the tailoring classroom while other women look on")}
</div></div></section>
${reach()}`;

// ------------------------------------------------------------------ Hope Bridge
const hopeBridge = () => `
${pageHero("The campus in " + esc(site.campus.district), "Hope Bridge", "A school, a medical center and a vocational training centre, built side by side in " + esc(site.campus.village) + ".", { pic: "graduates", alt: "Children in black graduation gowns and caps walk along a red dirt road with their teachers", extra: `<img class="crest" src="${A}/logo-hopebridge-320.webp" alt="Hope Bridge School crest, with the motto Learning in Christ, Living with Purpose" width="320" height="320">` })}
<nav class="jump" aria-label="On this page"><div class="wrap">${campus.map((c) => `<a href="#${c.id}">${esc(c.name.replace("Hope Bridge ", ""))}</a>`).join("")}</div></nav>
<section class="sec tight"><div class="wrap">
  <dl class="band4">${campusFacts.map((f) => `<div><dt>${esc(f.n)}</dt><dd>${esc(f.label)}${f.when ? `<span>${esc(f.when)}</span>` : ""}</dd></div>`).join("")}</dl>
  <p class="src">These four figures are as reported by our partner ${esc(ban.name)}.</p>
</div></section>
${campus.map((c, i) => `
<section class="sec${i % 2 ? " raised" : ""}" id="${c.id}"><div class="wrap split${i % 2 ? " flip" : ""}">
  ${img(c.photo, c.alt)}
  <div><p class="k">${esc(c.kind)}</p><h2>${esc(c.name)}</h2>${paras(c.body)}<ul class="chips">${c.facts.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
</div>${c.id === "school" ? `
<div class="wrap"><div class="gallery">
  ${img("nursery", "Young children at red desks in a blue classroom while a teacher leans over one of them", { sizes: "(min-width:720px) 33vw, 100vw" })}
  ${img("band", "Children in graduation gowns and caps walk past a brass band at Hope Bridge School", { sizes: "(min-width:720px) 33vw, 100vw" })}
  ${img("classroom", "A teacher stands among learners seated at wooden desks in a blue classroom", { sizes: "(min-width:720px) 33vw, 100vw" })}
</div>
<div class="films">
  ${film("procession")}
  ${film("blackboard")}
  ${film("dancers")}
</div><p class="src">Graduation day, November 27, 2026, filmed on a phone by our team.</p></div>` : ""}${c.id === "literacy" ? `
<div class="wrap"><div class="gallery">
  ${film("literacy")}
  ${img("literacy-board", "A blackboard on a brick wall with the alphabet and syllables written in chalk")}
  ${img("literacy-writing", "A woman in a pink headscarf writes letters in an exercise book")}
</div></div>` : ""}</section>`).join("")}

<section class="sec paper"><div class="wrap narrow">
  <p class="k">Why they sit together</p><h2>One campus on purpose</h2>
  <p class="lead">A healthy child learns better. A mother who can read and earn is better able to keep her child in school. That is why the classrooms, the medical center and the training centre share one piece of ground.</p>
  <p>${esc(site.lodge)} <a href="/partner#help">Plan a visit</a>.</p>
  <p><a class="btn" href="/partner">What the campus needs</a></p>
</div></section>
${onward("programs", "news")}`;

// ------------------------------------------------------------------ programs
const programsPage = () => `
${pageHero("What we run", "Programs", "Alongside the Hope Bridge campus we run four programs, for children, girls, women and church leaders.", { pic: "classroom", alt: "A teacher stands among learners seated at wooden desks in a blue classroom" })}
${programs.map((g, i) => `
<section class="sec prog${i % 2 ? " raised" : ""}" id="${g.id}"><div class="wrap${g.photo ? ` split${i % 2 ? " flip" : ""}` : " narrow"}">
  ${g.photo ? img(g.photo, g.alt) : ""}
  <div><span class="prog-k" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><p class="k">${esc(g.who)}</p><h2>${esc(g.name)}</h2>${paras(g.body)}${g.link ? `<p><a class="btn" href="${g.link.href}" rel="noopener">${esc(g.link.text)}</a></p>` : ""}</div>
</div></section>`).join("")}

<section class="sec paper"><div class="wrap narrow">
  <p class="k">On the campus</p><h2>The school, the medical center and the training centre</h2>
  <p class="lead">Hope Bridge School, Hope Bridge Medical Center, the Vocational Training Centre and the adult literacy class have their own page.</p>
  <p><a class="btn" href="/hope-bridge">See Hope Bridge</a></p>
</div></section>
${onward("about", "partner")}`;

// ------------------------------------------------------------------ about
const about = () => `
${pageHero("Since " + site.since, "About YDO", "We are a community organization in Northern Uganda. We work with children with disabilities, orphans and other vulnerable children, and women.", { pic: "community", alt: "Women and children of the community sit close together in the shade of a thatched home" })}

<section class="sec"><div class="wrap narrow">
  <p class="k">Our vision</p>
  <blockquote class="vision">A world in which war-affected communities are rehabilitated and children are never involved in armed conflict.</blockquote>
  <p class="k">Our mission</p>
  <p class="lead">We rebuild communities that the war damaged, so that families can educate, care for and support their own children.</p>
</div></section>

<section class="sec raised"><div class="wrap split">
  ${img("children", "Four young children stand with their arms around each other outside a thatched home")}
  <div><p class="k">Where we work</p><h2>${esc(site.campus.district)}, ${esc(site.campus.region)}</h2>
    <p>The war in Northern Uganda lasted about twenty years and ended in 2006. At its worst, nearly two million people were living in displacement camps, and tens of thousands of children had been abducted.</p>
    <p>Families who went home had to start again. ${esc(site.campus.district)}, where Hope Bridge stands, was part of Gulu District until 2016. Our office is still in Gulu.</p></div>
</div></section>

<section class="sec"><div class="wrap narrow">
  <p class="k">Our years</p><h2>How we got here</h2>
  <ol class="timeline">${timeline.map((t) => `<li><b>${esc(t.year)}</b><p>${esc(t.text)}</p></li>`).join("")}</ol>
</div></section>

<section class="sec raised"><div class="wrap split flip">
  ${img("simon", "Simon Peter Wilobo, founder of YDO, standing among granite boulders in Northern Uganda", { cls: "tall" })}
  <div><p class="k">${esc(site.founder.role)}</p><h2>${esc(site.founder.name)}</h2>
    <p>Simon Peter Wilobo founded YDO and leads it. He is Acholi and grew up in Northern Uganda during the war. He has long worked in community service and child sponsorship.</p>
    <p>Today he leads a team of 30 local staff and volunteers. He and his wife are studying at Bible college together while they run YDO.</p>
    <p>You can reach him through the office on <a href="${tel}">${site.phone}</a>.</p></div>
</div></section>

<section class="sec paper"><div class="wrap two-col">
  <div><p class="k">Registration</p><h2>On the record</h2>
    <p>YDO is registered with ${esc(site.registration.body)}. Our registration number is ${site.registration.number}, issued in ${site.registration.date}.</p></div>
  <div><p class="k">What we hold to</p><h2>Our values</h2>
    <ul class="values">${values.map((v) => `<li>${v}</li>`).join("")}</ul></div>
</div></section>
${onward("hb", "partner")}`;

// ------------------------------------------------------------------ partner
const partner = () => `
${pageHero("Before the 2027 school year", "Give and partner", "Hope Bridge is growing faster than its buildings. This is what the campus needs, and how you can help.", { pic: "partner", alt: "Kevin Hershock of Be A Number hands a wrapped gift to a woman outside the tailoring classroom while other women look on", actions: `<a class="btn" href="${ban.give}" rel="noopener">Give through ${esc(ban.short)}</a><a class="btn ghost" href="#help">Ways to help</a>` })}

<section class="sec"><div class="wrap">
  <div class="head"><p class="k">The list</p><h2>What the campus needs</h2><p class="lead">Enrollment went from 65 to 90 in one term. These six things come first.</p></div>
  ${needsList(needs, " six", true)}
  <p class="src">Each link opens an email with the need named in it. If nothing opens, write to ${site.emails[0]}.</p>
</div></section>

<section class="sec raised" id="help"><div class="wrap">
  <div class="head"><p class="k">Ways to help</p><h2>How you can help</h2></div>
  <div class="ways">
    <article class="first"><h3>Give from the United States</h3><p>${esc(ban.name)} is ${esc(ban.status)}. Gifts made there support the work at Hope Bridge.</p><p><a class="btn" href="${ban.give}" rel="noopener">Give through ${esc(ban.short)}</a></p></article>
    <article><h3>Sponsor a child</h3><p>Sponsorship covers a child's schooling and medical care. You and the child write to each other.</p><p><a class="btn ghost" href="/programs#sponsorship">How sponsorship works</a></p></article>
    <article><h3>Take on a project</h3><p>A church, a club or a foundation can take on the well, a classroom block or the teachers' houses. Write to ${site.emails[0]} and we will talk it through.</p><p><a class="btn ghost" href="${mail("Taking on a project at Hope Bridge")}">Email us about a project</a></p></article>
    <article><h3>Visit</h3><p>Visitors are welcome at Hope Bridge. ${esc(site.lodge)} Write ahead to ${site.emails[0]} so that we can meet you.</p><p><a class="btn ghost" href="${mail("Visiting Hope Bridge")}">Email us about a visit</a></p></article>
  </div>
</div></section>

<section class="sec" id="be-a-number"><div class="wrap split">
  ${img("kevin", "Kevin Hershock of Be A Number stands beside an elder of the community under a large tree")}
  <div><p class="k">Our partner in the United States</p><h2>How ${esc(ban.short)} works with us</h2>
    <p>${esc(ban.founder)} started ${esc(ban.short)} in Michigan in ${ban.founded} and first came to Northern Uganda in ${ban.firstVisit}. ${esc(ban.short)} raises support in the United States. Our team in ${esc(site.campus.district)} plans and runs the work.</p>
    <p>Every ${esc(ban.short)} shirt carries a number, and every number belongs to a child at Hope Bridge. The person who wears the shirt enters the number at beanumber.org and meets that child.</p>
    ${XMAS ? `<p>This Christmas their supporters are giving every child at the school new clothes and shoes. The Christmas fund is open until ${ban.christmas.untilLabel}.</p>` : ""}
    <div class="row after">${XMAS ? `<a class="btn" href="${ban.christmas.url}" rel="noopener">Give to the Christmas fund</a>` : ""}<a class="btn${XMAS ? " ghost" : ""}" href="${ban.url}" rel="noopener">Visit beanumber.org</a></div></div>
</div></section>

<section class="sec raised" id="partners"><div class="wrap split flip">
  ${img("water", "A visitor from Be A Number carries two yellow jerrycans of water along a footpath, with two young girls walking beside him", { cls: "tall" })}
  <div><p class="k">Friends of YDO</p><h2>Who we work with</h2>
    ${partnerList()}</div>
</div></section>
<section class="sec" id="questions"><div class="wrap narrow">
  <p class="k">Before you give</p><h2>Questions people ask</h2>
  <div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</div>
</div></section>
${onward("hb", "news")}`;

// ------------------------------------------------------------------ news
const newsPage = () => `
${pageHero("Updates", "News", "What has happened at Hope Bridge, newest first.", { pic: "literacy-class", alt: "Women seated at small wooden desks, writing in exercise books during the adult literacy class" })}
<section class="sec"><div class="wrap">
  <div class="feed">
${news.map((n) => `  <article class="entry" id="${n.id}">${img(n.photo, n.alt)}<div><p class="date">${n.dateLabel || fmtDate(n.date)}</p><h2>${esc(n.title)}</h2>${paras(n.body)}</div></article>`).join("\n")}
  </div>
  <p class="after"><a class="btn ghost" href="${site.facebook}" rel="noopener">More on our Facebook page</a></p>
</div></section>
${onward("hb", "partner")}`;

// ------------------------------------------------------------------ contact
const contact = () => `
${pageHero("Reach us", "Contact", "Call, write or find us on Facebook. We are glad to hear from you.", { pic: "assembly", alt: "Learners and teachers at morning assembly outside the Hope Bridge School classroom block", actions: `<a class="btn" href="${tel}">Call ${site.phone}</a><a class="btn ghost" href="mailto:${site.emails[0]}">Email us</a>` })}
<section class="sec"><div class="wrap">
  <div class="reach">
    <article><p class="k">Phone</p><h2><a href="${tel}">${site.phone}</a></h2><p>Uganda is on East Africa Time, three hours ahead of GMT.</p></article>
    <article><p class="k">Email</p><h2 class="sm">${site.emails.map((e) => `<a href="mailto:${e}">${e}</a>`).join("<br>")}</h2></article>
    <article><p class="k">Office</p><h2 class="sm">${esc(site.office.line1)}<br>${esc(site.office.line2)}<br>${esc(site.office.city)}, ${esc(site.office.country)}</h2><p><a href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(site.office.line1 + ", " + site.office.city + ", " + site.office.country)}" rel="noopener">Directions to ${esc(site.office.line1)}</a></p></article>
    <article><p class="k">Hope Bridge campus</p><h2 class="sm">${esc(site.campus.village)}<br>${esc(site.campus.district)}<br>${esc(site.campus.region)}</h2></article>
  </div>
</div></section>

<section class="sec raised"><div class="wrap">
  <div class="head"><p class="k">Write to us about</p><h2>What would you like to talk about?</h2><p class="lead">Each button opens an email to us with the subject filled in. If nothing opens, write to ${site.emails[0]}.</p></div>
  <div class="row wraps">
    <a class="btn ghost" href="${mail("Sponsoring a child")}">Sponsoring a child</a>
    <a class="btn ghost" href="${mail("Taking on a project at Hope Bridge")}">Funding a project</a>
    <a class="btn ghost" href="${mail("Visiting Hope Bridge")}">Visiting Hope Bridge</a>
    <a class="btn ghost" href="${mail("Enrolling a child at Hope Bridge School")}">Enrolling a child</a>
    <a class="btn ghost" href="${mail("A question for YDO")}">Something else</a>
  </div>
</div></section>

<section class="sec"><div class="wrap two-col">
  <div><p class="k">Facebook</p><h2>Follow the work</h2><p>We post photographs and video from Hope Bridge there.</p><p><a class="btn" href="${site.facebook}" rel="noopener">Open our Facebook page</a></p></div>
  <div><p class="k">In the United States</p><h2>${esc(ban.name)}</h2><p>Our partner in ${esc(ban.where)} can answer questions about giving from the United States.</p><p><a class="btn ghost" href="${ban.url}" rel="noopener">Visit beanumber.org</a></p></div>
</div></section>`;

// ------------------------------------------------------------------ before launch
const beforeLaunch = () => `
${pageHero("For Simon", "Before this goes live", `Simon, this is the new site. Everything on it came from your newsletter, your Facebook page and the site you have now. These are the ${confirm.length} things only you can settle.`)}
<section class="sec"><div class="wrap narrow">
  <ol class="asks">${confirm.map((c) => `<li id="${c.id}"><h2>${esc(c.q)}</h2><p>${esc(c.why)}</p></li>`).join("")}</ol>
  <p class="after">Send answers to Kevin at <a href="mailto:kevin@glazedweb.com?subject=${encodeURIComponent("YDO site: answers")}">kevin@glazedweb.com</a>, in any order, a few at a time if that is easier.</p>
</div></section>`;

const notFound = () => `
${pageHero("Page not found", "That page is not here.", "It may have moved when the site was rebuilt.")}
<section class="sec"><div class="wrap narrow"><div class="row wraps"><a class="btn" href="/">Front page</a><a class="btn ghost" href="/hope-bridge">Hope Bridge</a><a class="btn ghost" href="/partner">Give and partner</a><a class="btn ghost" href="/contact">Contact</a></div></div></section>`;

// The link card, rendered to assets/og.jpg by `tools/check.mjs --card`.
const ogCard = () => `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="robots" content="noindex,nofollow"><title>Link card</title><link rel="stylesheet" href="/site.css">
<style>html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:#0b1826}
.c{position:relative;width:1200px;height:630px}
.c>img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 30%}
.c:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,24,38,0) 30%,rgba(11,24,38,.86) 74%,#0b1826 100%)}
.t{position:absolute;left:200px;right:200px;bottom:40px;z-index:1;text-align:center;color:#f4efe3;font:600 66px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:-.01em}
.t small{display:block;margin-top:12px;font:600 21px/1.3 "Inter",Arial,sans-serif;letter-spacing:.02em;color:#e3ab45}
.l{position:absolute;left:50%;top:26px;margin-left:-56px;width:112px;height:112px;z-index:1}</style></head>
<body><div class="c"><img class="bg" src="${A}/hero.jpg" alt=""><img class="l" src="${A}/logo-ydo-296.webp" alt=""><div class="t">Youth Development Organization Uganda<small>Hope Bridge, ${esc(site.campus.district)}</small></div></div></body></html>`;

const pages = [
  { file: "index.html", path: "/", current: "/", title: `${site.name} | Hope Bridge, ${site.campus.district}`, desc: `${site.short} runs Hope Bridge School, a medical center and a vocational training centre in ${site.campus.district}, ${site.campus.region}. Rebuilding a community after war since ${site.since}.`, body: home() },
  { file: "hope-bridge.html", path: "/hope-bridge", current: "/hope-bridge", title: `Hope Bridge School, Medical Center and Training Centre | ${site.short}`, desc: `Hope Bridge is ${site.short}'s campus in ${site.campus.district}: a nursery and primary school with 90 learners, a medical center, a tailoring classroom and an adult literacy class.`, body: hopeBridge() },
  { file: "programs.html", path: "/programs", current: "/programs", title: `Programs: sponsorship, GAIN, WEEP and discipleship | ${site.short}`, desc: `Child sponsorship, the Girls Advocacy and Information Network, the Women Economic Empowerment Program and pastor training, run by ${site.short} in Northern Uganda.`, body: programsPage() },
  { file: "about.html", path: "/about", current: "/about", title: `About ${site.short}: vision, founder and registration`, desc: `${site.name} was registered in Gulu District in ${site.since}. Read our vision and mission, meet founder ${site.founder.name}, and see where we work.`, body: about() },
  { file: "partner.html", path: "/partner", current: "/partner", title: `Give to ${site.short} or partner with us: what Hope Bridge needs for 2027`, desc: `Water, a classroom block, teachers' houses and more. See what the Hope Bridge campus needs before the 2027 school year and how to give, sponsor, fund a project or visit.`, body: partner() },
  { file: "news.html", path: "/news", current: "/news", title: `News from Hope Bridge | ${site.short}`, desc: `Updates from ${site.short}: the first graduation at Hope Bridge School, the new adult literacy class, enrollment reaching 90 and a vaccination day.`, body: newsPage() },
  { file: "contact.html", path: "/contact", current: "/contact", title: `Contact ${site.short} in Gulu and ${site.campus.district}`, desc: `Call ${site.phone}, email ${site.emails[0]}, or find ${site.short} on Facebook. Office on ${site.office.line1}, ${site.office.city}. Campus in ${site.campus.village}, ${site.campus.district}.`, body: contact() },
  { file: "before-launch.html", path: "/before-launch", current: "", noindex: true, title: `Before launch: ${confirm.length} things to confirm | ${site.short}`, desc: `The questions only YDO can answer before the new site goes live.`, body: beforeLaunch() },
  { file: "404.html", path: "/404", current: "", noindex: true, title: `Page not found | ${site.short}`, desc: `That page is not on the ${site.short} site.`, body: notFound() },
];

for (const p of pages) fs.writeFileSync(path.join(here, p.file), shell(p));
fs.writeFileSync(path.join(here, "og-card.html"), ogCard());

const listed = pages.filter((p) => !p.noindex);
fs.writeFileSync(path.join(here, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map((p) => `  <url><loc>${url(p.path)}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(here, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /before-launch\nDisallow: /og-card\n\nSitemap: ${site.home}/sitemap.xml\n`);

// Refuse to finish with a dash or a dollar sign in the copy. Both are house rules.
let bad = 0;
for (const p of pages) {
  const text = fs.readFileSync(path.join(here, p.file), "utf8").replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
  const hits = text.match(/[\u2013\u2014]|\$\d/g);
  if (hits) { bad += hits.length; console.log("!!", p.file, hits.join(" ")); }
}
console.log(`${pages.length} pages, sitemap.xml, robots.txt, og-card.html${bad ? `, ${bad} copy problems` : ""}`);
if (bad) process.exit(1);
