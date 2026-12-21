import { cities, MONTHS, monthDays, festivals } from './data';
import { FEST } from '../content/festivals';

export const cityPaths = () => cities.map((c) => ({ params: { city: c.slug }, props: { city: c.slug } }));
export const monthPaths = () => cities.flatMap((c) => MONTHS.map((ym) => ({
  params: { city: c.slug, yyyy: ym.slice(0, 4), mm: ym.slice(5) }, props: { city: c.slug, ym },
})));
export const dayPaths = () => cities.filter((c) => c.dayPages).flatMap((c) => MONTHS.flatMap((ym) => monthDays(c.slug, ym).map((d) => ({
  params: { city: c.slug, yyyy: d.d.slice(0, 4), mm: d.d.slice(5, 7), dd: d.d.slice(8) }, props: { city: c.slug, date: d.d },
}))));
export const festPaths = () => festivals().festivals.filter((f) => FEST[f.slug]).map((f) => ({ params: { fest: `${f.slug}-2027` }, props: { slug: f.slug } }));
export const monthPath = (city: string, ym: string) => `/${city}/${ym.slice(0, 4)}/${ym.slice(5)}/`;
export const dayPath = (city: string, iso: string) => `/${city}/${iso.slice(0, 4)}/${iso.slice(5, 7)}/${iso.slice(8)}/`;
