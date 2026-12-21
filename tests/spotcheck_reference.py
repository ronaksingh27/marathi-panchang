"""Spot-check against one public reference panchang (Prokerala, fetched 21 Dec 2026).
Reference values were read by hand from the reference pages; nothing from them is used by the site.
Each row: city, date, first tithi end, first nakshatra end, first yoga end, moonrise (IST, 24h)."""
import json, datetime as dt
REF = [
 ('mumbai','2026-12-21','12-21 17:36','12-21 13:08','12-22 01:31','15:18'),
 ('nagpur','2027-02-23','02-23 21:49','02-23 10:28','02-24 02:26','20:44'),
 ('kolhapur','2027-05-23','05-23 20:41','05-23 19:17','05-23 23:01','21:41'),
 ('chhatrapati-sambhajinagar','2027-06-21','06-21 10:35','06-22 08:08','06-21 07:51','21:08'),
 ('solapur','2027-07-14','07-14 13:10','07-15 03:18','07-14 12:48','15:42'),
 ('mumbai','2027-09-30','09-30 08:05','10-01 02:11','09-30 21:08','06:27'),
 ('nagpur','2027-10-29','10-29 19:06','10-29 10:27','10-30 00:33','05:47'),
 ('pune','2027-12-15','12-15 16:13','12-15 11:21','12-15 13:15','19:50'),
 ('pune','2027-01-14','01-14 13:58','01-14 23:18','01-14 17:21','11:04'),
 ('pune','2027-03-21','03-21 18:21','03-21 22:06','03-21 16:58','17:50'),
 ('mumbai','2027-04-15','04-15 13:21','04-15 09:33','04-15 08:22','13:45'),
 ('mumbai','2027-08-25','08-25 19:20','08-25 12:27','08-25 21:48',None),
 ('solapur','2027-11-10','11-10 09:11','11-11 07:01','11-10 23:40','15:05'),
 ('chhatrapati-sambhajinagar','2027-01-25','01-25 08:10','01-26 01:03','01-25 22:53','21:21'),
 ('kolhapur','2027-11-28','11-28 08:54','11-28 18:39','11-29 03:04','06:45'),
 ('nagpur','2027-08-17','08-17 12:58','08-18 02:31','08-18 01:36','18:43'),
 ('kolhapur','2027-07-18','07-18 21:14','07-18 11:17','07-18 15:20','19:05'),
 ('chhatrapati-sambhajinagar','2027-10-14','10-14 18:49','10-14 22:30','10-14 16:15','17:10'),
 ('solapur','2027-12-31','12-31 08:12','12-31 13:05','12-31 09:44','09:19'),
 ('mumbai','2027-01-15','01-15 14:13','01-15 23:50','01-15 16:17','11:43'),
]
def m(s, y): return dt.datetime.fromisoformat(f"{y}-{s.replace(' ','T')}")
rows=[]; worst=0
for c,d,t,n,yg,mr in REF:
    x=[e for e in json.load(open(f'data/{c}/{d[:7]}.json'))['days'] if e['d']==d][0]; y=d[:4]
    diffs=[]
    for ref,ours in ((t,x['t'][0][1]),(n,x['n'][0][1]),(yg,x['y'][0][1])):
        diffs.append(round((dt.datetime.fromisoformat(ours)-m(ref,y)).total_seconds()/60))
    if mr and x['mr']: diffs.append(round((dt.datetime.fromisoformat(x['mr'])-dt.datetime.fromisoformat(f"{d}T{mr}")).total_seconds()/60))
    else: diffs.append(None)
    worst=max([worst]+[abs(v) for v in diffs if v is not None])
    rows.append(f"| {c} | {d} | {x['t'][0][1][11:]} / {t[6:]} | {x['n'][0][1][11:]} / {n[6:]} | {x['y'][0][1][11:]} / {yg[6:]} | {(x['mr'] or '—')[11:]} / {mr or '—'} | {' '.join('—' if v is None else f'{v:+d}' for v in diffs)} |")
print("| City | Date | Tithi end (ours / ref) | Nakshatra end | Yoga end | Moonrise | Diff min (t n y moon) |\n|---|---|---|---|---|---|---|")
print('\n'.join(rows)); print(f"\nWorst difference: {worst} min over {len(REF)} city-days.")
