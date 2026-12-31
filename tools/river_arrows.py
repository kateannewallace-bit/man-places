"""Writes data/river-arrows.js: small arrows showing which way each river runs, placed along the rivers already on the maps.
Every river's drawn direction was checked by hand from the towns at its two ends (tools/river_flow.py lists them). FLIP: pieces the
map data draws upstream. SKIP: pieces whose direction isn't plain (lakes, side channels, canals), left without arrows.
Rerun after rebuilding any map. Usage: python3 -I tools/river_arrows.py"""
import json, math, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from river_flow import load, pieces, length
FLIP = {
 'na': {'r-red-river': ['Ardmore>Childress', 'Sherman>Ardmore'], 'r-st-lawrence-river': ['Cornwall>Brockville'], 'r-missouri-river': ['Minot>Williston']},
 'sa': {'r-parana-river': ['Ciudad del Este>Guaira'], 'r-tocantins-river': ['Marabá>Gurupi', 'Tucuruí>Marabá', 'Cametá>Tucuruí'], 'r-xingu-river': ['Laranjal do Jari>Altamira'], 'r-amazon-river': ['Laranjal do Jari>Nauta']},
 'eu': {'r-dnieper-river': ['Kherson>Zaporizhzhya', 'Zaporizhzhya>Dnipro', 'Cherkasy>Kyiv', 'Kremenchuk>Cherkasy', 'Dnipro>Kremenchuk', 'Kherson>Kherson'],
        'r-pechora-river': ['Archangel>Berezniki'], 'r-danube-river': ['Bratislava>Regensburg'], 'r-don-river': ['Volgograd>Voronezh', 'Voronezh>Tula', 'Volgodonsk>Volgograd']},
 'as': {'r-yangtze-river': ['Zhenjiang>Wuhan'], 'r-irtysh-river': ['Oskemen>Karamay'], 'r-helmand-river': ['Zabol>Lashkar Gah'], 'r-red-river-vietnam': ['Thái Bình>Dali'],
        'r-amur-river': ["Shuangyashan>Bei'an", "Bei'an>Hailar"]},
 'cal': {'sc-feather-river': ['Nevada City>Truckee', 'Sacramento>Chico']},
 'oc': {'r-waikato-river': ['Manukau>Manukau']},
}
SKIP = {
 'na': {'r-red-river': ['Childress>Childress'], 'r-missouri-river': ['Glasgow>Glasgow'], 'r-mackenzie-river': ['Hay River>Fort Resolution'], 'r-ottawa-river': ['North Bay>New Liskeard'],
        'r-athabasca-river': ['Athabasca>Athabasca'], 'r-peace-river': ['Fort St. John>Fort St. John'], 'r-panama-canal': ['*']},
 'sa': {'r-caroni-river': ['El Manteco>El Manteco']},
 'eu': {'r-dnieper-river': ['Smolensk>Smolensk'], 'r-pechora-river': ['Archangel>Archangel'], 'r-rhone-river': ['Geneva>Lausanne'], 'r-volga-river': ['Engels>Engels'], 'r-kama-river': ['Perm>Berezniki 19']},
 'af': {'r-nile-river': ['Aswan>Aswan', 'Jinja>Entebbe'], 'r-suez-canal': ['*'], 'r-okavango-river': ['Gaborone>Livingstone', 'Livingstone>Livingstone'], 'r-atbara-river': ['Kassala>Kassala'],
        'r-blue-nile': ['Bahir Dar>Bahir Dar', 'Ad Damazīn>Ad Damazīn'], 'r-zambezi-river': ['Lilongwe>Harare']},
 'as': {'r-euphrates-river': ['Adıyaman>Gaziantep', 'Adıyaman>Adıyaman', 'Malatya>Elâzığ'], 'r-jordan-river': ['Al Khalil>Jerusalem'], 'r-irtysh-river': ['Karamay>Karamay'],
        'r-mekong-river': ['Vientiane>Vientiane'], 'r-amur-river': ['Hegang>Hegang']},
 'cal': {'sc-kern-river': ['Bishop>Visalia'], 'sc-trinity-river': ['Redding>Redding', 'Yreka>Yreka', 'Yreka>Redding']},
 'grc': {'gr-v-nile': ['Naucratis>Naucratis 123'], 'x-rhone': ['Massalia>Massalia 22']},
 'oc': {'r-fly-river': ['Port Moresby>Port Moresby 20']},
}
def at(p, d):
    for a, b in zip(p, p[1:]):
        s = math.hypot(b[0] - a[0], b[1] - a[1])
        if s and d <= s: return (a[0] + (b[0] - a[0]) * d / s, a[1] + (b[1] - a[1]) * d / s)
        d -= s
    return p[-1]
def place(p, lo, hi, first, out):
    """An arrow in the middle of this stretch, then in each half, each appearing once the map is zoomed in enough for it to have room."""
    L = hi - lo; k = (46 if first else 150) / L
    if k > 9: return
    m = (lo + hi) / 2; e = max(0, math.ceil(2 * math.log2(max(k, .01)))) / 2; w = 5 / 2 ** e
    (x1, y1), (x2, y2), (x, y) = at(p, max(0, m - w)), at(p, min(length(p), m + w)), at(p, m)
    out.append([e, round(x, 1), round(y, 1), round(math.degrees(math.atan2(y2 - y1, x2 - x1)))])
    place(p, lo, m, False, out); place(p, m, hi, False, out)
res, missing = {}, []
for reg in ['na', 'sa', 'eu', 'af', 'as', 'oc', 'cal', 'grc']:
    G, out = load(reg), []
    near = lambda p: min(G['cities'], key=lambda c: math.hypot(c['pt'][0] - p[0], c['pt'][1] - p[1]))['n']
    used = set()
    for k, f in G['f'].items():
        if f['k'] != 'river': continue
        ps = pieces(f['d']); tot = sum(map(length, ps)); flip, skip = FLIP.get(reg, {}).get(k, []), SKIP.get(reg, {}).get(k, [])
        for p in ps:
            L = length(p)
            if L <= max(4, tot * .04) or '*' in skip: continue   # only the pieces listed and checked
            name = f'{near(p[0])}>{near(p[-1])}'; full = f'{name} {L:.0f}'
            if name in skip or full in skip: used.add((k, name if name in skip else full)); continue
            if name in flip: used.add((k, name)); p = p[::-1]
            place(p, 0, L, True, out)
    missing += [(reg, k, n) for t in (FLIP, SKIP) for k, v in t.get(reg, {}).items() for n in v if n != '*' and (k, n) not in used]
    res[reg] = sorted(out)
if missing: sys.exit(f'These checked pieces are gone; look at them again with river_flow.py: {missing}')
path = os.path.join(HERE, '..', 'data', 'river-arrows.js')
open(path, 'w', encoding='utf-8').write('// Which way the rivers run. Generated by tools/river_arrows.py. Each arrow: [zoom step, x, y, degrees].\nwindow.RIVER_ARROWS = '
    + json.dumps(res, separators=(',', ':')) + ';\n')
print({r: len(v) for r, v in res.items()}, os.path.getsize(path) // 1024, 'KB')
