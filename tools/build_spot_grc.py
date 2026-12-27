"""Builds Spotlight: Ancient Greece: data/geo-grc.js (the map) and data/hist/grc-<snap>.js (its eras' shapes).

Usage: python3 -I tools/build_spot_grc.py <source dir> <spec.py> <coords.json>

Sources, all in <source dir>:
  Natural Earth 5.1.2 (public domain): ne_10m_land, ne_10m_minor_islands, ne_10m_geography_marine_polys.
  historical-basemaps by André Ourednik (GPL-3.0): world_bc1500 … world_bc200.geojson. Approximate borders.
  Points: each place's Wikipedia coordinates (coords.json, made by man-places-factcheck/scripts/fetchcoords.py).
  Sea routes: waypoints in the spec, drawn approximately along the coasts and straits their cards name.
  Regions (Attica, Laconia): rough outlines from the spec's shared border lines, softened and cut to the coast.
  Rivers: ne_10m_rivers_lake_centerlines, or a course drawn in the spec along the towns its article names.
  Mountain ranges: bands along the ridge lines in the spec, approximate.
  Alliances (the Hellenic, Delian and Peloponnesian leagues) are drawn as circles around their members' cities,
  as their Wikipedia articles list them; the spec gives the members.
The spec (man-places-factcheck/spot/grc_spec.py) lists the places: (id, name, kind, Wikipedia title, shape source).
"""
import json, math, os, re, sys, zlib, importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from spot_shapes import inside_ll, soften, signed, cut, band
SRC, SPEC, COORDS = sys.argv[1:4]
code = open(os.path.join(HERE, 'build_geo.py'), encoding='utf-8').read()
head = code[:code.index('\nF = {}')]
sys.argv = [sys.argv[0], SRC, 'eu']
G = {'__file__': os.path.join(HERE, 'build_geo.py')}
exec(compile(head, 'build_geo.py', 'exec'), G)

# From Massalia and Emporion in the west to Gaugamela in the east; the Black Sea's north shore to Egypt.
CENTER, BOX = (20.0, 38.5), [(-4.0, 47.5), (44.5, 47.5), (-4.0, 29.0), (44.5, 29.0)]
G['REGION'] = 'spot'
G['LON0'], G['LAT0'] = math.radians(CENTER[0]), math.radians(CENTER[1])
G['R'] = 500 * 4
pts = [G['proj'](*p) for p in BOX]
G['X0'] = min(p[0] for p in pts); G['Y0'] = min(p[1] for p in pts)
G['W'] = max(p[0] for p in pts) - G['X0']; G['H'] = max(p[1] for p in pts) - G['Y0']
G['M'] = 400
G['keep_tiny'] = True
P, poly_rings, path_poly, path_lines, bbox, area, label_point, lines_of, dp, rings_of = (
    G[k] for k in ('P', 'poly_rings', 'path_poly', 'path_lines', 'bbox', 'area', 'label_point', 'lines_of', 'dp', 'rings_of'))
W, H = G['W'], G['H']
TOL = 0.2
r1 = lambda v: round(v, 1)
gj = lambda name: json.load(open(os.path.join(SRC, name + '.geojson'), encoding='utf-8'))['features']

spec = importlib.util.spec_from_file_location('spec', SPEC); S = importlib.util.module_from_spec(spec); spec.loader.exec_module(S)
coords = json.load(open(COORDS, encoding='utf-8'))
F, cities, problems = {}, [], []

def poly_feat(kind, g, tol=TOL, min_a=0.05):
    polys = poly_rings(g, tol, min_a)
    if not polys: return None
    ps = [p for poly in polys for p in poly[0]]
    return {'k': kind, 'd': path_poly(polys), 'c': [r1(v) for v in label_point(polys)], 'b': bbox(ps), 'a': r1(sum(area(poly[0]) for poly in polys))}
def in_frame(x, y): return -G['M'] < x < W + G['M'] and -G['M'] < y < H + G['M']

# ---------- land: one piece, no modern borders ----------
land_polys = []
for name in ('ne_10m_land', 'ne_10m_minor_islands'):
    for f in gj(name):
        if f['geometry']: land_polys += rings_of(f['geometry'])
near = lambda poly: any(-12 < x < 52 and 22 < y < 55 for x, y in poly[0][::25] + [poly[0][0]])
land_polys = [p for p in land_polys if near(p)]
F['gr-land'] = poly_feat('country', {'type': 'MultiPolygon', 'coordinates': land_polys}, TOL, 0.02)

# ---------- seas ----------
seas = {}
for f in gj('ne_10m_geography_marine_polys'):
    n = f['properties'].get('name')
    if n and f['geometry']: seas.setdefault(n, []).append(f['geometry'])

def ll_of(title):
    c = coords.get(title)
    return (c[1], c[0]) if c else None
def point(pid, kind, lonlat):
    x, y = P(*lonlat)
    if not in_frame(x, y): problems.append(f'{pid}: off the map'); return
    pt = [r1(x), r1(y)]
    F[pid] = {'k': kind, 'pt': pt, 'r': 2, 'c': pt, 'b': [r1(x - 2), r1(y - 2), r1(x + 2), r1(y + 2)], 'a': 0}

# ---------- regions: rough outlines, cut to the coast ----------
def region_ring(pid):
    ring = []
    for name in S.REGION_SHAPES[pid].split():
        back = name.startswith('-'); name = name.lstrip('-')
        line = [tuple(p) for p in S.REGION_LINES[name]]
        if not name.startswith('sea'): line = soften(line)
        if back: line = line[::-1]
        if ring and ring[-1] != line[0]: sys.exit(f'{pid}: {name} does not start where the line before it ends')
        ring += line if not ring else line[1:]
    if ring[0] != ring[-1]: sys.exit(f'{pid}: its lines do not close')
    return ring[:-1]
def region_feat(pid):
    ring, polys = region_ring(pid), []
    x0, x1 = min(p[0] for p in ring), max(p[0] for p in ring); y0, y1 = min(p[1] for p in ring), max(p[1] for p in ring)
    for poly in land_polys:
        land = [tuple(p[:2]) for p in poly[0]]
        if land[0] == land[-1]: land = land[:-1]
        if max(p[0] for p in land) < x0 or min(p[0] for p in land) > x1 or max(p[1] for p in land) < y0 or min(p[1] for p in land) > y1: continue
        if abs(signed(land)) > 5: polys += [[r + r[:1]] for r in cut(ring, land) if abs(signed(r)) > 0.002]   # the mainland, without slivers
        elif all(inside_ll(p, ring) for p in land): polys.append([land + land[:1]])   # an island: all of it or none
    return poly_feat('region', {'type': 'MultiPolygon', 'coordinates': polys}, 0.1, 0.02)

# ---------- mountains and rivers ----------
def ridge_feat(pid, scale=1):
    line, w = S.RIDGES[pid]; seed = sum(map(ord, pid)) + scale * 10
    return poly_feat('range', {'type': 'Polygon', 'coordinates': [(lambda r: r + r[:1])(band(line, w, scale, seed))]}, 0.1, 0.01)
rkey = lambda n: re.sub('[^A-Za-z ]', '', n)   # some names lost their accents in the data
rivers = {}
for f in json.load(open(os.path.join(SRC, '..', 'ne_10m_rivers_lake_centerlines.geojson'), encoding='utf-8'))['features']:   # shared with California's
    n = f['properties'].get('name')
    if n and f['geometry']: rivers.setdefault(rkey(n), []).append(f['geometry'])
def river_feat(pid, names):
    """Natural Earth's line(s) by name, or, with no name, the course in the spec."""
    if names: ls = [[tuple(p[:2]) for p in l] for n in names.split(',') for g in rivers.get(rkey(n), []) for l in lines_of(g)]
    else: ls = [soften([tuple(p) for p in S.RIVERS[pid]], 2)]
    out = []
    for l in ls:   # only the part on this map
        run = []
        for p in l + [None]:
            if p and in_frame(*P(*p)): run.append(P(*p))
            else:
                if len(run) > 1: out.append(dp(run, 0.12))
                run = []
    if not out: problems.append(f'{pid}: no river "{names}"'); return None
    ps = [q for l in out for q in l]; mid = max(out, key=len); c = mid[len(mid) // 2]
    return {'k': 'river', 'd': path_lines(out), 'c': [r1(c[0]), r1(c[1])], 'b': bbox(ps), 'a': 0}

# ---------- the places ----------
for tid, tname, places in S.TOPICS:
    for pid, name, kind, title, shape in places:
        if shape == 'pt' or shape.startswith('pt:') or shape == 'island':
            ll = ll_of(shape[3:] if shape.startswith('pt:') else title)
            if not ll: problems.append(f'{pid}: no coordinates for "{title}"'); continue
            if kind == 'city':
                x, y = P(*ll)
                cities.append({'n': name, 'a3': 'ANC', 'adm1': '', 'pop': 0, 'cap': 0, 'pt': [r1(x), r1(y)]}); continue
            if shape == 'island':
                # The island under the article’s point, or one within about 2 km (Delos, too small for Natural Earth, is a dot).
                hit = [p for p in land_polys if inside_ll(ll, p[0])]
                if not hit:
                    d = lambda p: min(math.hypot(q[0] - ll[0], q[1] - ll[1]) for q in p[0])
                    cand = sorted((p for p in land_polys if abs(p[0][0][0] - ll[0]) < 3 and abs(p[0][0][1] - ll[1]) < 3), key=d)
                    hit = cand[:1] if cand and d(cand[0]) < 0.02 else []
                if hit and area([P(*q) for q in hit[0][0]]) < 4e4:   # not a continent
                    f = poly_feat('island', {'type': 'Polygon', 'coordinates': hit[0]}, 0.1, 0.0005)
                    if f: F[pid] = f; continue
                point(pid, 'island', ll); continue
            point(pid, kind if kind in ('battle', 'peak') else 'spot', ll)
        elif shape.startswith('ne:'):
            gs = seas.get(shape[3:])
            if not gs: problems.append(f'{pid}: no sea "{shape[3:]}"'); continue
            F[pid] = poly_feat('sea', {'type': 'MultiPolygon', 'coordinates': [p for g in gs for p in rings_of(g)]}, TOL, 0.02)
        elif shape.startswith('ridge:'):
            F[pid] = ridge_feat(pid)
        elif shape.startswith('river:'):
            F[pid] = river_feat(pid, shape[6:])
        elif shape == 'region:':
            F[pid] = region_feat(pid)
        elif shape.startswith('route:'):
            l = [P(x, y) for x, y in S.ROUTES[pid]]
            ps = l; c = l[len(l) // 2]
            F[pid] = {'k': 'route', 'd': path_lines([[(x, y) for x, y in l]]), 'c': [r1(c[0]), r1(c[1])], 'b': bbox(ps), 'a': 0}

# Mountains nobody is asked about, so the lie of the land shows around the cities.
for pid in S.RIDGES:
    if pid not in F: F[pid] = ridge_feat(pid)
    for n, s in ((2, .62), (3, .3)): F[f'x{n}-{pid}'] = ridge_feat(pid, s)   # the higher ground inside, shaded darker
for pid, names in S.MORE_RIVERS.items(): F[pid] = river_feat(pid, names)

# ---------- eras: data/hist/grc-<snap>.js ----------
N_COLORS = 12
def color(n, used):
    k = zlib.crc32(n.encode()) % N_COLORS
    for i in range(N_COLORS):
        if (k + i) % N_COLORS not in used: return (k + i) % N_COLORS
    return k
def circle(lonlat, km=40):
    lon, lat = lonlat
    return [[lon + km / 111 / math.cos(math.radians(lat)) * math.cos(t / 24 * 2 * math.pi), lat + km / 111 * math.sin(t / 24 * 2 * math.pi)] for t in range(25)]
def hist_shapes(snap, base, groups):
    out = []
    for f in json.load(open(os.path.join(SRC, f'world_{base}.geojson'), encoding='utf-8'))['features']:
        n = f['properties'].get('NAME')
        if not n or not f['geometry']: continue
        if n in groups.get('_drop', ()): continue
        polys = poly_rings(f['geometry'], 0.3, 0.3)
        if not polys: continue
        ps = [p for poly in polys for p in poly[0]]
        out.append({'n': n, 'd': path_poly(polys), 'b': bbox(ps), 'c': [r1(v) for v in label_point(polys)], 'a': r1(sum(area(poly[0]) for poly in polys))})
    for n, members in groups.items():
        if n == '_drop': continue
        rings, miss = [], []
        for m in members:
            ll = ll_of(m)
            if ll: rings.append([circle(ll)])
            else: miss.append(m)
        if miss: problems.append(f'{snap} {n}: no coordinates for {miss}')
        polys = poly_rings({'type': 'MultiPolygon', 'coordinates': rings}, 0.2, 0.01)
        if not polys: continue
        ps = [p for poly in polys for p in poly[0]]
        out.append({'n': n, 'd': path_poly(polys), 'b': bbox(ps), 'c': [r1(v) for v in label_point(polys)], 'a': r1(sum(area(poly[0]) for poly in polys))})
    # The two sides of a war in clearly different colors: Athens' side blue, Sparta's side orange.
    LEAGUE_K = {'Delian League': 8, 'Hellenic League': 1, 'Peloponnesian League': 5}
    for x in out:
        if x['n'] in LEAGUE_K: x['k'] = LEAGUE_K[x['n']]
    for x in out:
        if 'k' in x: continue
        used = {y['k'] for y in out if 'k' in y and not (y['b'][2] < x['b'][0] or x['b'][2] < y['b'][0] or y['b'][3] < x['b'][1] or x['b'][3] < y['b'][1])}
        x['k'] = color(x['n'], used)
    return out
os.makedirs(os.path.join(HERE, '..', 'data', 'hist'), exist_ok=True)
for snap, base, groups in getattr(S, 'SNAPS', []):
    sh = hist_shapes(snap, base, groups)
    with open(os.path.join(HERE, '..', 'data', 'hist', f'grc-{snap}.js'), 'w', encoding='utf-8') as f:
        f.write(f'// Spotlight: Ancient Greece, {snap}. Generated by tools/build_spot_grc.py from historical-basemaps (André Ourednik, GPL-3.0; approximate borders) and the leagues\' member lists. Do not edit by hand.\n')
        f.write(f'(window.HISTW = window.HISTW || {{}})["grc|{snap}"] = ' + json.dumps(sh, ensure_ascii=False, separators=(',', ':')) + ';\n')

OUT = os.path.join(HERE, '..', 'data', 'geo-grc.js')
data = {'w': r1(W), 'h': r1(H), 'context': '', 'lakes': '', 'f': F, 'cities': cities}
with open(OUT, 'w', encoding='utf-8') as f:
    f.write('// Generated by tools/build_spot_grc.py (Natural Earth, Wikipedia coordinates). Do not edit by hand.\n')
    f.write('(window.GEOS = window.GEOS || {}).grc = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(f'{OUT}: {len(F)} places, {len(cities)} cities, {os.path.getsize(OUT) // 1024} KB, frame {W:.0f}×{H:.0f}')
for p in problems: print('  PROBLEM', p)
