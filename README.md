# Marathi Panchang (`marathi-panchang`)

A fast, static Marathi panchang for 50 Maharashtra cities: today's panchang, monthly calendars, festival dates with per-city muhurat, Ekadashi, Sankashti and Purnima/Amavasya lists. Marathi at `/`, English at `/en/`.

All astronomy comes from Swiss Ephemeris through the same pure-Kotlin engine as the Jyotish Calc Android app, so the site and the app agree.

Licence: **AGPL-3.0** (Swiss Ephemeris is AGPL). Keep this repository public.

## Layout

```
data/                    generated JSON (committed): one file per city per month + festivals-2027.json
  cities.tsv             the 50 cities (slug, names, lat, lon, rank, day_pages)
generator/               Kotlin CLI that calls ../JyotishCalc/engine (+ the JNI Swiss Ephemeris)
  src/Astro.kt           global tithi/nakshatra/yoga/karana/sun-sign transitions, amanta months, per-city days
  src/Festivals.kt       classical festival rules (udaya, madhyahna, aparahna, pradosh, nishita, bhadra, ekadashi, sankashti)
  build.sh               builds libswe.so + gen.jar, writes data/
tests/                   pyswisseph cross-check, edge cases, reference spot-check
site/                    Astro (static), plain CSS, ~4 KB of JS
  src/views/             page templates shared by Marathi and English routes
  src/content/festivals.ts  original festival write-ups (Marathi + English)
  src/config.ts          switches: ads, UPI, analytics, push worker
  scripts/               postbuild (OG images, sitemaps), budget and link checks
workers/push/            Cloudflare Worker: opt-in reminders (Web Push), anonymous counts, private stats
```

## Setup

Needs JDK 17+, a C compiler, Python 3, Node 22. Clone the engine next to this repo:

```
git clone https://github.com/ronaksingh27/JyotishCalc ../JyotishCalc
```

## Regenerate the data

```
./generator/build.sh                    # ~1 min; writes data/ (commit the result)
pip install pyswisseph
python tests/verify_pyswisseph.py       # 500 random city-days, fails on any diff > 1 min
python tests/edge_cases.py              # kshaya, vriddhi, after-midnight, continuity
python tests/spotcheck_reference.py     # the VERIFY.md table
```

CI regenerates the data and fails if `data/` differs from what is committed.

## Build and check the site

```
cd site
npm ci
npm run build            # ~15 s for 9,392 pages (TODAY=YYYY-MM-DD to pin "today")
npm run check:budget     # HTML ≤ 14 KB brotli, JS ≤ 10 KB gz, page ≤ 100 KB, no raster images
npm run check:links      # every internal link, hreflang, sitemap URL; title/description/canonical/h1
npx lhci autorun         # Lighthouse mobile: perf ≥ 98, a11y/SEO ≥ 95, LCP ≤ 1.2 s, CLS ≤ 0.02
npm run og               # re-render OG images + icons with local Chrome and copy them to public/ (commit them)
```

## Add a city

1. Add a row to `data/cities.tsv` (slug, English, Marathi, lat, lon, rank, `1` for day pages).
2. `./generator/build.sh`, run the tests, commit `data/`.
3. Rebuild the site. Sitemaps and the city picker pick it up automatically.

## Add a festival

1. Add a `FestDef` in `generator/src/Festivals.kt` (amanta month 0 = Chaitra, tithi 0–29, window rule). Add a case in `muhurats()` if it needs a special window.
2. Regenerate the data.
3. Add its Marathi and English text (150–300 words, 2–4 FAQs) to `site/src/content/festivals.ts` and a label in `MUHURAT` (`site/src/lib/names.ts`) for any new muhurat key.
4. `npm run og` to make its share image.

## Deploy on your own VM (Oracle Cloud free tier + DuckDNS)

1. Oracle console → your instance → subnet → Security List → add two ingress rules: TCP 80 and TCP 443 from `0.0.0.0/0`.
2. On duckdns.org, create the subdomain and copy your token.
3. On the VM (Ubuntu or Oracle Linux, x86 or ARM):
   ```
   git clone https://github.com/<you>/marathi-panchang && cd marathi-panchang   # or: tar xzf marathi-panchang.tar.gz && cd marathi-panchang
   ./deploy/setup-vm.sh          # asks for the DuckDNS domain and token (hidden input)
   ```
   This installs Node 22 and Caddy, opens ports 80/443 in the VM's firewall, keeps DuckDNS pointed at the VM (every 5 min), gets an HTTPS certificate automatically, builds the site and publishes it to `/var/www/panchang`, and installs a timer that rebuilds at 00:05 IST so "today" rolls over.
4. Later updates: `git pull && ./deploy/rebuild.sh` (or just wait for the nightly rebuild, which also pulls).
5. Check: `systemctl list-timers panchang-rebuild.timer`, `journalctl -u panchang-rebuild`, `sudo journalctl -u caddy`.

### If the VM already runs nginx for other sites

Caddy would fight nginx for ports 80 and 443, so use the nginx path instead. It needs nginx, certbot and Node 22+ already installed, ports 80/443 open, and the domain already pointing at the VM:

```
USE_NGINX=1 DOMAIN=marathi-panchang.duckdns.org ./deploy/setup-vm.sh
```

This builds the site, adds one server block (`deploy/nginx-panchang.conf` → `/etc/nginx/sites-available/panchang`), gets a certificate with `certbot --nginx` (HTTP redirects to HTTPS) and installs the same daily timer. It does not install Caddy or the DuckDNS updater, does not change the firewall, and leaves the other sites' config alone. Re-running it keeps an existing server block; to apply changes from `deploy/nginx-panchang.conf`, edit the live file by hand.

The live site is https://marathi-panchang.duckdns.org. The first domain, `panchang.duckdns.org`, redirects to it (301) through `deploy/nginx-panchang-redirect.conf`, installed as `/etc/nginx/sites-available/panchang-redirect`. Keep the old domain's DNS and certificate so the redirect keeps working over HTTPS.

To change domain again: set `SITE_URL` in `/etc/default/panchang`, change `server_name` in the nginx file and give it a certificate with `certbot --nginx -d <new domain>`, add a redirect block for the old domain, then run `./deploy/rebuild.sh`.

In both setups `/var/www/panchang` is a link to `/srv/panchang/site`, which the deploy user owns so that `rebuild.sh` can swap in each new build. Settings are in `/etc/default/panchang`; if you upgrade Node through nvm, re-run the script to refresh the `PATH` there.

The VM never needs Java or Chrome: the generated data and the OG images are committed.

## Deploy on Cloudflare Pages instead (₹0)

1. Push this repo to GitHub as **public**: `gh repo create marathi-panchang --public --source . --push`.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → this repo.
   - Framework preset: None. Build command: `cd site && npm ci && npm run build`. Output directory: `site/dist`.
   - Environment variables: `NODE_VERSION=22`, `SITE_URL=https://marathi-panchang.pages.dev`.
3. Pages project → Settings → Builds → Deploy hooks → create one → copy the URL → GitHub repo → Settings → Secrets → Actions → `CF_PAGES_DEPLOY_HOOK`. The `daily-rollover` workflow calls it at 00:05 IST so "today" pages roll over.
4. Cloudflare → Web Analytics → add the site → put the token in `site/src/config.ts` (`cfAnalyticsToken`).
5. Optional reminders: see `workers/push/README.md`.
6. Custom domain later: add it in Pages → Custom domains, set `SITE_URL`, uncomment `site/public/_redirects`.
