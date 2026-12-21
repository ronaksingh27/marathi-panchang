// Build-time data for scripts/postbuild.mjs (OG images, sitemaps). Deleted from dist after use.
import { festivals, cities, MONTHS, monthDays, REF_CITY } from '../lib/data';
import { FEST } from '../content/festivals';
import { MUHURAT } from '../lib/names';
import { span, time, longDate } from '../lib/fmt';
export function GET() {
  const f = festivals();
  const fest = f.festivals.filter((x) => FEST[x.slug]).map((x) => {
    const rows = ['mumbai', 'pune', 'nagpur'].map((c) => {
      const cf = x.cities[c]; const m = cf.m.find((y) => y.s) ?? cf.m[0];
      return { city: cities.find((k) => k.slug === c)!.mr, label: MUHURAT[m.k]?.mr ?? '', value: m.s ? span(m.s, 'mr', cf.date) : time(m.at, 'mr', cf.date) };
    });
    return { slug: x.slug, name: FEST[x.slug].mr.name, en: FEST[x.slug].en.name, date: longDate(x.cities[REF_CITY].date, 'mr'), rows };
  });
  const dayPages = cities.filter((c) => c.dayPages).flatMap((c) => MONTHS.flatMap((ym) => monthDays(c.slug, ym).map((d) => `/${c.slug}/${d.d.slice(0, 4)}/${d.d.slice(5, 7)}/${d.d.slice(8)}/`)));
  const events = [
    ...f.festivals.filter((x) => FEST[x.slug]).map((x) => ({ date: x.cities[REF_CITY].date, slug: x.slug, kind: 'festival', mr: FEST[x.slug].mr.name, en: FEST[x.slug].en.name, path: `/festivals/${x.slug}-2027/` })),
    ...f.ekadashi.map((e) => ({ date: e.cities[REF_CITY].date, slug: e.name, kind: 'ekadashi', mr: 'एकादशी', en: 'Ekadashi', path: '/ekadashi-2027/' })),
  ];
  return new Response(JSON.stringify({
    events, fest, cities: cities.map((c) => c.slug), months: MONTHS, dayPages,
  }));
}
