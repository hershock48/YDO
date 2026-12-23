# Youth Development Organization Uganda

The website for Youth Development Organization Uganda (YDO), the community organization in
Northern Uganda that runs Hope Bridge School, Hope Bridge Medical Center and the Hope Bridge
Vocational Training Centre in Omoro District. YDO is the partner in Uganda of Be A Number,
International.

This is a rebuild made in December 2026. It is a demo until Simon Peter Wilobo, who founded
and leads YDO, has read it and answered the questions on `/before-launch`.

## What it is

Plain HTML and one stylesheet. No framework and no install step. The phone menu is a native
`<details>` element. The only JavaScript is one short script at the foot of each page, about 1.5 kilobytes. It
closes the open phone menu when Escape is pressed, and it runs the motion: blocks rise in
as they scroll into view, the figures count up, and the enrollment bars grow. Kevin asked
for both on 2026-12-23. With JavaScript off, or for a visitor whose device asks for less
motion, nothing is hidden and every number reads as written. While a figure counts, the
number in the page's text does not change: the stylesheet draws the count over it. An
earlier version rewrote the text itself, and a slow or background tab could then show a
wrong figure for a few seconds.

Headlines, numbers and quotations are set in Cormorant Garamond. Everything else is Inter.
Both are open-license fonts served from `assets/fonts`.

| Page | File | What it carries |
| --- | --- | --- |
| `/` | `index.html` | Who YDO is, the campus in four picture tiles, an enrollment chart, the first graduation, the needs, a row of photographs, latest news, giving |
| `/hope-bridge` | `hope-bridge.html` | The school, the medical center, the vocational centre, adult literacy |
| `/programs` | `programs.html` | Child sponsorship, GAIN, WEEP, Gospel Discipleship |
| `/about` | `about.html` | Vision, mission, where YDO works, a timeline, Simon, registration, values |
| `/partner` | `partner.html` | The six needs and four ways to help |
| `/news` | `news.html` | Five dated updates |
| `/contact` | `contact.html` | Phone, email, office, campus, Facebook |
| `/before-launch` | `before-launch.html` | The questions for Simon. Not indexed. |
| any other address | `404.html` | A real not-found page with links out |

Old addresses redirect in `vercel.json`: `/contact-us`, `/impact`, `/partnership`.

## How to run it

Node is the only requirement. Nothing to install.

```
node build.mjs          # writes every .html page, sitemap.xml and robots.txt from data.mjs
node tools/serve.mjs    # serves the folder at http://127.0.0.1:4192
```

In the Claude desktop app the same server is the `ydo` entry in
`C:/Users/hersh/Glazedweb/.claude/launch.json`.

The pages are committed, so the host serves them as they are. `vercel.json` sets
`"framework": null` because the Vercel project was created for the old Next.js app.

`node build.mjs` stops with an error if any page contains a long dash or a dollar amount.

The two tools below borrow `sharp` and Playwright from the `glazedweb` checkout beside this
one (`C:/Users/hersh/Glazedweb/glazedweb`). They are for the studio's machine only.

```
node tools/photos.mjs         # cuts every photograph and logo in assets/ from _src/
node tools/check.mjs --card   # renders every page at desktop and phone width, reports
                              # errors, and writes the link card to assets/og.jpg
```

## Where the content lives

`data.mjs` holds every fact: names, numbers, dates, addresses, program text, the needs, the
news items and the questions for Simon. A correction is one edit there and then
`node build.mjs`. Page layout and the few sentences that join the facts are in `build.mjs`.
Colors, type and spacing are in `site.css`.

To add a news item, add an entry at the top of `news` in `data.mjs` with a date, a title, a
photo name from `assets/` and one or two sentences, then run `node build.mjs`.

### Where each fact came from

All three sources are YDO's own. Each fact in `data.mjs` is tagged with one.

- **NL**: YDO-Uganda Quarterly Impact Newsletter, July to September 2026 (PDF). Enrollment
  (65, then 25 new, then 90), Term III opening on September 14, 2026, the vaccination day,
  the medical center, and the first five needs.
- **FB**: facebook.com/youthdevelopmentorganizationuganda, posts read on 2026-12-22. The
  first graduation on November 27, 2026, the adult literacy class opening on December 1,
  2026 in Yito Duny Village, 20 learners on day four, the library, computer lab and desks,
  the office address, and the three partners.
- **OLD**: the site at theyouth.world as it stood on 2026-12-22. Vision, mission, the four
  programs, the six values, the Gulu District registration and the contact details.

The paragraph about the war on `/about` is general history, not a YDO source. Simon should
read it closely.

### What is not confirmed

Sixteen questions print on `/before-launch`, written to Simon. The footer of every page
counts them and links there. Take the footer line and that page down once he has answered.

Kevin settled two on 2026-12-22: enrollment is 90, and (269) 274-3203 on the old site is his
own number in Michigan.

The ones that change what the site says: whether the whole campus is in Yito Duny Village, which trades the vocational centre teaches (the site says tailoring only), whether
all four programs are running, and which email address is read every day.

## Photographs

Thirteen photographs come from Be A Number's public site and four from the newsletter. The
originals sit in `_src/`, which is not in the repository. `tools/photos.mjs` crops them, and
`sharp` drops all camera data on the way out, so no file in `assets/` carries a location.

Each crop was looked at full size. File names in Be A Number's folders do not describe what
the pictures show, so every caption and alt text here was written from the picture itself.

Kevin gave consent for these photographs to be used on this site on 2026-12-22. They show
children and families at Hope Bridge.

The two logos were lifted out of the newsletter PDF and are small (296 and 320 pixels). The
original files are on the list for Simon.

## Color and contrast

The navy, teal and gold are the three colors of YDO's newsletter. The crimson and sky blue
in the stripe under the header are the two colors of the logo, used as decoration only.
Crimson on the navy measures 3.6 to 1, which is too dim for words.

Measured ratios (WCAG AA needs 4.5 for body text):

| Text | on `--ink` #0b1826 | on `--ink2` #11233a | on `--ink3` #1b344f |
| --- | --- | --- | --- |
| `--head` #f4efe3 | 15.6 | 13.8 | 11.1 |
| `--body` #d5dde6 | 13.1 | 11.6 | 9.3 |
| `--mute` #a9b7c6 | 8.8 | 7.8 | 6.2 |
| `--gold` #e3ab45 | 8.7 | 7.7 | 6.2 |
| `--teal` #62cbbd | 9.2 | 8.1 | 6.5 |

| Text on `--paper` #f4efe3 | Ratio |
| --- | --- |
| `--pink` #14263a (headings) | 13.4 |
| `--pbody` #2b3b4d | 10.0 |
| `--pmute` #4b5a6b | 6.2 |
| `--pteal` #0b5f57 | 6.6 |
| `--pgold` #74500a | 6.3 |

The gold button carries `--ink` text at 8.7.

The names on the picture tiles sit on photographs, which the auditor cannot measure. Each tile
has a navy shade behind its words (72% to 96% opaque) and was looked at on a desk and a phone.

## Traps

**The address is `www.ydo-ug.com`.** Kevin bought `ydo-ug.com` through Vercel on
2026-12-23 and made it the main address. The bare `ydo-ug.com` forwards to `www` in the
Vercel project's domain settings. `www.theyouth.world`, the address until then, forwards to
`www.ydo-ug.com` by the first redirect in `vercel.json`.

**The old domain is running out.** `theyouth.world` is registered at WordPress.com
(Automattic) and its registration ends on 2026-12-29. Kevin does not plan to keep paying
for it. Once it lapses, the forward from `www.theyouth.world` stops and that redirect line
can come out. The bare `theyouth.world` never pointed here: it is held by another Vercel
account and serves an older single-page build with template figures on it.

**No mailbox at the old domain.** Mail to `info@theyouth.world` bounced on 2026-12-23, so
the site lists only the Gmail address.

**Merging to `main` deploys to `www.ydo-ug.com`.** The Vercel project `ydo` builds
production from `main`. Nothing goes to `main` without Kevin.

**The Vercel project still has the Next.js preset.** `vercel.json` overrides it with
`"framework": null`. If a deployment fails looking for a Next build, change the preset to
"Other" in the project settings.

**No money on this site.** No totals and no price per child, because the site is read in
Uganda. The build fails on a dollar amount.

**A Michigan phone number is on the old site.** (269) 274-3203 was listed as a YDO contact.
It is Kevin's number at Be A Number, not a YDO line, so it stays off unless he asks for it.

**The contact page has no form.** The buttons open an email with the subject filled in.
A form needs an inbox Simon reads and a sending service, and neither is settled.

**`sharp` and Playwright are borrowed.** `tools/photos.mjs` and `tools/check.mjs` load them
from the `glazedweb` checkout. They fail on a machine without it. The site does not need
either to build or to run.

**Git Bash rewrites a bare `/`.** When passing routes to the Glaze harnesses from Git Bash,
set `MSYS_NO_PATHCONV=1` or the home route becomes `C:/Program Files/Git/`.

## Decisions

- **Static pages, not Next.js.** The old draft was a Next app with seven text pages. YDO
  needs a site that loads on a slow phone connection and that a person can correct by
  editing one file. The front page is about 1.1MB with every photograph scrolled into view, and each
  photograph below the first screen loads only when it is reached.
- **Dark navy ground.** It is the navy of YDO's own newsletter and it lets the photographs
  carry the page. One cream band per page breaks it up.
- **A serif for headlines.** The first pass was Inter throughout and read like any template.
  Cormorant Garamond gives the headlines and numbers a voice, with gold italics for the
  few words that matter most. The fallback is Georgia drawn at 89.4% so lines do not rewrap
  when the font arrives.
- **Photographs lead every page.** The campus is four picture tiles, inside pages open on a
  photograph, and the front page shows eight more. On a phone they sit in a row that
  slides sideways, numbered 1/8 to 8/8. On a desk they are a grid, because a mouse has no
  easy way to scroll sideways. Both are in the HTML and CSS shows one, so
  `tools/check.mjs` only tests the pictures that are on screen.
- **The main action is always in reach.** On a phone the name in the header shortens to
  YDO so a Partner button fits beside the menu. The menu opens the full width of the
  screen. On Hope Bridge the links to the four parts of the campus stay under the header
  on a desk and slide sideways on a phone.
- **Every inside page ends with two places to go next**, above the contact band.
- **Pages open fast and change smoothly.** A speculation rule lets the browser fetch a page
  when a pointer rests on its link, and a view transition cross-fades between pages. Both
  are plain HTML and CSS. A browser that knows neither ignores them.
- **Films.** Four short films that Simon's team shot on a phone and sent to Kevin by
  WhatsApp: three from graduation day and one of the adult literacy class. The front page
  carries one and Hope Bridge carries all four. A film is not fetched until someone presses
  play, but its poster loads with the page, and three posters on the front page slowed its
  first picture by half a second. Each film was cut with ffmpeg (already in
  `Glazedweb\_tools`), which also strips the location data:
  `ffmpeg -i in.mp4 -map_metadata -1 -vf scale=640:360 -c:v libx264 -crf 30 -maxrate 480k -bufsize 960k -preset slow -pix_fmt yuv420p -c:a aac -b:a 48k -ac 1 -movflags +faststart out.mp4`
- **Be A Number's figures are used and marked.** Six acres, 30 staff and volunteers, more
  than 700 patients in 2025 and 68 adults trained in 2025 come from beanumber.org/founder,
  not from YDO. The Hope Bridge page says so under the figures, `data.mjs` tags each one
  `BAN`, and `/before-launch` asks Simon to confirm them. Kevin confirmed on
  2026-12-23 that 380 is the school's capacity, so that is on the site too. He had the other two
  claims on that page added the same day: 60 women in training and the visitors' lodge.
- **Trades.** Kevin, 2026-12-23: the Vocational Training Centre has offered tailoring and
  construction, and hopes to add more.
- **The Christmas fund has an end date.** `ban.christmas.until` in `data.mjs` is
  2026-12-31. A build after that date drops the Christmas lines from the front page and the
  partner page, so run `node build.mjs` in January.
- **The partner page tells how Be A Number works with YDO**, with Kevin's photograph, the
  numbered shirts and this year's Christmas gift. No amounts.
- **Usability pass, 2026-12-23.** The site was checked against Nielsen's ten heuristics.
  What changed: the header button says Give; the page is "Give and partner" everywhere;
  inside pages show "Home / page" above the title; a tap outside the open phone menu closes
  it (the shade is a pseudo-element of the menu button, still no JavaScript); photographs
  open at full size; every need has its own email link and the address is printed wherever
  a button opens an email; films show their size; the partner page answers five donor
  questions; the footer no longer shows the demo line (`/before-launch` is reached by its
  address); inside pages no longer repeat the contact band above the footer.
- **Buttons that leave the site carry an arrow**, so nobody is surprised to land on
  beanumber.org or Facebook.
- **Hope Bridge first.** The old site led with a list of programs. Everything YDO has
  reported in 2026 happened on the campus, so the campus leads and the programs follow.
- **Giving goes through Be A Number.** YDO has no way to take a gift online. People in the
  United States are sent to beanumber.org/donate.
- **Dates on the numbers.** Each figure on the home page carries its date, because
  enrollment moves every term.

## Checked on 2026-12-23

Run against the local server with the Glaze harnesses from the `glazedweb` checkout.

- `audit.mjs`, 8 routes at 390 and 1440: 0 accessibility violations, no overflow, no console
  errors, no 4xx.
- `width-check.mjs`, 8 routes at 320 and 768: 0 violations, no overflow.
- `perf-check.mjs`, slow-phone profile: slowest Largest Contentful Paint 2148ms
  (`/hope-bridge`), largest layout shift 0.0528 (`/`), 0KB of JavaScript on every route.
- `tools/check.mjs`: all 9 routes clean at 1280 and 390.

## Launch checklist

From `glaze/launch.md`. Ticked boxes were measured. Unticked boxes are still open.

### Correctness

- [x] Zero accessibility violations from the auditor at 390px and 1440px on every route.
- [x] Zero console errors, zero 4xx, on every route. (Local. Repeat on the deployment.)
- [x] No PLACEHOLDER text. Open facts are on `/before-launch`.
- [x] No form on the site, so nothing to submit. See Traps.
- [x] No remote data source.
- [x] Every heading, button and body run measured for contrast. See the tables above.

### The visitor's experience

- [x] Checked at 320, 390, 768 and 1440 wide.
- [x] Reduced motion produces a complete page: no block is hidden and no number counts.
- [x] With JavaScript off every link works and every block shows. The one script adds
      the Escape key to the phone menu and the motion.
- [x] A real 404 in the site's own design, with links out.
- [x] Keyboard: focus visible on every interactive element, skip link first in tab order.
- [x] LCP under 2.5s, CLS under 0.1, JavaScript under 150KB. (Local. Repeat on the live address.)
- [ ] Looked at on a real iPhone and a real Android phone.

### Search and sharing

- [x] Every route has its own title and meta description.
- [x] `og:image` resolves on the live address, `www.ydo-ug.com/assets/og.jpg`.
- [x] Canonical URL points at `www.ydo-ug.com`.
- [x] Organization structured data (type NGO) on the home page.
- [x] `sitemap.xml` and `robots.txt` present. `.vercel.app` hosts send `noindex`.
- [ ] Favicon set. PNG icons at 32, 96 and 180 are linked from every page. There is no
      `favicon.ico` yet, and the icons are cut from the small newsletter logo.

### Security and handover

- [ ] HTTPS enforced on both the bare and the `www` address. Depends on the DNS change.
- [x] `npm audit`: nothing to review. The project has no dependencies.
- [x] No secret in the repo.
- [ ] Studio credit placed ("Double Dipped by Glazed Web" in the footer) and Simon told it is there.
- [x] README written.

### Still to do before launch

- [ ] Simon answers the fifteen questions on `/before-launch`.
- [x] Photograph consent. Kevin, 2026-12-22.
- [ ] Original logo files received and the icons recut.
- [ ] The bare address pointed at this project.
- [ ] The footer demo line and `/before-launch` removed.
