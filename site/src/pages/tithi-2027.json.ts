// Tithi at Mumbai sunrise for every day of 2027, for "My dates": [date, month, adhik, tithi, [tithis in the day]].
import { monthDays, MONTHS } from '../lib/data';
export function GET() {
  const rows = MONTHS.filter((m) => m.startsWith('2027')).flatMap((ym) => monthDays('mumbai', ym).map((d) => [d.d, d.mo.i, d.mo.a ? 1 : 0, d.t[0][0], d.t.map((t) => t[0])]));
  return new Response(JSON.stringify(rows));
}
