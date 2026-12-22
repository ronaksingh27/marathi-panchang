# DECISIONS

## Data and astronomy
- **Engine: the Kotlin `engine/` module from JyotishCalc, called from a JVM CLI.** The JNI bridge compiles fine on Linux with `cc` (same as the engine's own `verify.sh`), so no pyswisseph fallback was needed. pyswisseph is used only to cross-check.
- **Build tool: `kotlinc` via `generator/build.sh`, not a Gradle `application`.** The engine has no dependencies, kotlinc compiles engine + generator in one step in ~30 s, and it avoids a Gradle plugin download in CI and on new machines. A Gradle wrapper can be added later without changing code.
- **Transitions are computed once, globally,** (tithi, nakshatra, yoga, karana, Sun/Moon sign) by hourly scan + bisection to 0.1 s, then sliced per city by local sunrise. Faster and more precise than the app's per-day bisection (which stops at < 1 min); results agree to the minute. Worth upstreaming to the app.
- **Sunrise convention:** upper limb, refraction at 1013.25 hPa / 15 °C, sea level (Swiss Ephemeris default, as in the engine). Documented on /methodology/.
- **Times are rounded to the nearest minute** (some panchangs truncate; differences of +1 min are expected, see VERIFY).
- **Amanta month naming:** by the sidereal sign the Sun enters during the month; no sankranti ⇒ adhik. Kshaya months (none near 2027) are not handled.
- **Shaka year** changes at the new moon that starts nija Chaitra; samvatsara = (shaka + 12) mod 60.
- **Amrit Kaal and Varjyam are not shown.** The engine doesn't compute them and the rule says never to guess; they need nakshatra ghati tables that I could not verify here. Easy to add later in `Day`.
- **Dur muhurat:** day muhurtas by weekday (Sun 14; Mon 9, 12; Tue 4; Wed 8; Thu 6, 12; Fri 4, 9; Sat 1, 2) plus the 7th night muhurta on Tuesday.
- **Brahma muhurat:** the two night muhurtas before sunrise (14th and 15th of 15), using the previous night's length.
- **Abhijit** is shown every day but marked "Mixed" with a note on Wednesdays, when it is traditionally avoided.
- **Date range:** the whole of December 2026 (not just the last 7 days), so "today" works from launch (21 Dec) and the December month page is complete.
- **Cities:** 50 cities by 2011 census order (best available list; a few positions near the bottom are approximate). Pandharpur is included for its festival importance. Day pages for 10 cities: Mumbai, Pune, Nagpur, Thane, Pimpri-Chinchwad, Nashik, Kalyan-Dombivli, Chhatrapati Sambhajinagar, Solapur, Kolhapur (Vasai-Virar and Navi Mumbai were skipped as near-duplicates of Mumbai's times in favour of geographically distinct cities).
- **Generated data is committed** (≈17 MB of JSON) so Cloudflare Pages can build without a JDK; CI regenerates and fails if it's stale.

## Festival rules
- Tithi coverage ("vyapti") of the classical window decides the day; ties ⇒ first day; no coverage ⇒ the day the tithi falls in. Windows: sunrise (udaya), purvahna (sunrise–midday), madhyahna (3rd fifth of daytime), aparahna (4th fifth), pradosh (first fifth of night), nishita (8th of 15 night muhurtas), arunodaya (96 min before sunrise), moonrise.
- Specific rules added after spot-checks: Ashtami–Rohini for Janmashtami; bhadra-free rakhi with the next-morning rule; Dwadashi-kshaya moves Ekadashi a day earlier; Makar Sankranti after sunset ⇒ next day's daylight is punya kaal.
- **Ekadashi: smarta rule** (first day in vriddhi years). Varkaris sometimes keep the second day; the Ashadhi page says so.
- **Holika Dahan when bhadra crosses midnight:** show pradosh + bhadra end time; no bhadra puchha (its position rule wasn't implemented and won't be guessed).
- **Festival date shown = Mumbai's;** every festival page has a 50-city table and flags any city whose date differs (none do in 2027).
- **Hanuman Jayanti** follows Maharashtra (Chaitra Purnima, sunrise). **Tulsi Vivah** shows the Kartika S12 date with the evening (pradosh) window.
- Ekadashis other than Ashadhi and Kartiki get rows on `/ekadashi-2027/` rather than their own pages, to avoid 20+ thin pages (hard rule 6).

## Site
- **Astro 5 static, no UI framework, one CSS file inlined** (~5 KB). Site-wide JS is one 3.7 KB file (`app.js`); My dates and reminders load their own small scripts only on those pages.
- **No web font.** System stack (Android ships Noto Sans Devanagari). The OG images use a full Noto Sans Devanagari TTF (OFL, `site/assets/fonts`) at build time only.
- **OG images are rendered with headless Chrome** (resvg can't shape Devanagari) and committed in `site/public/og/`, because the Cloudflare Pages build image has no Chrome. `npm run og` refreshes them.
- **Time format:** Marathi uses part-of-day words (सकाळी/दुपारी/सायं./रात्री) with Western digits, matching the search queries in the brief.
- **Home page** server-renders Pune (a central default) and redirects returning visitors to their saved city and language.
- **Today pages are rebuilt daily** by a deploy hook at 00:05 IST; the page script also updates the current tithi/nakshatra, the "now" marker and the period chip live, and asks for a reload if a cached page is from yesterday.
- **Service worker:** network-first HTML, cache-first assets; caches the saved city's today page, this and next month, and the next 7 day pages where they exist.
- **Share card:** canvas 1080×1080 drawn from the page's own answer block; festival pages share the OG image file. Fallbacks: URL share, then copy link.
- **Install prompt** only after a second visit or a share.
- **Reminders:** payload-less Web Push (VAPID only), so the Worker needs no encryption code; the service worker fetches the text from `/latest`. Cap 4/month. Off until `pushWorker` is set.
- **Ads, affiliates and UPI** are wired but off/empty (`config.ts`, `src/affiliates.json`). Ad slots, when enabled, must use the `.ad` class (reserved 280 px) and sit below the main panchang.
- **Speculation Rules** prerender prev/next day and month links on hover/touch ("moderate").
- **Analytics:** only Cloudflare Web Analytics (token in config) plus the optional anonymous counter Worker. `/stats/` shows the counter's numbers with a key you type.

## Added after the customer review (Dec 2026)
- **Choghadiya** on every day page (day and night, from the engine), with the current one highlighted live.
- **Festivals added:** Vat Purnima (Jyeshtha Purnima, forenoon), Hartalika (Bhadrapada S3), Gauri Avahan and Visarjan (Anuradha and Mula nakshatra: the Bhadrapada Shukla day with the most daylight in the nakshatra), Rangpanchami (Phalguna K5), Datta Jayanti (Margashirsha Purnima, pradosh), Shivjayanti by tithi (Phalguna K3; the page states the government date of 19 Feb too).
- **Monthly vrats** by their own rules: Pradosh (Trayodashi at pradosh), Vinayaka Chaturthi (madhyahna), Masik Shivratri (nishita); Shravan Mondays and Mangalagaur Tuesdays of amanta Shravana. The old sunrise-tithi vrat label is now used only for Durgashtami/Kalashtami.
- **Pitru Paksha:** Bhadrapada Purnima plus every amanta Bhadrapada Krishna tithi by aparahna coverage, with Kutup, Rohina and Aparahna times.
- **Vivah and griha pravesh muhurat** (Mumbai times). Rules are listed on /methodology/. They were **calibrated against published 2027 lists**: the first draft (rikta tithis excluded, only Vyatipata/Vaidhriti excluded) disagreed; the final rules allow rikta tithis, exclude eight bad yogas and the first pada of Magha/Mula, and match the reference vivah dates for Jan–Feb exactly. No lagna and no horoscope matching: every page tells users to confirm with their priest.
- Windows shorter than 5 minutes are dropped; the reference lists include a 7-minute window, which we keep.
- **Hosting:** your Oracle VM at https://marathi-panchang.duckdns.org instead of Cloudflare Pages. It uses the nginx already on that VM plus certbot (`USE_NGINX=1`), because nginx also serves another site there; `setup-vm.sh` still sets up Caddy on an empty VM. The first domain, `panchang.duckdns.org`, redirects (301) to the new one. The nightly rebuild is a systemd timer at 18:35 UTC (= 00:05 IST; UTC because older systemd can't take a time-zone name). Publishing copies to a new folder and swaps, so visitors never see a half-written site. The Cloudflare `_headers` rules are repeated in the Caddyfile and in `deploy/nginx-panchang.conf`.

## Things that need your decision
1. **Site name.** "पंचांग" is a placeholder in `config.ts` and the manifest. A short brandable Marathi name (e.g. "दिनदर्शिका", "तिथी", "आजचा दिवस") plus a domain should be chosen before launch posts.
2. **Contact email** in `config.ts` (currently hello@example.com).
3. **Repo URL**: the footer links to `github.com/ronaksingh27/marathi-panchang`; create it under that name or change `REPO` in `site/src/lib/data.ts`.
4. Whether to show **Vaishnava Ekadashi** dates alongside smarta in vriddhi years.
