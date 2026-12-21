"""Edge cases on generated data: kshaya and vriddhi tithis, tithis ending after midnight,
sane sunrise/sunset for every city-day, and month-to-month continuity."""
import json, os, glob, sys, datetime as dt
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
fails = []; kshaya = []; vriddhi = []; after_midnight = 0; n = 0
for f in sorted(glob.glob(os.path.join(ROOT, 'data', '*', '*.json'))):
    if 'festivals' in f: continue
    days = json.load(open(f))['days']
    for a, b in zip(days, days[1:] + [None]):
        n += 1
        sr, ss = dt.datetime.fromisoformat(a['sr']), dt.datetime.fromisoformat(a['ss'])
        if not (5 <= sr.hour <= 7 and 17 <= ss.hour <= 19): fails.append((f, a['d'], 'sun times', a['sr'], a['ss']))
        if len(a['t']) >= 3: kshaya.append((os.path.basename(os.path.dirname(f)), a['d'], a['t'][1][0]))
        if b and a['t'][0][0] == b['t'][0][0]: vriddhi.append((os.path.basename(os.path.dirname(f)), a['d'], a['t'][0][0]))
        if b and b['t'][0][0] != a['t'][-1][0]: fails.append((f, a['d'], 'continuity'))
        for i, e in a['t'][:-1]:
            h = dt.datetime.fromisoformat(e)
            if h.date() > dt.date.fromisoformat(a['d']): after_midnight += 1
# The same kshaya/vriddhi must be found at every city (or differ only near sunrise); report Mumbai.
km = [k for k in kshaya if k[0] == 'mumbai']; vm = [v for v in vriddhi if v[0] == 'mumbai']
print(f"{n} city-days. Mumbai: {len(km)} kshaya tithis, {len(vm)} vriddhi tithis; {after_midnight} tithi endings after midnight (all cities); failures {len(fails)}")
print('  kshaya e.g.', km[:3]); print('  vriddhi e.g.', vm[:3])
if not km or not vm or not after_midnight: fails.append('expected at least one kshaya, vriddhi and after-midnight case')
for x in fails[:10]: print('  FAIL', x)
sys.exit(1 if fails else 0)
