"""Builds data/ancient-<region>.js: borders of the ancient world on one continent's map, for a few dates.
Source: historical-basemaps by André Ourednik (github.com/aourednik/historical-basemaps), GPL-3.0.
Its borders are approximate (BORDERPRECISION 1): right for "where was Rome," not for exact frontiers.
Usage: python3 -I tools/build_ancient.py <natural earth folder> <folder with world_*.geojson> <eu|af>
Same projection and frame as data/geo-<region>.js (the helpers are taken from build_geo.py)."""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
NE, SRC, REGION = sys.argv[1], sys.argv[2], sys.argv[3]
code = open(os.path.join(HERE, 'build_geo.py'), encoding='utf-8').read()
code = code[:code.index('\nF = {}')]
sys.argv = [sys.argv[0], NE, REGION]
G = {'__file__': os.path.join(HERE, 'build_geo.py')}
exec(compile(code, 'build_geo.py', 'exec'), G)
poly_rings, path_poly, bbox, label_point, area = G['poly_rings'], G['path_poly'], G['bbox'], G['label_point'], G['area']

SNAPS = ['bc1500', 'bc500', 'bc323', '100']
# Names in the source that are wrong for the date: shown under a better name, or left out (None).
FIX = {('bc1500', 'Kingdom of David and Solomon'): 'Canaanite city-states',  # David and Solomon lived about 1000 BCE
       ('bc1500', 'state societies and Aramaean kingdoms'): None,
       ('bc1500', 'Urartu'): None,      # founded about 860 BCE
       ('bc1500', 'Saba'): None,        # about 1000 BCE on
       ('bc1500', 'Phrygians'): None,   # arrived in Anatolia about 1200 BCE
       ('bc1500', 'Arameans'): None, ('bc1500', 'Cimerians'): None,   # both from about 1100-700 BCE
       ('bc1500', 'Celtiberians'): None, ('bc1500', 'Illyrians'): None}  # both named peoples only from about 1000 BCE

out = {}
for snap in SNAPS:
    d = json.load(open(os.path.join(SRC, f'world_{snap}.geojson'), encoding='utf-8'))
    by = {}
    for f in d['features']:
        n = (f['properties'].get('NAME') or '').strip()
        if not n: continue
        n = FIX.get((snap, n), n)
        if n is None: continue
        g = f['geometry']
        cs = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
        by.setdefault(n, []).extend(cs)
    shapes = []
    for n, cs in by.items():
        polys = poly_rings({'type': 'MultiPolygon', 'coordinates': cs}, 0.12, 0.02)
        if not polys: continue
        pts = [p for poly in polys for p in poly[0]]
        a = sum(area(poly[0]) for poly in polys)
        if a < 0.3: continue
        lp = label_point(polys)
        shapes.append({'n': n, 'd': path_poly(polys), 'b': [round(v, 1) for v in bbox(pts)], 'c': [round(lp[0], 1), round(lp[1], 1)], 'a': round(a, 1)})
    shapes.sort(key=lambda s: -s['a'])
    out[snap] = shapes
    print(snap, len(shapes), ', '.join(s['n'] for s in shapes[:12]))

js = f'(window.ANCIENT_GEO = window.ANCIENT_GEO || {{}}).{REGION} = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(os.path.join(HERE, '..', 'data', f'ancient-{REGION}.js'), 'w', encoding='utf-8').write(js)
print('bytes', len(js))
