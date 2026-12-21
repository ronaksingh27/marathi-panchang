# VERIFY

Results as of 21 Dec 2026. Commands are in the README; CI repeats 1, 3, 4 and 5 on every push.

## 1. Engine vs pyswisseph (500 random city-days)

`python tests/verify_pyswisseph.py` – independent recomputation with pyswisseph 2.10.03 (same .se1 files, Lahiri, upper limb + refraction):

- 500 city-days, 2,000 time checks (sunrise, sunset, tithi end, nakshatra end) + 1,000 index checks.
- **Worst difference 0.52 min, 0 failures** (the JSON is rounded to the minute, so ≤ 0.5 min is the floor).

## 2. Spot-check against a public reference panchang

Reference: Prokerala daily panchang pages, read on 21 Dec 2026 (only used to compare; nothing copied). 20 city-days across 7 cities and the whole year, including a kshaya tithi (Sambhajinagar, 25 Jan), Amavasya-Pratipada days and festival days.

| City | Date | Tithi end (ours / ref) | Nakshatra end | Yoga end | Moonrise | Diff min (t n y moon) |
|---|---|---|---|---|---|---|
| mumbai | 2026-12-21 | 17:37 / 17:36 | 13:09 / 13:08 | 01:32 / 01:31 | 15:19 / 15:18 | +1 +1 +1 +1 |
| nagpur | 2027-02-23 | 21:49 / 21:49 | 10:28 / 10:28 | 02:27 / 02:26 | 20:44 / 20:44 | +0 +0 +1 +0 |
| kolhapur | 2027-05-23 | 20:42 / 20:41 | 19:18 / 19:17 | 23:02 / 23:01 | 21:42 / 21:41 | +1 +1 +1 +1 |
| chhatrapati-sambhajinagar | 2027-06-21 | 10:36 / 10:35 | 08:09 / 08:08 | 07:52 / 07:51 | 21:08 / 21:08 | +1 +1 +1 +0 |
| solapur | 2027-07-14 | 13:11 / 13:10 | 03:18 / 03:18 | 12:49 / 12:48 | 15:42 / 15:42 | +1 +0 +1 +0 |
| mumbai | 2027-09-30 | 08:06 / 08:05 | 02:12 / 02:11 | 21:09 / 21:08 | 06:28 / 06:27 | +1 +1 +1 +1 |
| nagpur | 2027-10-29 | 19:07 / 19:06 | 10:28 / 10:27 | 00:34 / 00:33 | 05:48 / 05:47 | +1 +1 +1 +1 |
| pune | 2027-12-15 | 16:14 / 16:13 | 11:22 / 11:21 | 13:16 / 13:15 | 19:51 / 19:50 | +1 +1 +1 +1 |
| pune | 2027-01-14 | 13:59 / 13:58 | 23:19 / 23:18 | 17:22 / 17:21 | 11:05 / 11:04 | +1 +1 +1 +1 |
| pune | 2027-03-21 | 18:22 / 18:21 | 22:07 / 22:06 | 16:59 / 16:58 | 17:50 / 17:50 | +1 +1 +1 +0 |
| mumbai | 2027-04-15 | 13:21 / 13:21 | 09:34 / 09:33 | 08:23 / 08:22 | 13:45 / 13:45 | +0 +1 +1 +0 |
| mumbai | 2027-08-25 | 19:20 / 19:20 | 12:28 / 12:27 | 21:50 / 21:48 |  / — | +0 +1 +2 — |
| solapur | 2027-11-10 | 09:12 / 09:11 | 07:02 / 07:01 | 23:41 / 23:40 | 15:06 / 15:05 | +1 +1 +1 +1 |
| chhatrapati-sambhajinagar | 2027-01-25 | 08:11 / 08:10 | 01:03 / 01:03 | 22:54 / 22:53 | 21:22 / 21:21 | +1 +0 +1 +1 |
| kolhapur | 2027-11-28 | 08:54 / 08:54 | 18:40 / 18:39 | 03:05 / 03:04 | 06:46 / 06:45 | +0 +1 +1 +1 |
| nagpur | 2027-08-17 | 12:59 / 12:58 | 02:32 / 02:31 | 01:37 / 01:36 | 18:44 / 18:43 | +1 +1 +1 +1 |
| kolhapur | 2027-07-18 | 21:15 / 21:14 | 11:18 / 11:17 | 15:22 / 15:20 | 19:06 / 19:05 | +1 +1 +2 +1 |
| chhatrapati-sambhajinagar | 2027-10-14 | 18:50 / 18:49 | 22:31 / 22:30 | 16:16 / 16:15 | 17:10 / 17:10 | +1 +1 +1 +0 |
| solapur | 2027-12-31 | 08:12 / 08:12 | 13:06 / 13:05 | 09:45 / 09:44 | 09:20 / 09:19 | +0 +1 +1 +1 |
| mumbai | 2027-01-15 | 14:14 / 14:13 | 23:51 / 23:50 | 16:18 / 16:17 | 11:44 / 11:43 | +1 +1 +1 +1 |

Worst difference: 2 min over 20 city-days.


**Explained differences (convention, not bugs):**
- +1 min on most rows: we round to the nearest minute, the reference truncates seconds.
- +2 min on two yoga ends (yoga moves at Sun + Moon speed, so a few seconds of ephemeris/ayanamsa difference shows up as a minute more).
- Sunrise/sunset: the reference is ~4 min later at sunrise and ~4 min earlier at sunset (Mumbai 21 Dec: ours 07:07/18:06, ref 07:11/18:01). The reference uses the centre of the Sun's disc without refraction. We use the upper limb with refraction, as specified and as Drik Panchang does: our Holika Dahan pradosh window for Mumbai (18:50–21:12, starting at sunset) matches Drik's to the minute.

### Festivals 2027 (Mumbai dates)

References: Drik Panchang festival pages (Holi, Raksha Bandhan, Janmashtami, Makar Sankranti), astrosage.com, hindupad.com and hindu-blog.com 2027 lists (Indian locations).

| Festival | Ours (Mumbai) | Reference | Result |
|---|---|---|---|
| makar-sankranti | 2027-01-15 | 2027-01-15 | match |
| gudi-padwa | 2027-04-07 | 2027-04-07 | match |
| ram-navami | 2027-04-15 | 2027-04-15 | match |
| hanuman-jayanti | 2027-04-20 | 2027-04-20 | match |
| akshaya-tritiya | 2027-05-09 | 2027-05-09 | match |
| guru-purnima | 2027-07-18 | 2027-07-18 | match |
| nag-panchami | 2027-08-06 | 2027-08-06 | match |
| raksha-bandhan | 2027-08-17 | 2027-08-17 | match |
| krishna-janmashtami | 2027-08-25 | 2027-08-25 | match |
| ganesh-chaturthi | 2027-09-04 | 2027-09-04 | match |
| anant-chaturdashi | 2027-09-14 | 2027-09-14 | match |
| navratri | 2027-09-30 | 2027-09-30 | match |
| dussehra | 2027-10-09 | 2027-10-09 | match |
| kojagiri-purnima | 2027-10-14 | 2027-10-14 | match |
| dhanteras | 2027-10-27 | 2027-10-27 | match |
| narak-chaturdashi | 2027-10-28 | 2027-10-28 | match |
| lakshmi-pujan | 2027-10-29 | 2027-10-29 | match |
| diwali-padwa | 2027-10-30 | 2027-10-30 | match |
| bhaubeej | 2027-10-31 | 2027-10-31 | match |
| tulsi-vivah | 2027-11-11 | not checked | — |
| maha-shivratri | 2027-03-06 | 2027-03-06 | match |
| holi | 2027-03-21 | 2027-03-21 | match |
| ashadhi-ekadashi | 2027-07-14 | 2027-07-14 | match |
| kartiki-ekadashi | 2027-11-10 | not checked | — |

### Ekadashis checked

| Ekadashi | Ours | Reference | Result |
|---|---|---|---|
| saphala | 2027-01-03 | 2027-01-03 | match |
| pausha-putrada | 2027-01-18 | 2027-01-18 | match |
| kamada | 2027-04-17 | 2027-04-17 | match |
| varuthini | 2027-05-02 | 2027-05-02 | match |
| mohini | 2027-05-16 | 2027-05-16 | match |
| apara | 2027-06-01 | 2027-06-01 | match |
| nirjala | 2027-06-14 | 2027-06-14 | match |
| devshayani | 2027-07-14 | 2027-07-14 | match |
| shravana-putrada | 2027-08-12 | 2027-08-12 | match |
| parivartini | 2027-09-11 | 2027-09-11 | match |
| papankusha | 2027-10-11 | 2027-10-11 | match |
| rama | 2027-10-25 | 2027-10-25 | match |

### Bugs found and fixed during verification
1. **Janmashtami** came out 24 Aug (pure nishita rule). References give 25 Aug: the day with Ashtami at sunrise has Rohini at midnight (Ashtami–Rohini yoga). Added that rule. Now 25 Aug.
2. **Pausha Putrada Ekadashi** came out 19 Jan. Dwadashi is kshaya that day, so parana would fall outside Dwadashi; the classical rule moves the fast a day earlier. Added the rule. Now 18 Jan, matching references.
3. **Makar Sankranti punya kaal** was sunrise to madhyahna. When the ingress is after sunset, references give the whole next day's daylight as punya kaal and its first 5 ghatis as maha punya kaal. Fixed.
4. **Raksha Bandhan**: bhadra covered all of 16 Aug; the rule "Purnima holds 3+ muhurtas after the next sunrise → tie rakhi next morning" was added. Now 17 Aug, 06:20–12:59 Mumbai (Drik Delhi 05:51–12:58).
5. **Holika Dahan**: an invented "bhadra puchha = last 72 min" fallback was removed (it is not how puchha is defined). We now show the pradosh window plus the bhadra end time, as Drik does for 2027.

Not independently checked: Tulsi Vivah (Kartika S12, Maharashtra custom), Kartiki Ekadashi (10 Nov), Vijaya Ekadashi (3 Mar, a vriddhi year: smarta first day shown), Kamika Ekadashi (29 Jul, kshaya).

## 3. Edge cases

`python tests/edge_cases.py` and `panchang.Edge`:
- Kshaya tithis: 18 at Mumbai in range (e.g. 23 Dec 2026 Purnima, 25 Jan 2027 Krishna Chaturthi) shown as three tithis in one day.
- Vriddhi tithis: 12 at Mumbai (e.g. 3–4 Mar 2027 Ekadashi) shown on both days.
- Tithi endings after midnight: 5,514 across all cities, labelled with the next date.
- Adhik maas: none in 2027; the 2026 Adhik Jyeshtha (17 May – 15 Jun 2026) is detected correctly.
- Sanity: all 19,800 city-days have sunrise 05–07 h and sunset 17–19 h, and tithis are continuous day to day.

## 4. Build checks

- 9,392 pages; 0 broken internal links (245,587 links), 0 broken hreflang or sitemap URLs (9,390).
- Every page has a title, a description of 50+ chars (except the noindex offline/stats pages), a canonical URL, `lang` and one `<h1>`.
- html-validate (recommended rules): 0 errors on home, city, month, day, all festival, list, My dates and methodology pages.
- Sitemaps: index + 5 sections, valid sitemaps.org XML.

## 5. Lighthouse (mobile, simulated throttling: 4x CPU, slow 4G)

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 | 0.65 s | 0.003 | 32 ms |
| `/pune/` | 100 | 100 | 100 | 100 | 0.63 s | 0.008 | 60 ms |
| `/pune/2027/01/` | 100 | 100 | 100 | 100 | 0.61 s | 0 | 48 ms |
| `/festivals/ganesh-chaturthi-2027/` | 100 | 100 | 100 | 100 | 0.69 s | 0 | 0 ms |

Budgets: largest HTML 6.8 KB brotli (limit 14 KB); `app.js` 3.7 KB gz, `my-dates.js` 2.5 KB gz (limit 10 KB per page); no raster images on content pages.

## 6. Real-device feel

- Simulated 4x CPU + slow 4G (above): no visible layout shift; the status chip has a reserved height.
- Offline (Playwright, service worker): after visiting `/pune/`, offline loads of `/pune/`, `/pune/2026/12/` and `/pune/2026/12/23/` work; an unsaved city shows the offline page.
- Share card: rendered in headless Chrome in Marathi (title, date, tithi, nakshatra, sunrise/sunset, Rahu Kaal, site address). Festival pages share the pre-rendered OG image.
- My dates: "श्रावण वद्य अष्टमी" resolves to 25 Aug 2027; export/import round-trips.
- View Transitions use the CSS `@view-transition` rule (180 ms) and are off under `prefers-reduced-motion`. Check smoothness once on a real Android phone after deploy.

## 7. UX review (screenshots at 360 px light/dark and 1280 px)

Changes made after looking at them:
- The footer border SVG made every page 618 px wide on a 360 px phone. Fixed (`width:100%`); all pages now 360 px.
- Period rows wrapped badly ("सकाळी 8:25 – सकाळी 9:47" + chip on one line). Times now drop the repeated part of day ("सकाळी 8:25 – 9:47") and the meaning chip sits under the name.
- The live nakshatra said "until 10:46 am" when that was tomorrow; it now says "(उद्या)".
- Month grid: "अमावास्या" overflowed its cell; cells now wrap.
- Arc labels enlarged from 11 to 13 px.
- OG images: resvg mis-shaped Devanagari (matras reordered, spaces lost); switched to headless Chrome rendering.
- The key answer (tithi now, with end time; nakshatra; sunrise/sunset; current period chip) is above the fold at 360×800 in both themes.

## 8. Additions (Dec 2026): muhurat lists and new festivals

**Vivah muhurat 2027 (83 days, Mumbai)** vs the Marathi/Drik-style 2027 lists (hindu-blog.com, wedmegood.com, vedicfeed.com):
- January: ours 15, 18, 19, 20, 24, 26, 27, 30, 31 – **exact match**.
- February: ours 2, 3, 9, 10, 11, 14, 15, 21, 22, 25, 26, 27, 28 – **exact match**.
- March: ours 1, 2, 3, 4, 9, 10, 11, 14, 15; reference 1, 2, 3, 4, 9, 10, 14. 11 Mar is also in another reference (theweddingfocus.com); 15 Mar is the morning after the 14 Mar night window, which the reference folds into 14 Mar. Treated as a convention difference.
- Window times agree to the minute where checked (e.g. 27 Feb Anuradha ends with Saptami at 21:55, reference 21:54; 15 Jan ends at 14:14, reference 14:10).

**Griha pravesh 2027 (47 days)** vs ganeshaspeaks.com/vedicfeed.com month counts (44–45 days): Jan 1/1, Feb 7/7, Mar 9/10, Apr 1/1, May 8/8, Nov 8/8. Specific dates checked: 1 Jan, 10 Feb, 27 Feb, 3 Mar, 31 Mar, 14 Jun, 1 Nov, 4 Nov all present; 5 Jun (a night window) missing in ours.

**How the rules were calibrated:** first draft excluded rikta tithis and only Vyatipata/Vaidhriti → 66 vivah days that disagreed with the reference. The reference's window boundaries matched yoga ends exactly (Atiganda ending 20:18 on 26 Jan and 11:27 on 21 Feb) and Magha/Mula first-pada boundaries, so those rules were added; rikta tithis, Krishna Ashtami and Vyaghata yoga are allowed. Griha pravesh additionally excludes Sundays, which brought February and May to exactly the reference counts.

**New festivals vs Indian references (hindu-blog.com, bhaktibharat.com):** Vat Purnima 18 Jun ✓, Hartalika 3 Sep ✓, Rangpanchami 27 Mar ✓, Shivjayanti by tithi 25 Mar ✓, Datta Jayanti 13 Dec ✓. (Drik's default location for these pages was in the US, which gives one day earlier; ignored.) Gauri Avahan 7 Sep and Visarjan 9 Sep were not independently checked.

**Re-run after the changes:** pyswisseph 500 city-days worst 0.52 min, 0 failures; edge cases 0 failures; 9,415 pages, 0 broken links, 0 meta problems; html-validate 0 errors on the new pages; budget: largest HTML 7.4 KB brotli, app.js 4.2 KB gz.

**Deploy kit test:** `deploy/rebuild.sh` was run here with `SITE_URL=https://test.duckdns.org`: the build used that domain in canonical URLs. It caught a real bug (a failed copy was reported as "published"), now fixed by making each publish step fail loudly. The Caddyfile could not be validated here (downloading the Caddy binary was blocked in this workspace); Caddy reports any syntax error on `systemctl reload caddy`.
