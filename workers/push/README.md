# panchang-push (Cloudflare Worker, free tier)

Opt-in reminders and anonymous counts. Stores only a hashed push endpoint, chosen events, language and a monthly send count. No names, no cookies, no IPs.

- `POST /subscribe` – `{sub, lang, prefs: {festivals|ekadashi}, events: [{date, title}]}`
- `POST /unsubscribe` – `{endpoint}`
- `GET /e?n=return|install|push|share|mydates` – anonymous counter
- `GET /latest?id=` – text of the last reminder (pushes carry no payload)
- `GET /stats?key=STATS_KEY` – subscribers and monthly counts (used by `/stats/` on the site)
- Cron 18:00 IST: "tomorrow is …" for festivals, Ekadashi and My dates; at most `MONTHLY_CAP` (4) per subscriber per month.

Setup:

```
npm i -g wrangler && wrangler login
wrangler kv namespace create PANCHANG          # put the id in wrangler.toml
node gen-vapid.mjs                              # prints both keys
wrangler secret put VAPID_PUBLIC_KEY
wrangler secret put VAPID_PRIVATE_JWK
wrangler secret put STATS_KEY                   # any long random string
wrangler deploy
```

Then in `site/src/config.ts` set `pushWorker`, `eventsWorker` (same URL) and `vapidPublicKey`, and rebuild. `src/events.json` is refreshed by every site build. On iPhone, web push works only after "Add to Home Screen".
