import type { Lang } from './names';
import { GMONTH, WEEKDAY } from './names';

/** "2027-01-14T21:10" → "रात्री 9:10" / "9:10 pm". Adds the date when it isn't [ref]. */
export function time(iso: string | null | undefined, l: Lang, ref?: string): string {
  if (!iso) return '—';
  const [d, hm] = iso.split('T');
  const [H, M] = hm.split(':').map(Number);
  const h12 = ((H + 11) % 12) + 1;
  const mm = String(M).padStart(2, '0');
  let s: string;
  if (l === 'mr') {
    const part = H < 4 ? 'रात्री' : H < 12 ? 'सकाळी' : H < 16 ? 'दुपारी' : H < 19 ? 'सायं.' : 'रात्री';
    s = `${part} ${h12}:${mm}`;
  } else s = `${h12}:${mm} ${H < 12 ? 'am' : 'pm'}`;
  if (ref && d !== ref) s += l === 'mr' ? ` (${shortDate(d, l)})` : ` (${shortDate(d, l)})`;
  return s;
}
export function span(s: [string, string] | null | undefined, l: Lang, ref?: string) {
  if (!s) return '—';
  const a = time(s[0], l, ref), b = time(s[1], l, ref);
  // Same part of day and same date: "सकाळी 8:25 – 9:47" / "8:25 – 9:47 am".
  if (s[0].slice(0, 10) === s[1].slice(0, 10)) {
    if (l === 'mr') { const pa = a.split(' ')[0], pb = b.split(' ')[0]; if (pa === pb) return `${a} – ${b.slice(pb.length + 1)}`; }
    else if (a.endsWith(b.slice(-2)) && !a.includes('(')) return `${a.slice(0, -3)} – ${b}`;
  }
  return `${a} – ${b}`;
}
export function shortDate(iso: string, l: Lang) {
  const [, m, d] = iso.split('-').map(Number);
  return l === 'mr' ? `${d} ${GMONTH.mr[m - 1]}` : `${d} ${GMONTH.en[m - 1].slice(0, 3)}`;
}
export function longDate(iso: string, l: Lang, withDay = true) {
  const [y, m, d] = iso.split('-').map(Number);
  const w = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const base = l === 'mr' ? `${d} ${GMONTH.mr[m - 1]} ${y}` : `${d} ${GMONTH.en[m - 1]} ${y}`;
  return withDay ? (l === 'mr' ? `${WEEKDAY.mr[w]}, ${base}` : `${WEEKDAY.en[w]}, ${base}`) : base;
}
export function minutes(iso: string) { // minutes since epoch-ish for arithmetic within the site
  return Date.parse(iso + ':00+05:30') / 60000;
}

/** Prefix a path for the language: Marathi at root, English under /en. */
export function href(p: string, l: Lang) { return (l === 'en' ? '/en' : '') + p; }

export const UI = {
  mr: {
    site: 'पंचांग', tagline: 'महाराष्ट्रातील शहरांसाठी अचूक दैनंदिन पंचांग',
    today: 'आजचे पंचांग', tithi: 'तिथी', nakshatra: 'नक्षत्र', yoga: 'योग', karana: 'करण', paksha: 'पक्ष',
    sunrise: 'सूर्योदय', sunset: 'सूर्यास्त', moonrise: 'चंद्रोदय', moonset: 'चंद्रास्त', until: 'पर्यंत', then: 'नंतर',
    rahu: 'राहू काळ', yama: 'यमगंड', gulika: 'गुलिक काळ', abhijit: 'अभिजित मुहूर्त', brahma: 'ब्राह्म मुहूर्त', dur: 'दुर्मुहूर्त',
    sunSign: 'सूर्य राशी', moonSign: 'चंद्र राशी', month: 'मास (अमांत)', shaka: 'शके', samvat: 'संवत्सर', weekday: 'वार',
    good: 'शुभ', mixed: 'मध्यम', caution: 'सावधान', running: 'सुरू', festivals: 'सण आणि उत्सव', upcoming: 'पुढील सण',
    city: 'शहर', changeCity: 'शहर बदला', month_: 'महिना', prevDay: 'मागील दिवस', nextDay: 'पुढील दिवस',
    prevMonth: 'मागील महिना', nextMonth: 'पुढील महिना', tomorrow: 'उद्या', calendar: 'मराठी कॅलेंडर', print: 'छापा',
    share: 'कुटुंबासोबत शेअर करा', method: 'स्विस एफेमेरिसने गणना केलेले', methodLink: 'गणना पद्धत',
    timesFor: 'वेळा', allCities: 'सर्व शहरांसाठी वेळा', date: 'तारीख', inDays: (n: number) => n === 0 ? 'आज' : n === 1 ? 'उद्या' : `${n} दिवसांनी`,
    nextEkadashi: 'पुढची एकादशी', nextSankashti: 'पुढची संकष्टी', wedAbhijit: 'बुधवारी अभिजित मुहूर्त वर्ज्य मानतात.',
    language: 'English', myDates: 'माझे दिवस', noMoonrise: 'आज चंद्रोदय नाही', ekadashi: 'एकादशी', sankashti: 'संकष्टी चतुर्थी',
    purnimaAmavasya: 'पौर्णिमा आणि अमावास्या', angaraki: 'अंगारकी', begins: 'प्रारंभ', ends: 'समाप्ती',
  },
  en: {
    site: 'Panchang', tagline: 'Accurate daily panchang for the cities of Maharashtra',
    today: "Today's panchang", tithi: 'Tithi', nakshatra: 'Nakshatra', yoga: 'Yoga', karana: 'Karana', paksha: 'Paksha',
    sunrise: 'Sunrise', sunset: 'Sunset', moonrise: 'Moonrise', moonset: 'Moonset', until: 'until', then: 'then',
    rahu: 'Rahu Kaal', yama: 'Yamaganda', gulika: 'Gulika Kaal', abhijit: 'Abhijit muhurat', brahma: 'Brahma muhurat', dur: 'Dur muhurat',
    sunSign: 'Sun sign', moonSign: 'Moon sign', month: 'Month (amanta)', shaka: 'Shaka', samvat: 'Samvatsara', weekday: 'Weekday',
    good: 'Good', mixed: 'Mixed', caution: 'Caution', running: 'now', festivals: 'Festivals', upcoming: 'Coming up',
    city: 'City', changeCity: 'Change city', month_: 'Month', prevDay: 'Previous day', nextDay: 'Next day',
    prevMonth: 'Previous month', nextMonth: 'Next month', tomorrow: 'Tomorrow', calendar: 'Marathi calendar', print: 'Print',
    share: 'Share with your family', method: 'Calculated with Swiss Ephemeris', methodLink: 'methodology',
    timesFor: 'Times', allCities: 'Times for every city', date: 'Date', inDays: (n: number) => n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`,
    nextEkadashi: 'Next Ekadashi', nextSankashti: 'Next Sankashti', wedAbhijit: 'Abhijit is traditionally avoided on Wednesdays.',
    language: 'मराठी', myDates: 'My dates', noMoonrise: 'No moonrise today', ekadashi: 'Ekadashi', sankashti: 'Sankashti Chaturthi',
    purnimaAmavasya: 'Purnima and Amavasya', angaraki: 'Angaraki', begins: 'Begins', ends: 'Ends',
  },
} as const;
export function monthLabel(ym: string, l: Lang) {
  const [y, m] = ym.split('-').map(Number); return `${GMONTH[l][m - 1]} ${y}`;
}
