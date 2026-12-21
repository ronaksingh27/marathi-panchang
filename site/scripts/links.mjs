// Checks every internal link, the canonical/title/description on every page, and the sitemaps.
import fs from 'node:fs';
import path from 'node:path';
const DIST = path.resolve('dist');
const SITE = (process.env.SITE_URL || 'https://marathi-panchang.pages.dev').replace(/\/$/, '');
const exists = (u) => {
  const p = decodeURI(u.split('#')[0].split('?')[0]);
  const f = path.join(DIST, p);
  return fs.existsSync(f) && (fs.statSync(f).isFile() || fs.existsSync(path.join(f, 'index.html')));
};
let pages = 0, links = 0; const bad = new Set(), meta = [];
function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) {
      pages++; const h = fs.readFileSync(p, 'utf8'); const rel = '/' + path.relative(DIST, p).replace(/index\.html$/, '');
      if (!/<title>[^<]{10,}<\/title>/.test(h)) meta.push(rel + ': title');
      if (!/name="robots" content="noindex"/.test(h) && !/<meta name="description" content="[^"]{50,}"/.test(h)) meta.push(rel + ': description');
      if (!/<link rel="canonical" href="https:\/\/[^"]+"/.test(h)) meta.push(rel + ': canonical');
      if (!/<html lang="/.test(h) || (h.match(/<h1[\s>]/g) || []).length !== 1) meta.push(rel + ': lang/h1');
      for (const m of h.matchAll(/(?:href|src)="(\/[^"]*)"/g)) { links++; if (!exists(m[1])) bad.add(`${rel} -> ${m[1]}`); }
      for (const m of h.matchAll(/hreflang="[^"]+" href="([^"]+)"/g)) { if (!exists(m[1].replace(SITE, ''))) bad.add(`${rel} -> hreflang ${m[1]}`); }
    }
  }
}
walk(DIST);
let sm = 0;
for (const f of fs.readdirSync(DIST).filter((f) => /^sitemap-(?!index).*\.xml$/.test(f))) {
  for (const m of fs.readFileSync(path.join(DIST, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) { sm++; if (!exists(m[1].replace(SITE, ''))) bad.add(`${f} -> ${m[1]}`); }
}
console.log(`links: ${pages} pages, ${links} internal links, ${sm} sitemap URLs; broken ${bad.size}; meta problems ${meta.length}`);
if (bad.size || meta.length) { console.error([...bad].slice(0, 20).join('\n')); console.error(meta.slice(0, 20).join('\n')); process.exit(1); }
