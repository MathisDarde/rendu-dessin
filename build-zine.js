// Build the big zine: a 16-page A5 saddle-stitched booklet.
// Outputs:
//   zine-reading.pdf  -> 16 A5 pages in reading order (preview)
//   zine-imposed.pdf  -> 8 A4 landscape pages, 2-up, ready to print duplex (long-edge flip)
//
// Art pages are full-bleed PNGs captured live by capture-sketches.js
// (run that first if you don't have ./zine-assets/*.png yet).

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const ASSETS = path.join(ROOT, 'zine-assets');
const SITE_URL = 'https://REPLACE-WITH-YOUR-DEPLOY-URL.vercel.app';

function dataUri(filePath) {
  const buf = fs.readFileSync(filePath);
  const ext = path.extname(filePath).slice(1).toLowerCase();
  const mime = ext === 'svg' ? 'image/svg+xml' : `image/${ext}`;
  return `data:${mime};base64,${buf.toString('base64')}`;
}

function readSvg(p) {
  return fs.readFileSync(p, 'utf8').replace(/<\?xml[^?]*\?>/, '').trim();
}

const QR_SVG = readSvg(path.join(ROOT, 'zine-qr.svg'));

// 1 vector + 10 raster pages.
const VECTOR = { num: 0, title: 'RADIAL SPIRE', prompt: 'Base sketch — 16 concentric hexagons, hook-style config.' };
const RASTERS = [
  { num: 1,  title: 'ONE RED THREAD',           prompt: '336 gray cells. One is outlined in blazing red.' },
  { num: 5,  title: 'SPELL "MORE"',             prompt: 'Small red circles arranged to spell the word "MORE".' },
  { num: 10, title: 'THE FOLD LINE',            prompt: 'A tight spiral at the top unravels into scattered dust.' },
  { num: 13, title: 'ONE-LINE THICKET',         prompt: 'Each thorny bush is one continuous line.' },
  { num: 15, title: 'GHOST SHAPES',             prompt: '260 nearly invisible shapes, visible only where they overlap.' },
  { num: 19, title: 'DEAD-END STREETS',         prompt: 'Sixteen streets. Every single one ends at a cul-de-sac.' },
  { num: 20, title: 'TILES THAT FLINCH',        prompt: 'Tiles pushed away from a fixed pressure point.' },
  { num: 25, title: 'THE INWARD TIDE',          prompt: 'A horizon that folds sideways instead of down.' },
  { num: 28, title: 'TWO TEXTURES, ONE SEAM',   prompt: 'Woven fabric on the left. Cracked earth on the right.' },
  { num: 31, title: 'OBJECTS ERASED, SHADOWS KEPT', prompt: 'Cast shadows. No object casting them.' }
];

// ---- PAGE BUILDERS ----

function pageCover() {
  return `
  <div class="page cover">
    <div class="cover-frame">
      <div class="cover-top">
        <div class="kicker">GENUARY · MMXXV</div>
        <div class="kicker">N°&nbsp;01</div>
      </div>
      <h1 class="cover-title">MAT<em>HIS</em><br>DAR<em>DE</em></h1>
      <div class="cover-meta">
        <div class="cover-sub">32 daily generative sketches.<br>One non-AI chatbot.<br>Hand coded.</div>
        <div class="cover-tag">A SADDLE-STITCHED ZINE</div>
      </div>
    </div>
  </div>`;
}

function pageColophon() {
  return `
  <div class="page text colophon">
    <div class="label">// COLOPHON</div>
    <h2>MATHIS<br>DARDE</h2>
    <p>This zine collects work from <b>Genuary 2025</b>, a community challenge that runs one prompt per day for the 31 days of January.</p>
    <p>It pairs with a website holding the live, interactive sketches and a non-AI <i>(RiveScript)</i> chatbot that talks about them.</p>
    <ul class="meta">
      <li><span>SITE</span><b>${SITE_URL.replace('https://','')}</b></li>
      <li><span>MAIL</span>dardemathis@gmail.com</li>
      <li><span>GITHUB</span>github.com/MathisDarde</li>
      <li><span>SCHOOL</span>IIM PARIS</li>
      <li><span>YEAR</span>2025</li>
    </ul>
    <div class="col-meta">SET IN TIMES + ARIAL NARROW + COURIER · PRINTED ON A4 · FOLDED · STAPLED · READ.</div>
  </div>`;
}

function pageAboutMe() {
  return `
  <div class="page text">
    <div class="label">// ABOUT ME</div>
    <h2>Hello.</h2>
    <p>I'm <b>Mathis Darde</b>, a student at IIM Paris. I write a lot of code and I draw a little — this zine is what happens when those two things sit next to each other for a month.</p>
    <p>My interest with generative art is the <em>rule</em>, not the picture. The picture comes for free if the rule is good. Every sketch in this booklet started as a one-line prompt and ended as a small JavaScript file pretending to draw.</p>
    <p>Every sketch here stays inside one restriction: red, off-white, and near-black — one palette, thirty-two different rules.</p>
    <div class="signature">— M.D.</div>
  </div>`;
}

function pageAboutProject() {
  return `
  <div class="page text">
    <div class="label">// ABOUT THE PROJECT</div>
    <h2>32 sketches.<br>31 days.</h2>
    <p><b>Genuary</b> is an open generative art challenge: one prompt per day, January, anything goes as long as it's <em>generated</em>.</p>
    <p>Constraints I set for myself: only SVG built by hand in plain JavaScript, no external assets, no AI image generation, one palette for all 32 pieces.</p>
    <p>Every piece is also reachable from the live site, where you can talk to a hand-written non-AI chatbot (RiveScript) that knows each sketch and can show it to you on command. Try <code>show 7</code>.</p>
    <p class="arrow">↘ <b>The QR code at the back of this zine takes you there.</b></p>
  </div>`;
}

// Full-bleed art page.
// `kind` is "VECTOR" or "RASTER", `n` is the sketch number, `bgImage` is the data URI.
function pageArt(n, title, prompt, kind) {
  const bgFile = kind === 'VECTOR'
    ? path.join(ASSETS, `sketch-${n}.svg`)
    : path.join(ASSETS, `sketch-${n}.png`);
  const bg = dataUri(bgFile);
  return `
  <div class="page art" style="background-image:url('${bg}')">
    <div class="art-overlay">
      <div class="art-corner-top">
        <span>DARDE · GENUARY 2025</span>
        <span>${kind} · N°&nbsp;${String(n).padStart(2,'0')}</span>
      </div>
      <div class="art-corner-bottom">
        <div class="art-num">S/${String(n).padStart(2,'0')}</div>
        <div class="art-titleblock">
          <div class="art-title">${title}</div>
          <div class="art-prompt">↘ ${prompt}</div>
        </div>
      </div>
    </div>
  </div>`;
}

function pageBack() {
  return `
  <div class="page back">
    <div class="back-top">
      <div class="kicker">SCAN ↘</div>
      <div class="kicker">VISIT THE LIVE SITE</div>
    </div>
    <div class="qr-wrap">
      <div class="qr">${QR_SVG}</div>
    </div>
    <div class="back-bottom">
      <div class="big">SCAN ME</div>
      <div class="url">${SITE_URL.replace('https://','')}</div>
      <div class="who">— MATHIS DARDE —</div>
    </div>
    <div class="back-foot">© 2025 · GENUARY ZINE · HAND CODED · SADDLE STITCHED</div>
  </div>`;
}

const pages = [
  pageCover(),                                                    // 1
  pageColophon(),                                                 // 2
  pageAboutMe(),                                                  // 3
  pageAboutProject(),                                             // 4
  pageArt(VECTOR.num, VECTOR.title, VECTOR.prompt, 'VECTOR'),     // 5
  ...RASTERS.map(r => pageArt(r.num, r.title, r.prompt, 'RASTER')), // 6..15
  pageBack()                                                      // 16
];

// ---- CSS ----

const CSS = `
  @page { margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #fff; color: #111; font-family: "Times New Roman", Times, serif; }
  .page {
    width: 148mm; height: 210mm;
    position: relative;
    overflow: hidden;
    background: #fff;
    page-break-after: always; break-after: page;
  }

  /* shared text-page system */
  .text { padding: 14mm 12mm 14mm 14mm; display: flex; flex-direction: column; }
  .label { font-family: "Courier New", monospace; font-size: 9pt; letter-spacing: .15em; color: #000; border-bottom: 1px solid #000; padding-bottom: 4px; margin-bottom: 14pt; text-transform: uppercase; }
  h2 { font-family: "Arial Narrow", Impact, sans-serif; font-weight: 900; font-size: 44pt; line-height: .92; margin: 0 0 14pt; letter-spacing: -.01em; }
  p { font-size: 11.5pt; line-height: 1.5; margin: 0 0 11pt; }
  .text em { font-style: italic; }
  .text code { font-family: "Courier New", monospace; background: #f1f1f1; padding: 1px 5px; border: 1px solid #ddd; font-size: 10.5pt; }
  .signature { margin-top: auto; font-family: "Courier New", monospace; font-size: 12pt; letter-spacing: .25em; align-self: flex-end; }
  .arrow { margin-top: auto; font-size: 13pt; }

  /* COVER */
  .cover { background: #0a0908; color: #f3ede4; }
  .cover-frame {
    margin: 6mm; padding: 12mm; height: calc(100% - 12mm);
    border: 2px solid #f3ede4; display: flex; flex-direction: column; justify-content: space-between;
    position: relative;
  }
  .cover-frame::before, .cover-frame::after {
    content: ""; position: absolute; left: 0; right: 0; height: 1px; background: #f3ede4;
  }
  .cover-frame::before { top: 28mm; }
  .cover-frame::after { bottom: 36mm; }
  .cover-top { display: flex; justify-content: space-between; }
  .kicker { font-family: "Courier New", monospace; font-size: 9pt; letter-spacing: .3em; }
  .cover-title {
    font-family: "Arial Narrow", Impact, sans-serif; font-weight: 900; font-size: 96pt; line-height: .82;
    margin: 0; letter-spacing: -.02em; transform: rotate(-1deg);
  }
  .cover-title em { font-style: normal; color: #e0263f; }
  .cover-meta { display: flex; justify-content: space-between; align-items: flex-end; }
  .cover-sub { font-family: "Times New Roman", serif; font-size: 13pt; line-height: 1.35; max-width: 75mm; }
  .cover-tag { font-family: "Courier New", monospace; font-size: 8pt; letter-spacing: .25em; writing-mode: vertical-rl; transform: rotate(180deg); }

  /* COLOPHON */
  .colophon h2 { font-size: 56pt; }
  .colophon ul.meta { padding: 0; margin: 14pt 0; list-style: none; border-top: 1px solid #000; }
  .colophon ul.meta li { display: flex; justify-content: space-between; padding: 6pt 0; border-bottom: 1px solid #000; font-family: "Courier New", monospace; font-size: 10pt; }
  .colophon ul.meta li span { color: #777; letter-spacing: .15em; }
  .col-meta { margin-top: auto; font-family: "Courier New", monospace; font-size: 7.5pt; letter-spacing: .15em; padding-top: 6pt; border-top: 1px solid #000; }

  /* ART PAGES — FULL BLEED */
  .art {
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
    background-color: #000;
    color: #fff;
  }
  .art-overlay {
    position: absolute; inset: 0;
    display: flex; flex-direction: column; justify-content: space-between;
    padding: 8mm 9mm;
    background:
      linear-gradient(to bottom, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 60%, rgba(0,0,0,.85) 100%);
  }
  .art-corner-top {
    display: flex; justify-content: space-between;
    font-family: "Courier New", monospace; font-size: 8pt; letter-spacing: .2em; color: #f3ede4;
    text-shadow: 0 0 4px rgba(0,0,0,.6);
  }
  .art-corner-bottom { display: flex; align-items: flex-end; gap: 6mm; }
  .art-num {
    font-family: "Arial Narrow", Impact, sans-serif; font-weight: 900;
    font-size: 90pt; line-height: .8; letter-spacing: -.02em;
    color: #e0263f;
    text-shadow: 4px 4px 0 #000;
  }
  .art-titleblock { padding-bottom: 4mm; flex: 1; min-width: 0; }
  .art-title {
    font-family: "Arial Narrow", Impact, sans-serif; font-weight: 900; font-size: 22pt; line-height: 1; letter-spacing: .01em;
    text-transform: uppercase; color: #fff;
    text-shadow: 2px 2px 0 #000;
  }
  .art-prompt {
    margin-top: 4pt;
    font-family: "Courier New", monospace; font-size: 9pt; line-height: 1.3; color: #f3ede4;
    text-shadow: 0 0 4px rgba(0,0,0,.7);
  }

  /* BACK COVER */
  .back { background: #e0263f; color: #0a0908; padding: 12mm; display: flex; flex-direction: column; }
  .back-top { display: flex; justify-content: space-between; }
  .qr-wrap { flex: 1; display: flex; align-items: center; justify-content: center; padding: 8mm 0; }
  .qr { width: 84mm; height: 84mm; background: #fff; padding: 4mm; border: 2px solid #0a0908; }
  .qr svg { width: 100%; height: 100%; display: block; }
  .back-bottom { text-align: center; font-family: "Courier New", monospace; }
  .back-bottom .big { font-family: "Arial Narrow", Impact, sans-serif; font-weight: 900; font-size: 36pt; letter-spacing: .04em; }
  .back-bottom .url { font-size: 12pt; margin-top: 2pt; }
  .back-bottom .who { margin-top: 8pt; font-size: 9pt; letter-spacing: .25em; }
  .back-foot { margin-top: 8mm; padding-top: 6pt; border-top: 1px solid #0a0908; font-family: "Courier New", monospace; font-size: 7.5pt; letter-spacing: .2em; text-align: center; }
`;

// ---- READING ORDER PDF ----

function buildReadingHtml() {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${CSS}</style></head><body>${pages.join('\n')}</body></html>`;
}

// ---- IMPOSED PDF (saddle stitch, 16pp -> 4 sheets) ----

const IMPOSITION = [
  [16, 1], [2, 15],
  [14, 3], [4, 13],
  [12, 5], [6, 11],
  [10, 7], [8, 9],
];

const IMPOSED_CSS = `
  @page { size: A4 landscape; margin: 0; }
  .sheet {
    width: 297mm; height: 210mm;
    display: flex;
    page-break-after: always; break-after: page;
    background: #fff;
  }
  .sheet > .page { box-shadow: none; }
`;

function buildImposedHtml() {
  const sheets = IMPOSITION.map(([L, R]) => `<div class="sheet">${pages[L-1]}${pages[R-1]}</div>`).join('\n');
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${CSS}\n${IMPOSED_CSS}</style></head><body>${sheets}</body></html>`;
}

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });

  {
    const page = await browser.newPage();
    await page.setContent(buildReadingHtml(), { waitUntil: 'networkidle0' });
    await page.pdf({
      path: path.join(ROOT, 'zine-reading.pdf'),
      width: '148mm', height: '210mm',
      printBackground: true,
      preferCSSPageSize: true,
    });
    await page.close();
    console.log('✓ zine-reading.pdf written');
  }

  {
    const page = await browser.newPage();
    await page.setContent(buildImposedHtml(), { waitUntil: 'networkidle0' });
    await page.pdf({
      path: path.join(ROOT, 'zine-imposed.pdf'),
      format: 'A4',
      landscape: true,
      printBackground: true,
      preferCSSPageSize: true,
    });
    await page.close();
    console.log('✓ zine-imposed.pdf written');
  }

  await browser.close();
})();
