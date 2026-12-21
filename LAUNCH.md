# LAUNCH

## Before day 1
- [ ] Pick the site name and update `site/src/config.ts`, `site/public/manifest.webmanifest`, then `npm run og`.
- [ ] Set `contactEmail`; create the public GitHub repo.
- [ ] Oracle: open TCP 80/443 in the security list, then run `deploy/setup-vm.sh` with your DuckDNS domain (README → Deploy on your own VM).
- [ ] Analytics: Cloudflare Web Analytics works on any site (add the domain, paste the token), or skip it and use Search Console only.
- [ ] Open the site on a real Android phone: today page, share to WhatsApp, Add to Home Screen, airplane-mode reload.

## Search engines
- [ ] Google Search Console: add the property, submit `https://<site>/sitemap-index.xml`.
- [ ] Bing Webmaster Tools: import from Search Console (or submit the same sitemap).
- [ ] After moving to a custom domain: add it in Pages, set `SITE_URL`, uncomment `_redirects`, use Search Console's Change of Address.

## Week 1 (Makar Sankranti, 15 Jan 2027)
- [ ] Share `/vivah-muhurat-2027/` in wedding-planning and family groups: Jan–Feb is peak wedding season and the list is already live.
- [ ] Share `/festivals/makar-sankranti-2027/` (its share image has Mumbai/Pune/Nagpur times) in Marathi WhatsApp and Telegram groups you belong to.
- [ ] Post in r/Maharashtra, r/pune, r/mumbai only where each subreddit's rules allow; lead with the free, ad-free, open-source angle and the per-city table, not a sales line.
- [ ] Marathi Facebook groups (respect each group's rules).

## Before each big festival (5–7 days ahead)
Gudi Padwa (7 Apr), Akshaya Tritiya (9 May), Ashadhi (14 Jul), Raksha Bandhan (17 Aug), Ganesh Chaturthi (4 Sep), Navratri (30 Sep), Dussehra (9 Oct), Diwali (27–31 Oct).
- [ ] Post the festival's OG image (`/og/<slug>.png`) with the page link.
- [ ] Check the page's 50-city table once more against your own family panchang.

## Monetisation
- [ ] Apply for AdSense only after the custom domain is live with 20+ indexed pages. Then fill `adsenseClient`, rename `public/ads.txt.template` → `ads.txt`, set `ads: true`.
- [ ] Amazon Associates links per festival go in `site/src/affiliates.json` (`{"ganesh-chaturthi": [{"label": "…", "url": "…"}]}`).
- [ ] UPI "Support this site": set `upi` in config.

## Track monthly (screenshot for the résumé)
- [ ] Search Console: indexed pages, impressions, clicks, top queries.
- [ ] Cloudflare Web Analytics: visits, top pages.
- [ ] `/stats/` (if the Worker is deployed): return visits, installs, push subscribers, shares, My dates use.
