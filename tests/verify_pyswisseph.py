"""Cross-check generated data against the official Python Swiss Ephemeris binding.
Random city-days: sunrise, sunset, tithi and nakshatra at sunrise plus their end times.
Pass = every difference <= 1 minute (the JSON is rounded to the minute)."""
import json, random, sys, os, datetime as dt
import swisseph as swe
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EPHE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, '..', 'JyotishCalc', 'app', 'src', 'main', 'assets', 'ephe')
N = int(sys.argv[2]) if len(sys.argv) > 2 else 500
swe.set_ephe_path(EPHE); swe.set_sid_mode(swe.SIDM_LAHIRI)
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
FL = swe.FLG_SWIEPH | swe.FLG_SIDEREAL
def lon(jd, b): return swe.calc_ut(jd, b, FL)[0][0]
def tithi(jd): return int(((lon(jd, 1) - lon(jd, 0)) % 360) / 12)
def nak(jd): return int(lon(jd, 1) * 27 / 360) % 27
def jd_of(s):  # "2027-01-01T07:07" IST
    d = dt.datetime.fromisoformat(s).replace(tzinfo=IST).astimezone(dt.timezone.utc)
    return swe.julday(d.year, d.month, d.day, d.hour + d.minute / 60 + d.second / 3600)
def end_of(f, jd):
    v = f(jd); t = jd
    while f(t + 1/24) == v: t += 1/24
    lo, hi = t, t + 1/24
    while (hi - lo) * 86400 > 1:
        m = (lo + hi) / 2
        if f(m) == v: lo = m
        else: hi = m
    return hi
cities = {l.split('\t')[0]: (float(l.split('\t')[3]), float(l.split('\t')[4]))
          for l in open(os.path.join(ROOT, 'data', 'cities.tsv'), encoding='utf-8') if l.strip() and not l.startswith('#')}
random.seed(2027)
worst = 0; fails = []; checks = 0
for _ in range(N):
    c = random.choice(list(cities)); lat, lo_ = cities[c]
    month = random.choice(sorted(f for f in os.listdir(os.path.join(ROOT, 'data', c))))
    day = random.choice(json.load(open(os.path.join(ROOT, 'data', c, month)))['days'])
    d = dt.date.fromisoformat(day['d'])
    mid = dt.datetime(d.year, d.month, d.day, tzinfo=IST).astimezone(dt.timezone.utc)
    jd0 = swe.julday(mid.year, mid.month, mid.day, mid.hour + mid.minute / 60)
    rise = swe.rise_trans(jd0, 0, swe.CALC_RISE, (lo_, lat, 0), 1013.25, 15.0, swe.FLG_SWIEPH)[1][0]
    sset = swe.rise_trans(rise, 0, swe.CALC_SET, (lo_, lat, 0), 1013.25, 15.0, swe.FLG_SWIEPH)[1][0]
    pairs = [('sunrise', rise, jd_of(day['sr'])), ('sunset', sset, jd_of(day['ss'])),
             ('tithi-end', end_of(tithi, rise), jd_of(day['t'][0][1])),
             ('nakshatra-end', end_of(nak, rise), jd_of(day['n'][0][1]))]
    if tithi(rise) != day['t'][0][0]: fails.append((c, day['d'], 'tithi index', tithi(rise), day['t'][0][0]))
    if nak(rise) != day['n'][0][0]: fails.append((c, day['d'], 'nakshatra index', nak(rise), day['n'][0][0]))
    for name, ref, got in pairs:
        diff = abs(ref - got) * 1440; checks += 1; worst = max(worst, diff)
        if diff > 1.0: fails.append((c, day['d'], name, round(diff, 2)))
print(f"pyswisseph {swe.version}: {N} city-days, {checks} time checks + {2*N} index checks; worst diff {worst:.2f} min; failures {len(fails)}")
for f in fails[:20]: print('  FAIL', f)
sys.exit(1 if fails else 0)
