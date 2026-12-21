import fs from 'node:fs';
import path from 'node:path';

export const DATA = path.resolve(process.cwd(), '../data');
export const YEAR = 2027;
export const SITE = (process.env.SITE_URL || 'https://marathi-panchang.pages.dev').replace(/\/$/, '');
export const REPO = 'https://github.com/ronaksingh27/marathi-panchang';

export type Span = [string, string] | null;
export interface Day {
  d: string; w: number; sr: string; ss: string; sr2: string; mr: string | null; mset: string | null;
  t: [number, string][]; n: [number, string][]; y: [number, string][]; k: [number, string][];
  mrs: [number, string][]; srs: number; mo: { i: number; a: boolean }; sk: number; sv: number;
  cg: [string, string, string][]; rk: Span; yg: Span; gk: Span; ab: Span; bm: Span; dm: Span[]; f: string[];
}
export interface City { slug: string; en: string; mr: string; lat: number; lon: number; rank: number; dayPages: boolean }
export interface Muh { k: string; s: Span; at: string | null }
export interface CityFest { date: string; tithi: Span; note?: string; m: Muh[]; angaraki?: boolean }
export interface Fest { slug: string; type: string; cities: Record<string, CityFest> }
export interface Festivals {
  year: number; festivals: Fest[];
  ekadashi: { name: string; krishna: boolean; month: number; adhik: boolean; cities: Record<string, CityFest> }[];
  sankashti: { month: number; cities: Record<string, CityFest> }[];
  purnimaAmavasya: { tithi: number; month: number; adhik: boolean; cities: Record<string, CityFest> }[];
  months: { i: number; adhik: boolean; shaka: number; start: string; end: string }[];
  vrats: Record<'pradosh' | 'vinayaki' | 'shivratri', { tithi: number; month: number; cities: Record<string, CityFest> }[]>;
  shraddha: { tithi: number; cities: Record<string, CityFest> }[];
  shravan: { mondays: string[]; tuesdays: string[] };
  vivah: { date: string; w: [string, string, number, number][] }[];
  griha: { date: string; w: [string, string, number, number][] }[];
}

export const cities: City[] = fs.readFileSync(path.join(DATA, 'cities.tsv'), 'utf8').split('\n')
  .filter((l) => l.trim() && !l.startsWith('#')).map((l) => {
    const c = l.split('\t');
    return { slug: c[0], en: c[1], mr: c[2], lat: +c[3], lon: +c[4], rank: +c[5], dayPages: c[6].trim() === '1' };
  });
export const cityBySlug = Object.fromEntries(cities.map((c) => [c.slug, c]));

const monthCache = new Map<string, Day[]>();
export function monthDays(city: string, ym: string): Day[] {
  const key = city + ym;
  if (!monthCache.has(key)) {
    const f = path.join(DATA, city, ym + '.json');
    monthCache.set(key, fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).days : []);
  }
  return monthCache.get(key)!;
}
export const MONTHS: string[] = ['2026-12', ...Array.from({ length: 12 }, (_, i) => `${YEAR}-${String(i + 1).padStart(2, '0')}`)];
export const FIRST_DAY = '2026-12-01';
export const LAST_DAY = `${YEAR}-12-31`;

export function day(city: string, iso: string): Day | undefined {
  return monthDays(city, iso.slice(0, 7)).find((d) => d.d === iso);
}
export function addDays(iso: string, n: number) {
  const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10);
}
export function inRange(iso: string) { return iso >= FIRST_DAY && iso <= LAST_DAY; }

/** Today's date in IST at build time (override with TODAY=YYYY-MM-DD). Clamped to the data range. */
export function today(): string {
  const t = process.env.TODAY || new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
  return t < FIRST_DAY ? FIRST_DAY : t > LAST_DAY ? LAST_DAY : t;
}

let _f: Festivals | null = null;
export function festivals(): Festivals {
  if (!_f) _f = JSON.parse(fs.readFileSync(path.join(DATA, `festivals-${YEAR}.json`), 'utf8'));
  return _f!;
}
export const REF_CITY = 'mumbai';
