import { festivals, cities } from './data';
import { FEST } from '../content/festivals';

export interface Up { slug: string; date: string; kind: 'festival' | 'ekadashi' | 'sankashti'; name?: string; moonrise?: string | null }

const cache = new Map<string, Up[]>();
/** All dated events for a city, sorted. */
export function events(city: string): Up[] {
  if (cache.has(city)) return cache.get(city)!;
  const f = festivals(); const out: Up[] = [];
  for (const x of f.festivals) if (FEST[x.slug] && x.cities[city]) out.push({ slug: x.slug, date: x.cities[city].date, kind: 'festival' });
  for (const e of f.ekadashi) if (e.cities[city]) out.push({ slug: 'ekadashi', name: e.name, date: e.cities[city].date, kind: 'ekadashi' });
  for (const s of f.sankashti) if (s.cities[city]) out.push({ slug: 'sankashti', date: s.cities[city].date, kind: 'sankashti', moonrise: s.cities[city].m[0]?.at });
  out.sort((a, b) => a.date.localeCompare(b.date));
  cache.set(city, out); return out;
}
export function next(city: string, from: string, kind?: Up['kind'], n = 1) {
  return events(city).filter((e) => e.date >= from && (!kind || e.kind === kind)).slice(0, n);
}
export function daysBetween(a: string, b: string) { return Math.round((Date.parse(b) - Date.parse(a)) / 864e5); }
export const allCitySlugs = cities.map((c) => c.slug);
