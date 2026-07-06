// Capture each Genuary sketch as a high-resolution PNG by running it live in a
// headless browser. Also extracts the live <svg> outerHTML from sketch-0 for
// the zine's vector page (so we get a clean SVG with no inline position hacks).
//
// Output goes to ./zine-assets/

const puppeteer = require('puppeteer');
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'zine-assets');
const PORT = 4719;

// Sketches we need for the zine. sketch-0 is also exported as SVG (vector page).
const SKETCHES = [0, 1, 5, 10, 13, 15, 19, 20, 25, 28, 31];

// 1920x1080 capture, scaled 2x = 3840x2160 -- 16:9, plenty for A5 print.
const VIEW = { width: 1920, height: 1080, dpr: 2 };

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.svg':  'image/svg+xml',
  '.png':  'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.json': 'application/json'
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p.endsWith('/')) p += 'index.html';
      const fp = path.join(ROOT, p);
      if (!fp.startsWith(ROOT)) { res.writeHead(403).end(); return; }
      fs.readFile(fp, (err, data) => {
        if (err) { res.writeHead(404).end(); return; }
        res.writeHead(200, { 'Content-Type': MIME[path.extname(fp)] || 'application/octet-stream' });
        res.end(data);
      });
    });
    server.listen(PORT, () => resolve(server));
  });
}

(async () => {
  if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

  const server = await startServer();
  const browser = await puppeteer.launch({ headless: 'new' });

  for (const n of SKETCHES) {
    const url = `http://localhost:${PORT}/sketch-${n}/index.html`;
    const page = await browser.newPage();
    await page.setViewport({ width: VIEW.width, height: VIEW.height, deviceScaleFactor: VIEW.dpr });
    try {
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 20000 });
      // Give the sketch a moment to finish drawing.
      await new Promise(r => setTimeout(r, 1500));

      // For sketch 0, grab the live SVG markup and write a clean .svg
      if (n === 0) {
        const svgMarkup = await page.evaluate(() => {
          const s = document.querySelector('svg');
          if (!s) return null;
          if (!s.getAttribute('viewBox')) {
            const w = s.getAttribute('width') || 1920;
            const h = s.getAttribute('height') || 1080;
            s.setAttribute('viewBox', `0 0 ${w} ${h}`);
          }
          s.removeAttribute('style');
          s.setAttribute('preserveAspectRatio', 'xMidYMid meet');
          return s.outerHTML;
        });
        if (svgMarkup) {
          fs.writeFileSync(path.join(OUT, `sketch-${n}.svg`), '<?xml version="1.0" encoding="UTF-8"?>\n' + svgMarkup);
          console.log(`✓ sketch-${n}.svg (${(svgMarkup.length/1024).toFixed(1)} KB)`);
        }
      }

      // PNG screenshot for every sketch.
      const pngPath = path.join(OUT, `sketch-${n}.png`);
      await page.screenshot({ path: pngPath, type: 'png', clip: { x: 0, y: 0, width: VIEW.width, height: VIEW.height } });
      const size = fs.statSync(pngPath).size;
      console.log(`✓ sketch-${n}.png (${(size/1024).toFixed(0)} KB)`);
    } catch (e) {
      console.error(`✗ sketch-${n}: ${e.message}`);
    } finally {
      await page.close();
    }
  }

  await browser.close();
  server.close();
})();
