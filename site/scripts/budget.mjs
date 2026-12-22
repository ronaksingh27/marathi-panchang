// Fails the build if a performance budget is exceeded (see README "Performance budget").
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
const DIST = path.resolve('dist');
const HTML_BR = 14 * 1024, PAGE = 100 * 1024, JS = 10 * 1024;
const brq = (b, q) => zlib.brotliCompressSync(b, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: q } }).length;
// Quality 11 is very slow. A page that already fits at quality 5 meets the budget; only the others need 11.
const br = (b) => { const s = brq(b, 5); return s > HTML_BR ? brq(b, 11) : s; };
const gz = (b) => zlib.gzipSync(b, { level: 9 }).length;
const jsSize = Object.fromEntries(['app.js', 'my-dates.js'].map((f) => [f, gz(fs.readFileSync(path.join(DIST, f)))]));
const sizes = [];
let fails = [], n = 0;
function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) {
      n++; const buf = fs.readFileSync(p), s = br(buf);
      sizes.push({ f: p, s });
      if (s > HTML_BR) fails.push(`${p}: HTML ${s} B br > ${HTML_BR}`);
      const html = buf.toString();
      if (/<img\b/.test(html) && !p.includes('/og/')) fails.push(`${p}: raster image on a content page`);
      const js = [...html.matchAll(/<script[^>]*src="\/([^"]+\.js)"/g)].reduce((a, m) => a + (jsSize[m[1]] || 0), 0)
        + [...html.matchAll(/<script(?![^>]*(?:src=|type="application\/(?:ld\+)?json"|type="speculationrules"))[^>]*>([\s\S]*?)<\/script>/g)].reduce((a, m) => a + gz(Buffer.from(m[1])), 0);
      if (js > JS) fails.push(`${p}: JS ${js} B gz > ${JS}`);
      if (s + js > PAGE) fails.push(`${p}: page weight > ${PAGE}`);
    }
  }
}
walk(DIST);
// Report the largest page at quality 11, measured on the 100 largest candidates.
const worst = sizes.sort((a, b) => b.s - a.s).slice(0, 100)
  .map(({ f }) => ({ f, s: brq(fs.readFileSync(f), 11) })).sort((a, b) => b.s - a.s)[0];
console.log(`budget: ${n} pages; largest HTML ${worst.s} B br (${path.relative(DIST, worst.f)}); JS gz ${JSON.stringify(jsSize)}`);
if (fails.length) { console.error(fails.slice(0, 20).join('\n')); process.exit(1); }
