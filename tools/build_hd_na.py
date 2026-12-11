"""Sharper U.S. states and Canadian provinces for North America's zoomed-in detail file (data/hd/geo-na.js).
Run after `python3 -I tools/build_geo.py <ne dir> na --hd`; it replaces those outlines, and the U.S. and Canada
country outlines (joined from them), with finer ones.

Sources, from geoBoundaries (geoboundaries.org, gbOpen ADM1):
  U.S.: U.S. Census Bureau state boundaries (public domain), geoBoundaries-USA-ADM1.geojson
  Canada: Statistics Canada province boundaries (Statistics Canada Open Licence), geoBoundaries-CAN-ADM1_simplified.geojson
Usage: python3 -I tools/build_hd_na.py <natural earth folder> <usa geojson> <can geojson>"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
NE, USA, CAN = sys.argv[1:4]
code = open(os.path.join(HERE, 'build_geo.py'), encoding='utf-8').read()
head = code[:code.index('\nF = {}')]
dissolve_src = re.search(r'\ndef dissolve\(geoms\):.*?\n    return \{[^\n]*\n', code, re.S).group(0)
sys.argv = [sys.argv[0], NE, 'na', '--hd']
G = {'__file__': os.path.join(HERE, 'build_geo.py')}
exec(compile(head + dissolve_src, 'build_geo.py', 'exec'), G)
poly_rings, path_poly, bbox, area, dissolve = G['poly_rings'], G['path_poly'], G['bbox'], G['area'], G['dissolve']
G['keep_tiny'] = True   # keep small islands (Block Island, the Thousand Islands)

FIX = {'SU-SD': 'US-SD', 'CA-QB': 'CA-QC'}   # the source's typos for South Dakota and Quebec
def feats(p):
    return {FIX.get(f['properties']['shapeISO'], f['properties']['shapeISO']): f['geometry'] for f in json.load(open(p, encoding='utf-8'))['features']}
src = {**feats(USA), **feats(CAN)}

OUT = os.path.join(HERE, '..', 'data', 'hd', 'geo-na.js')
s = open(OUT, encoding='utf-8').read()
pre = s[:s.index('.na = ') + 6]
H = json.loads(s[len(pre):].rstrip().rstrip(';'))

TOL, MIN_A = 0.12, 0.002
MIN_A_CA = 0.02   # and its thousands of islets (Lake of the Woods, the Shield's lakes) under about 2 km² are left out
TOL_CA = 0.3   # Canada's Arctic coast is enormous: a little more simplified keeps the file a sensible size
# The game's own boxes (data/geo.js), to catch a wrong match.
g0 = open(os.path.join(HERE, '..', 'data', 'geo.js'), encoding='utf-8').read()
GAME = json.JSONDecoder().raw_decode(g0[g0.index('.na = ') + 6:])[0]['f']
POLYS = {}
def put(fid, g, tol=TOL, min_a=MIN_A):
    G['keep_tiny'] = min_a == MIN_A   # Canada's cutoff is meant: no keeping islets below it
    polys = poly_rings(g, tol, min_a)
    old = GAME[fid]['b']
    # Only pieces inside the game's own box for the place (the Census adds the far northwestern Hawaiian islands, which the game leaves off).
    polys = [poly for poly in polys if any(old[0] - 3 <= x <= old[2] + 3 and old[1] - 3 <= y <= old[3] + 3 for x, y in poly[0])]
    pts = [p for poly in polys for p in poly[0]]
    b = [round(v, 1) for v in bbox(pts)]
    # A big change in the box means a wrong match (small islands can move it a little): keep Natural Earth's outline then.
    if max(abs(x - y) for x, y in zip(old, b)) > 8:
        print('  kept Natural Earth for', fid, old, b); return None
    H['f'][fid] = {'d': path_poly(polys), 'b': b}
    POLYS[fid] = polys
    return sum(area(p[0]) for p in polys)

done = {}
for fid in list(H['f']):
    m = re.match(r's-(US|CA)-(\w+)$', fid)
    if m and m.group(1) + '-' + m.group(2) in src:
        done[fid] = put(fid, src[m.group(1) + '-' + m.group(2)], *((TOL, MIN_A) if m.group(1) == 'US' else (TOL_CA, MIN_A_CA)))
print('states and provinces:', sum(1 for v in done.values() if v), 'of', len(done))

# The U.S. outline: the Census states share their border points exactly, so joining them leaves one clean outline.
us = [i for i in done if i.startswith('s-US-') and done[i]]
ne_us = H['f']['c-USA']['d']
a = put('c-USA', dissolve([src[i[2:]] for i in us]))
print('c-USA area joined', round(a or 0), 'states', round(sum(done[i] for i in us)))

# Canada: the simplified provinces don't share exact points, so the land is the provinces stacked together,
# and the border line is every province edge that doesn't run along another province or the U.S.
ca = [i for i in done if i.startswith('s-CA-') and done[i]]
EPS, CELL = 0.3, 2.0
def segs(polys): return [(r[k - 1], r[k]) for poly in polys for r in poly for k in range(len(r))]
def near_seg(p, a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]; L = dx * dx + dy * dy
    t = 0 if L == 0 else max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L))
    return (p[0] - a[0] - t * dx) ** 2 + (p[1] - a[1] - t * dy) ** 2 <= EPS * EPS
def grid(ss):
    gd = {}
    for s_ in ss:
        (x0, y0), (x1, y1) = s_
        for gx in range(int((min(x0, x1) - EPS) // CELL), int((max(x0, x1) + EPS) // CELL) + 1):
            for gy in range(int((min(y0, y1) - EPS) // CELL), int((max(y0, y1) + EPS) // CELL) + 1):
                gd.setdefault((gx, gy), []).append(s_)
    return gd
def shared(p, gd): return any(near_seg(p, a_, b_) for a_, b_ in gd.get((int(p[0] // CELL), int(p[1] // CELL)), ()))
lines = []
for i in ca:
    others = grid([s_ for j in ca + ['c-USA'] if j != i and j in POLYS for s_ in segs(POLYS[j])])
    cur = []
    for r in (r for poly in POLYS[i] for r in poly):
        ring = r + [r[0]]
        for k in range(1, len(ring)):
            a_, b_ = ring[k - 1], ring[k]
            mid = ((a_[0] + b_[0]) / 2, (a_[1] + b_[1]) / 2)
            inner = shared(a_, others) and shared(b_, others) and shared(mid, others)
            if inner:
                if len(cur) > 1: lines.append(cur)
                cur = []
            else:
                if not cur: cur = [a_]
                cur.append(b_)
        if len(cur) > 1: lines.append(cur)
        cur = []
fmt = G['fmt']
# "join": the game builds Canada's land from these provinces' outlines, so they aren't stored twice.
H['f']['c-CAN'] = {'join': ca, 'b': [round(v, 1) for v in bbox([p for i in ca for poly in POLYS[i] for p in poly[0]])],
                   'bd': ''.join('M' + 'L'.join(fmt(x) + ',' + fmt(y) for x, y in l) for l in lines)}
print('c-CAN border pieces', len(lines))

# Mexico stays Natural Earth, whose border doesn't quite meet the Census one. Underneath both, Natural Earth's
# U.S. outline is drawn in Mexico's color, so a gap between the two reads as Mexico, not as a strip of water;
# the U.S. is drawn above Mexico; and Mexico's own border line skips the stretch along the U.S.
H['under'] = {'d': ne_us, 'as': 'c-MEX', 'below': ['c-MEX', 'c-USA']}
EPS = 0.6
usg = grid(segs(POLYS['c-USA']))
mx_lines, cur = [], []
for sp in re.split(r'(?=M)', H['f']['c-MEX']['d']):
    if not sp: continue
    ring = [tuple(map(float, q.split(','))) for q in re.findall(r'-?[\d.]+,-?[\d.]+', sp)]
    ring = ring + [ring[0]]
    for k in range(1, len(ring)):
        a_, b_ = ring[k - 1], ring[k]
        mid = ((a_[0] + b_[0]) / 2, (a_[1] + b_[1]) / 2)
        if shared(a_, usg) and shared(b_, usg) and shared(mid, usg):
            if len(cur) > 1: mx_lines.append(cur)
            cur = []
        else:
            if not cur: cur = [a_]
            cur.append(b_)
    if len(cur) > 1: mx_lines.append(cur)
    cur = []
H['f']['c-MEX']['bd'] = ''.join('M' + 'L'.join(fmt(x) + ',' + fmt(y) for x, y in l) for l in mx_lines)
print('c-MEX border pieces', len(mx_lines))

# Lakes the new land already leaves open (the Great Lakes, Lake of the Woods): their Natural Earth outlines
# would trace a second, slightly different shore, so they're dropped from the lake layer and marked "open"
# (still tappable, drawn only when highlighted). Lakes inside the land (Great Salt Lake, Lake Winnipeg) stay.
LAND = [r for i in ['c-USA'] + ca if i in POLYS for poly in POLYS[i] for r in poly]
cell = {}
for k_, r in enumerate(LAND):
    x0, y0, x1, y1 = bbox(r)
    for gx in range(int(x0 // 10), int(x1 // 10) + 1):
        for gy in range(int(y0 // 10), int(y1 // 10) + 1): cell.setdefault((gx, gy), []).append(k_)
def on_land(pt):
    c = False
    for k_ in cell.get((int(pt[0] // 10), int(pt[1] // 10)), ()):
        r = LAND[k_]; j = len(r) - 1
        for i_ in range(len(r)):
            (xi, yi), (xj, yj) = r[i_], r[j]
            if (yi > pt[1]) != (yj > pt[1]) and pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi: c = not c
            j = i_
    return c
UB = bbox([p for r in LAND for p in r])
def pts_of(d): return [tuple(map(float, q.split(','))) for q in re.findall(r'-?[\d.]+,-?[\d.]+', d)]
def in_ring(pt, r):
    c = False; j = len(r) - 1
    for i_ in range(len(r)):
        (xi, yi), (xj, yj) = r[i_], r[j]
        if (yi > pt[1]) != (yj > pt[1]) and pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi: c = not c
        j = i_
    return c
def is_open(d):
    """Open water if most points sampled inside the lake are off the new land."""
    rings = [pts_of(sp) for sp in re.split(r'(?=M)', d) if sp]
    rings = [r for r in rings if len(r) > 2]
    if not rings: return False
    big = max(rings, key=area)
    x0, y0, x1, y1 = bbox(big)
    if not (UB[0] < (x0 + x1) / 2 < UB[2] and UB[1] < (y0 + y1) / 2 < UB[3]): return False
    inside = [(x0 + (x1 - x0) * (a_ + .5) / 15, y0 + (y1 - y0) * (b_ + .5) / 15) for a_ in range(15) for b_ in range(15)]
    inside = [q for q in inside if in_ring(q, big)]
    if not inside: return False
    return sum(on_land(q) for q in inside) < len(inside) * 0.5
MEX = GAME['c-MEX']['b']
keep, dropped = [], 0
for sp in re.split(r'(?=M)', H['lakes']):
    if not sp: continue
    ps = pts_of(sp)
    in_mex = ps and MEX[0] < ps[0][0] < MEX[2] and MEX[1] < ps[0][1] < MEX[3] and ps[0][1] > 480
    if not in_mex and is_open(sp): dropped += 1; continue
    keep.append(sp)
H['lakes'] = ''.join(keep)
opened = [i for i, v in H['f'].items() if GAME.get(i, {}).get('k') == 'lake' and v.get('d') and GAME[i]['b'][1] < 480 and is_open(v['d'])]
for i in opened: H['f'][i]['open'] = 1
print('lake pieces dropped', dropped, '| open lakes:', opened)

open(OUT, 'w', encoding='utf-8').write(pre.replace('build_geo.py --hd from Natural Earth (public domain)',
    'build_geo.py --hd from Natural Earth (public domain), U.S. states and Canadian provinces by tools/build_hd_na.py') +
    json.dumps(H, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('bytes', os.path.getsize(OUT))
