// Opt-in reminders (Web Push) and anonymous event counts. No names, no cookies, no IPs stored.
// Pushes carry no payload (so no encryption code); the service worker fetches the text from /latest.
import EVENTS from './events.json';   // [{date, slug, mr, en, kind}] copied from the site build

const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' } });
const sha = async (s) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
const istDate = (days = 0) => new Date(Date.now() + 5.5 * 3600e3 + days * 864e5).toISOString().slice(0, 10);
const COUNTED = new Set(['return', 'install', 'push', 'share', 'mydates']);

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST,GET', 'access-control-allow-headers': 'content-type' } });
    if (url.pathname === '/e') {                      // anonymous counter: /e?n=share
      const n = url.searchParams.get('n');
      if (COUNTED.has(n)) { const k = `c:${n}:${istDate().slice(0, 7)}`; await env.KV.put(k, String(+(await env.KV.get(k) || 0) + 1)); }
      return new Response(null, { status: 204, headers: { 'access-control-allow-origin': '*' } });
    }
    if (url.pathname === '/subscribe' && req.method === 'POST') {
      const b = await req.json().catch(() => null);
      if (!b?.sub?.endpoint || !/^https:\/\//.test(b.sub.endpoint)) return json({ error: 'bad subscription' }, 400);
      const id = await sha(b.sub.endpoint), key = `s:${id}`;
      const old = JSON.parse((await env.KV.get(key)) || 'null');
      const rec = {
        endpoint: b.sub.endpoint, lang: b.lang === 'en' ? 'en' : 'mr',
        prefs: { festivals: !!(b.prefs?.festivals ?? old?.prefs?.festivals), ekadashi: !!(b.prefs?.ekadashi ?? old?.prefs?.ekadashi) },
        events: [...(old?.events || []), ...(b.events || []).slice(0, 20).map((e) => ({ date: String(e.date).slice(0, 10), title: String(e.title).slice(0, 60) }))].slice(-50),
        sent: old?.sent || {},
      };
      await env.KV.put(key, JSON.stringify(rec));
      if (!old) await count(env, 'push');
      return json({ ok: true, id });
    }
    if (url.pathname === '/unsubscribe' && req.method === 'POST') {
      const b = await req.json().catch(() => ({}));
      if (b.endpoint) await env.KV.delete(`s:${await sha(b.endpoint)}`);
      return json({ ok: true });
    }
    if (url.pathname === '/latest') {                  // what the last push was about, for the service worker
      const rec = JSON.parse((await env.KV.get(`s:${url.searchParams.get('id')}`)) || 'null');
      return json(rec?.last || { title: 'पंचांग', body: '', url: env.SITE });
    }
    if (url.pathname === '/stats' && url.searchParams.get('key') === env.STATS_KEY && env.STATS_KEY) {
      const out = { subscribers: 0, counts: {} };
      for (let cur; ;) {
        const l = await env.KV.list({ cursor: cur });
        for (const k of l.keys) { if (k.name.startsWith('s:')) out.subscribers++; else if (k.name.startsWith('c:')) out.counts[k.name.slice(2)] = +(await env.KV.get(k.name)); }
        if (l.list_complete) break; cur = l.cursor;
      }
      return json(out);
    }
    return json({ error: 'not found' }, 404);
  },

  async scheduled(_ev, env, ctx) { ctx.waitUntil(sendAll(env)); },
};

async function count(env, n) { const k = `c:${n}:${istDate().slice(0, 7)}`; await env.KV.put(k, String(+(await env.KV.get(k) || 0) + 1)); }

async function sendAll(env) {
  const tomorrow = istDate(1), month = tomorrow.slice(0, 7), cap = +env.MONTHLY_CAP || 4;
  const site = EVENTS.filter((e) => e.date === tomorrow);
  for (let cur; ;) {
    const l = await env.KV.list({ prefix: 's:', cursor: cur });
    for (const k of l.keys) {
      const rec = JSON.parse(await env.KV.get(k.name));
      if ((rec.sent[month] || 0) >= cap) continue;
      const mine = rec.events.find((e) => e.date === tomorrow);
      const fest = site.find((e) => (e.kind === 'festival' && rec.prefs.festivals) || (e.kind === 'ekadashi' && rec.prefs.ekadashi));
      if (!mine && !fest) continue;
      const mr = rec.lang === 'mr';
      rec.last = mine
        ? { title: mr ? `उद्या: ${mine.title}` : `Tomorrow: ${mine.title}`, body: mr ? 'तुमच्या "माझे दिवस" मधील दिवस' : 'From your "My dates"', url: `${env.SITE}${mr ? '' : '/en'}/my-dates/` }
        : { title: mr ? `उद्या: ${fest.mr}` : `Tomorrow: ${fest.en}`, body: mr ? 'तुमच्या शहराचे मुहूर्त पाहा' : 'See the muhurat for your city', url: `${env.SITE}${mr ? '' : '/en'}${fest.path}` };
      rec.sent[month] = (rec.sent[month] || 0) + 1;
      const res = await push(env, rec.endpoint);
      if (res.status === 404 || res.status === 410) await env.KV.delete(k.name);   // unsubscribed in the browser
      else await env.KV.put(k.name, JSON.stringify(rec));
    }
    if (l.list_complete) break; cur = l.cursor;
  }
}

// Payload-less Web Push with a VAPID (ES256) JWT.
async function push(env, endpoint) {
  const aud = new URL(endpoint).origin;
  const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const enc = (o) => b64u(new TextEncoder().encode(JSON.stringify(o)));
  const unsigned = `${enc({ typ: 'JWT', alg: 'ES256' })}.${enc({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: env.VAPID_SUBJECT })}`;
  const key = await crypto.subtle.importKey('jwk', JSON.parse(env.VAPID_PRIVATE_JWK), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(unsigned));
  return fetch(endpoint, { method: 'POST', headers: { TTL: '43200', Urgency: 'normal', Authorization: `vapid t=${unsigned}.${b64u(sig)}, k=${env.VAPID_PUBLIC_KEY}` } });
}
