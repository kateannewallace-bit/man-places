"""Builds world history borders for one continent's map: data/hist/<region>-<date>.js, one file per date,
plus (with --index) data/hist-index.js, which says for every name the first and last date it appears.
Source: historical-basemaps by André Ourednik (github.com/aourednik/historical-basemaps), GPL-3.0.
Its borders are approximate: right for "where was Rome," not for exact frontiers.
Usage: python3 -I tools/build_hist_world.py <natural earth folder> <folder with world_*.geojson> <region> [--index]
Same projection and frame as data/geo-<region>.js (the helpers are taken from build_geo.py)."""
import json, os, re, sys, zlib

HERE = os.path.dirname(os.path.abspath(__file__))
NE, SRC, REGION = sys.argv[1], sys.argv[2], sys.argv[3]
INDEX = '--index' in sys.argv
code = open(os.path.join(HERE, 'build_geo.py'), encoding='utf-8').read()
code = code[:code.index('\nF = {}')]
sys.argv = [sys.argv[0], NE, REGION]
G = {'__file__': os.path.join(HERE, 'build_geo.py')}
exec(compile(code, 'build_geo.py', 'exec'), G)
poly_rings, path_poly, bbox, label_point, area = G['poly_rings'], G['path_poly'], G['bbox'], G['label_point'], G['area']

# The dates with a story in data/hist-world.js (1871–1879 and 2012 are near-copies of their neighbors).
SNAPS = ['bc10000', 'bc8000', 'bc5000', 'bc4000', 'bc3000', 'bc2000', 'bc1500', 'bc1000', 'bc700', 'bc500', 'bc400', 'bc323', 'bc300',
         'bc200', 'bc100', 'bc1', '100', '200', '300', '400', '500', '600', '700', '800', '900', '1000', '1100', '1200', '1279', '1300',
         '1400', '1492', '1500', '1530', '1600', '1650', '1700', '1715', '1783', '1800', '1815', '1880', '1900', '1914', '1920', '1930',
         '1938', '1945', '1960', '1994', '2010']
year = lambda s: -int(s[2:]) if s.startswith('bc') else int(s)

# Names in the source that are wrong for the date: shown under a better name, or left out (None).
FIX = {**{(y, 'Maiou'): 'Maidu' for y in ('1530', '1600', '1650', '1700', '1715', '1783', '1800')},  # the source misspells Maidu
       ('bc1500', 'Kingdom of David and Solomon'): 'Canaanite city-states',  # David and Solomon lived about 1000 BCE
       ('bc1500', 'state societies and Aramaean kingdoms'): None,
       ('bc1500', 'Urartu'): None,      # founded about 860 BCE
       ('bc1500', 'Saba'): None,        # about 1000 BCE on
       ('bc1500', 'Phrygians'): None,   # arrived in Anatolia about 1200 BCE
       ('bc1500', 'Arameans'): None, ('bc1500', 'Cimerians'): None,   # both from about 1100-700 BCE
       ('bc1500', 'Celtiberians'): None, ('bc1500', 'Illyrians'): None,  # both named peoples only from about 1000 BCE
       # Names kids know, matching the dates around them.
       ('1492', 'Quechua'): 'Inca Empire', ('1492', 'Mexihcah (Triple Alliance)'): 'Aztec Empire',
       ('1279', 'Great Khanate'): 'Great Khanate (Yuan China)', ('1300', 'Great Khanate'): 'Great Khanate (Yuan China)'}

# Peoples and cultures rather than kingdoms: drawn pale. Words in the name, then names on their own.
PEOPLE_WORDS = re.compile(r'culture|hunter|gatherer|farmer|pastoral|nomad|herder|peoples|tribes|complex|focus|horizon|tradition|forager|fisher|'
                          r'shellfish|bronze age|iron age|paleo|proto-|aborigin|cultures|pottery|burials|megalith|settlers|chiefdoms|bands|'
                          r'mound builders|agricultur|people$|^\w+ans$', re.I)
PEOPLE_NAMES = {'Khoisan', 'Saami', 'Guanches', 'Berbers', 'Celts', 'Scythians', 'Alans', 'Ainu', 'Tibetans', 'Dravidians', 'Austronesians',
                'Burmese', 'Sinic', 'Illyrians', 'Thrace', 'Arameans', 'Vedic Aryans', 'Cimerians', 'Celtiberians', 'Phrygians', 'Blemmyes',
                'Curonians', 'Sabini', 'Sabines', 'Samnites', 'Boii', 'Dumonii', 'Saka', 'Sarmatians', 'Huns', 'Goths', 'Slavs', 'Balts',
                'Germans', 'Picts', 'Inuit', 'Bantu', 'Polynesians', 'Melanesians', 'Micronesians', 'Chinchoros', 'Paracas', 'Nazca', 'Mapuche',
                'Tupi', 'Maori', 'Australian aborigines', 'Hainan', 'Yayoi', 'Jomon', 'Late Jomon culture'}
def is_people(n): return n in PEOPLE_NAMES or bool(PEOPLE_WORDS.search(n))

N_COLORS = 12
def color(n, used):
    k = zlib.crc32(n.encode()) % N_COLORS
    for i in range(N_COLORS):
        if (k + i) % N_COLORS not in used: return (k + i) % N_COLORS
    return k

os.makedirs(os.path.join(HERE, '..', 'data', 'hist'), exist_ok=True)
seen = {}
total = 0
for snap in SNAPS:
    d = json.load(open(os.path.join(SRC, f'world_{snap}.geojson'), encoding='utf-8'))
    by, subj = {}, {}
    for f in d['features']:
        pr = f['properties']
        n = (pr.get('NAME') or '').strip()
        if not n or n.lower() == 'none': continue
        n = FIX.get((snap, n), n)
        if n is None: continue
        g = f['geometry']
        if not g: continue
        cs = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
        by.setdefault(n, []).extend(cs)
        s = (pr.get('SUBJECTO') or pr.get('PARTOF') or '').strip()
        if s and s != n and s.lower() != 'none': subj[n] = s
        if INDEX:
            r = seen.setdefault(n, [year(snap), year(snap)])
            r[0], r[1] = min(r[0], year(snap)), max(r[1], year(snap))
    # The source leaves Switzerland out of 1994 and 2010 (an empty hole). Its borders haven't changed since 1815, so take them from 1960.
    if snap in ('1994', '2010') and 'Switzerland' not in by:
        for f in json.load(open(os.path.join(SRC, 'world_1960.geojson'), encoding='utf-8'))['features']:
            if (f['properties'].get('NAME') or '').strip() == 'Switzerland' and f['geometry']:
                g = f['geometry']; by.setdefault('Switzerland', []).extend(g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']])
        if INDEX and 'Switzerland' in by: seen['Switzerland'][1] = max(seen['Switzerland'][1], year(snap))
    shapes = []
    for n, cs in by.items():
        polys = poly_rings({'type': 'MultiPolygon', 'coordinates': cs}, 0.2, 0.03)
        if not polys: continue
        a = sum(area(poly[0]) for poly in polys)
        if a < 0.4: continue
        pts = [p for poly in polys for p in poly[0]]
        lp = label_point(polys)
        x = {'n': n, 'd': path_poly(polys), 'b': [round(v, 1) for v in bbox(pts)], 'c': [round(lp[0], 1), round(lp[1], 1)], 'a': round(a, 1)}
        if is_people(n): x['p'] = 1
        if n in subj: x['s'] = subj[n]
        if n == 'Quebec' and year(snap) >= 1763: x['s'] = 'UK'  # the source says France; Britain held Quebec from the 1763 Treaty of Paris
        shapes.append(x)
    shapes.sort(key=lambda s: -s['a'])
    # Colors: each name keeps its own color over time where it can; neighbors (touching boxes) never share one.
    near = lambda a, b: a[0] - 1 < b[2] and b[0] - 1 < a[2] and a[1] - 1 < b[3] and b[1] - 1 < a[3]
    for x in shapes:
        if x.get('p'): continue
        used = {y['k'] for y in shapes if 'k' in y and near(x['b'], y['b'])}
        x['k'] = color(x['n'], used)
    js = f'(window.HISTW = window.HISTW || {{}})["{REGION}|{snap}"] = ' + json.dumps(shapes, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(HERE, '..', 'data', 'hist', f'{REGION}-{snap}.js'), 'w', encoding='utf-8').write(js)
    total += len(js)
print(REGION, 'bytes', total)
if INDEX:
    js = 'window.HIST_SPAN = ' + json.dumps(seen, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(HERE, '..', 'data', 'hist-index.js'), 'w', encoding='utf-8').write(js)
    print('index names', len(seen))
