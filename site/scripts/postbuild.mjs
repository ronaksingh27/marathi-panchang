// After `astro build`: OG images, PNG icons, sitemaps, robots.txt. No network.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
const DIST = path.resolve('dist');
const SITE = (process.env.SITE_URL || 'https://marathi-panchang.pages.dev').replace(/\/$/, '');
const CHROME = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].filter(Boolean).find((p) => fs.existsSync(p));
const FONT = (w) => 'file://' + path.resolve('assets/fonts', `NotoSansDevanagari_${w}.ttf`);
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'og-'));
// Headless Chrome shapes Devanagari correctly (resvg does not).
function render(svg, w, h, out) {
  if (!CHROME) return;   // e.g. Cloudflare Pages: the committed images in public/ are used
  const html = `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:N;src:url(${FONT('400Regular')});font-weight:400}@font-face{font-family:N;src:url(${FONT('700Bold')});font-weight:700}html,body{margin:0}svg{display:block;font-family:N}</style>${svg.replace(/<svg /, `<svg width="${w}" height="${h}" `)}`;
  const f = path.join(TMP, 'c.html'); fs.writeFileSync(f, html);
  execFileSync(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--disable-component-update', '--no-first-run', '--disable-background-networking', '--force-device-scale-factor=1', `--window-size=${w},${h}`, `--screenshot=${out}`, 'file://' + f], { stdio: 'ignore' });
}
const og = JSON.parse(fs.readFileSync(path.join(DIST, 'og-data.json'), 'utf8'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function card({ title, sub, rows = [], foot }) {
  const r = rows.map((x, i) => `<text x="80" y="${380 + i * 62}" font-size="30" fill="#4C4870">${esc(x.city)}</text><text x="330" y="${380 + i * 62}" font-size="32" font-weight="700" fill="#24214F">${esc(x.value)}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#FAF5EA"/>
  <path d="M760 250 Q960 -10 1160 250" fill="none" stroke="#E3A21A" stroke-width="12" stroke-linecap="round"/>
  <circle cx="960" cy="118" r="34" fill="#E3A21A"/><path d="M730 250h460" stroke="#24214F" stroke-width="3"/>
  <text x="80" y="150" font-size="66" font-weight="700" fill="#24214F">${esc(title)}</text>
  <text x="80" y="230" font-size="36" fill="#9A6A00">${esc(sub)}</text>
  ${rows.length ? `<text x="80" y="318" font-size="26" fill="#4C4870">${esc(rows[0].label)}</text>` : ''}${r}
  <rect y="560" width="1200" height="70" fill="#24214F"/>
  <text x="80" y="606" font-size="28" fill="#FAF5EA">${esc(foot)}</text></svg>`;
}
fs.mkdirSync(path.join(DIST, 'og'), { recursive: true });
const host = SITE.replace(/^https?:\/\//, '');
for (const f of og.fest) {
  render(card({ title: `${f.name} 2027`, sub: f.date, rows: f.rows, foot: `${host} – स्विस एफेमेरिसने गणना` }), 1200, 630, path.join(DIST, 'og', f.slug + '.png'));
}
render(card({ title: 'आजचे पंचांग', sub: 'महाराष्ट्रातील 50 शहरांसाठी', foot: host }), 1200, 630, path.join(DIST, 'og', 'default.png'));
const icon = fs.readFileSync('public/icon.svg', 'utf8');
for (const s of [192, 512]) render(icon.replace('<svg ', '<svg style="width:' + s + 'px;height:' + s + 'px" '), s, s, path.join(DIST, `icon-${s}.png`));

// Sitemaps, split by section.
const today = new Date().toISOString().slice(0, 10);
const urlset = (paths, freq) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  paths.flatMap((p) => [p, '/en' + p]).map((p) => `<url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod>${freq ? `<changefreq>${freq}</changefreq>` : ''}</url>`).join('\n') + '\n</urlset>\n';
const core = ['/', '/festivals/2027/', '/ekadashi-2027/', '/sankashti-2027/', '/purnima-amavasya-2027/', '/about/', '/methodology/', '/privacy/', '/contact/', '/disclaimer/', '/my-dates/', '/vivah-muhurat-2027/', '/griha-pravesh-muhurat-2027/', '/pitru-paksha-2027/', '/vrat-2027/'];
const maps = {
  'sitemap-core.xml': urlset(core),
  'sitemap-festivals.xml': urlset(og.fest.map((f) => `/festivals/${f.slug}-2027/`)),
  'sitemap-cities.xml': urlset(og.cities.map((c) => `/${c}/`), 'daily'),
  'sitemap-months.xml': urlset(og.cities.flatMap((c) => og.months.map((m) => `/${c}/${m.slice(0, 4)}/${m.slice(5)}/`))),
  'sitemap-days.xml': urlset(og.dayPages),
};
for (const [n, x] of Object.entries(maps)) fs.writeFileSync(path.join(DIST, n), x);
fs.writeFileSync(path.join(DIST, 'sitemap-index.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(maps).map((n) => `<sitemap><loc>${SITE}/${n}</loc><lastmod>${today}</lastmod></sitemap>`).join('\n')}\n</sitemapindex>\n`);
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /offline/\nDisallow: /stats/\n\nSitemap: ${SITE}/sitemap-index.xml\n`);
fs.writeFileSync(path.resolve('../workers/push/src/events.json'), JSON.stringify(og.events));
fs.rmSync(path.join(DIST, 'og-data.json'));
if (CHROME && process.env.SAVE_OG) { fs.cpSync(path.join(DIST, 'og'), 'public/og', { recursive: true }); for (const s of [192, 512]) fs.copyFileSync(path.join(DIST, `icon-${s}.png`), `public/icon-${s}.png`); }
console.log(`postbuild: ${CHROME ? og.fest.length + 1 : 0} OG images rendered (chrome: ${CHROME ? 'yes' : 'no, using committed'}), icons, ${Object.keys(maps).length} sitemaps`);
