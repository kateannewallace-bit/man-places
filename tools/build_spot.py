"""Builds a Spotlight map (a small, detailed region learned like a continent) as data/geo-<id>.js.

Usage: python3 -I tools/build_spot.py cal <source dir> <spec.py> <coords.json>

Spotlight: California (cal). Sources, all in <source dir>:
  geoBoundaries gbOpen (geoboundaries.org): USA ADM1 and ADM2, simplified (U.S. Census Bureau TIGER, public domain);
    MEX ADM0, simplified (INEGI, via geoBoundaries).
  Natural Earth 5.1.2 (public domain): ne_10m_rivers_lake_centerlines, ne_10m_rivers_north_america,
    ne_10m_lakes, ne_10m_lakes_north_america.
  U.S. EPA Level III Ecoregions (public domain), epa-l3-<code>.geojson, from
    https://geodata.epa.gov/arcgis/rest/services/ORD/USEPA_Ecoregions_Level_III_and_IV/MapServer/11
  Points: each place's Wikipedia coordinates (coords.json, made by man-places-factcheck/scripts/fetchcoords.py).
The spec lists the places: (id, name, kind, Wikipedia title, shape source). See man-places-factcheck/spot/cal_spec.py.
"""
import json, math, os, sys, importlib.util

HERE = os.path.dirname(os.path.abspath(__file__))
SPOT, SRC, SPEC, COORDS = sys.argv[1:5]
code = open(os.path.join(HERE, 'build_geo.py'), encoding='utf-8').read()
head = code[:code.index('\nF = {}')]
sys.path.insert(0, HERE)
from spot_shapes import inside_ll, signed, cut, band, blob
import re
dissolve_src = re.search(r'\ndef dissolve\(geoms\):.*?\n    return \{[^\n]*\n', code, re.S).group(0)
sys.argv = [sys.argv[0], SRC, 'na']
G = {'__file__': os.path.join(HERE, 'build_geo.py')}
exec(compile(head, 'build_geo.py', 'exec'), G)

# ---------- this Spotlight's projection and frame ----------
CONF = {
    # California, with a strip of Oregon, Nevada, Arizona and Baja California around it.
    'cal': dict(center=(-119.4, 37.3), box=[(-125.2, 42.6), (-113.6, 42.6), (-125.2, 32.0), (-113.6, 32.0)]),
}[SPOT]
G['REGION'] = 'spot'
G['LON0'], G['LAT0'] = math.radians(CONF['center'][0]), math.radians(CONF['center'][1])
G['R'] = 500 * 11
pts = [G['proj'](*p) for p in CONF['box']]
G['X0'] = min(p[0] for p in pts); G['Y0'] = min(p[1] for p in pts)
G['W'] = max(p[0] for p in pts) - G['X0']; G['H'] = max(p[1] for p in pts) - G['Y0']
G['M'] = 600   # neighbors drawn well past the frame, so a zoomed-out view never shows an empty edge
G['keep_tiny'] = True
exec(compile(dissolve_src, 'build_geo.py', 'exec'), G)
P, poly_rings, path_poly, path_lines, bbox, area, label_point, lines_of, dp, rings_of, dissolve = (
    G[k] for k in ('P', 'poly_rings', 'path_poly', 'path_lines', 'bbox', 'area', 'label_point', 'lines_of', 'dp', 'rings_of', 'dissolve'))
W, H = G['W'], G['H']
TOL = 0.25
r1 = lambda v: round(v, 1)

def gj(name):
    return json.load(open(os.path.join(SRC, name + '.geojson'), encoding='utf-8'))['features']

spec = importlib.util.spec_from_file_location('spec', SPEC); S = importlib.util.module_from_spec(spec); spec.loader.exec_module(S)
coords = json.load(open(COORDS, encoding='utf-8'))
F, cities, problems = {}, [], []

def poly_feat(kind, g, tol=TOL, min_a=0.3):
    polys = poly_rings(g, tol, min_a)
    if not polys: return None
    ps = [p for poly in polys for p in poly[0]]
    return {'k': kind, 'd': path_poly(polys), 'c': [r1(v) for v in label_point(polys)], 'b': bbox(ps), 'a': r1(sum(area(poly[0]) for poly in polys))}

# Half-planes (lon, lat pairs a -> b; keeps the left side) for trimming an outline to California's side of a border.
def clip_ll(g, lines):
    def side(p, a, b): return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) >= 0
    def cut(p, q, a, b):
        d1 = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); d2 = (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])
        t = d1 / (d1 - d2); return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]
    out = []
    for poly in rings_of(g):
        r = poly[0][:-1]
        for a, b in lines:
            n = []
            for i in range(len(r)):
                p, q = r[i - 1], r[i]
                if side(q, a, b) != side(p, a, b): n.append(cut(p, q, a, b))
                if side(q, a, b): n.append(q)
            r = n
            if len(r) < 3: break
        if len(r) >= 3: out.append([r + [r[0]]])
    return {'type': 'MultiPolygon', 'coordinates': out}

# ---------- land: the Spotlight's state, its neighbors as context ----------
states = {f['properties']['shapeISO']: f['geometry'] for f in gj('usa-adm1-simplified')}
home = {'cal': 'US-CA'}[SPOT]
ctx = []
for iso, g in states.items():
    if iso == home: continue
    polys = poly_rings(g, TOL, 0.3)
    if polys: ctx.append(path_poly(polys))
for f in gj('mex-adm0-simplified'):
    polys = poly_rings(f['geometry'], TOL, 0.3)
    if polys: ctx.append(path_poly(polys))
F['sc-land'] = poly_feat('country', states[home], TOL, 0.05)   # drawn as the land (no question asks for it)

# Counties of the home state: those whose middle lies inside it.
home_rings = [poly[0] for poly in rings_of(states[home])]
counties = {}
for f in gj('usa-adm2-simplified'):
    g = f['geometry']; r = max((poly[0] for poly in rings_of(g)), key=len)
    mid = [sum(p[0] for p in r) / len(r), sum(p[1] for p in r) / len(r)]
    if any(inside_ll(mid, hr) for hr in home_rings): counties[f['properties']['shapeName']] = g
    elif any(inside_ll(mid, poly[0]) for poly in rings_of(states['US-OR'])): counties['OR:' + f['properties']['shapeName']] = g   # (the 1941 State of Jefferson)

# ---------- water ----------
river_src = {}
for name in ('ne_10m_rivers_lake_centerlines', 'ne_10m_rivers_north_america'):
    for f in gj(name):
        n = f['properties'].get('name')
        if n and f['geometry']: river_src.setdefault(n, []).append(f['geometry'])
lake_src = {}
for name in ('ne_10m_lakes', 'ne_10m_lakes_north_america'):
    for f in gj(name):
        n = f['properties'].get('name')
        if n and f['geometry']: lake_src.setdefault(n, []).append(f['geometry'])
roads = {}
for f in gj('ne_10m_roads'):
    q = f['properties']
    if f['geometry'] and q.get('level') in ('Interstate', 'Federal', 'State') and q.get('name'):
        roads.setdefault((q['level'], q['name']), []).append(f['geometry'])
ROAD_LEVEL = {'I': 'Interstate', 'US': 'Federal', 'SR': 'State'}
lakes_all = []
for gs in lake_src.values():
    for g in gs:
        polys = poly_rings(g, TOL, 0.05)
        if polys: lakes_all.append(path_poly(polys))

def in_frame(x, y): return -G['M'] < x < W + G['M'] and -G['M'] < y < H + G['M']

# ---------- the places ----------
KIND = {'city': 'city', 'peak': 'peak', 'river': 'river', 'lake': 'lake', 'range': 'range', 'valley': 'plain', 'desert': 'desert', 'region': 'region'}
for tid, tname, places in S.TOPICS:
    for pid, name, kind, title, shape in places:
        if shape == 'pt' or shape.startswith('pt:') or shape.startswith('counties:') and not shape[9:]:
            c = coords.get(shape[3:] if shape.startswith('pt:') else title)   # pt:<title>: a point from another article (the Lost Coast's King Range)
            if not c: problems.append(f'{pid}: no coordinates for "{title}"'); continue
            x, y = P(c[1], c[0])
            if not in_frame(x, y): problems.append(f'{pid}: off the map'); continue
            pt = [r1(x), r1(y)]
            if kind == 'city': cities.append({'n': name, 'a3': 'CAL', 'adm1': 'California', 'pop': 0, 'cap': 1 if pid == 'sc-sacramento' else 0, 'pt': pt}); continue
            k = 'peak' if kind == 'peak' else 'spot'
            F[pid] = {'k': k, 'pt': pt, 'r': 2, 'c': pt, 'b': [r1(x - 2), r1(y - 2), r1(x + 2), r1(y + 2)], 'a': 0}
        elif shape.startswith('ne:'):
            n = shape[3:]
            if kind == 'river':
                ls = [dp([P(x, y) for x, y in l], 0.3) for g in river_src.get(n, []) for l in lines_of(g) if l]
                ls = [l for l in ls if any(in_frame(*q) for q in l)]
                if not ls: problems.append(f'{pid}: no river "{n}"'); continue
                ps = [q for l in ls for q in l]; mid = max(ls, key=len); c = mid[len(mid) // 2]
                F[pid] = {'k': 'river', 'd': path_lines(ls), 'c': [r1(c[0]), r1(c[1])], 'b': bbox(ps), 'a': 0}
            else:
                gs = [g for g in lake_src.get(n, []) if poly_rings(g, TOL, 0.02)]
                if not gs: problems.append(f'{pid}: no lake "{n}"'); continue
                F[pid] = poly_feat('lake', {'type': 'MultiPolygon', 'coordinates': [p for g in gs for p in rings_of(g)]}, TOL, 0.02)
        elif shape.startswith('road:'):
            lv, num = shape[5:].split('-')
            ls = []
            for g in roads.get((ROAD_LEVEL[lv], num), []):
                for l in lines_of(g):
                    if not l: continue
                    # A state route number repeats from state to state (Oregon has a Route 99): keep this state's only.
                    # Only the stretch in this state (the articles are "Interstate 5 in California"); this also keeps
                    # state route numbers that repeat elsewhere (Oregon has a Route 99) off the map.
                    if not any(inside_ll(l[len(l) // 2], hr) for hr in home_rings): continue
                    ls.append(dp([P(x, y) for x, y in l], 0.3))
            ls = [l for l in ls if any(in_frame(*q) for q in l)]
            if not ls: problems.append(f'{pid}: no road {shape}'); continue
            ps = [q for l in ls for q in l]; mid = max(ls, key=len); c = mid[len(mid) // 2]
            F[pid] = {'k': 'road', 'd': path_lines(ls), 'c': [r1(c[0]), r1(c[1])], 'b': bbox(ps), 'a': 0}
        elif shape.startswith('epa:'):
            gs = [json.load(open(os.path.join(SRC, f'epa-l3-{c}.geojson')))['features'][0]['geometry'] for c in shape[4:].split(',')]
            g = dissolve(gs) if len(gs) > 1 else gs[0]
            # The Colorado Desert is the Sonoran Desert's California part: west of the Colorado River, north of Mexico.
            if pid == 'sc-colorado-desert': g = clip_ll(g, [((-114.6, 40), (-114.6, 30)), ((-117.12, 32.534), (-114.72, 32.718))])
            # The Central Valley's two halves meet in the Delta: cut it there, at 38.1 north.
            if pid == 'sc-sacramento-valley': g = clip_ll(g, [((-125, 38.1), (-113, 38.1))])
            if pid == 'sc-san-joaquin-valley': g = clip_ll(g, [((-113, 38.1), (-125, 38.1))])
            F[pid] = poly_feat(KIND.get(kind, 'range'), g, TOL, 0.3)
        elif shape in ('band:', 'blob:', 'land:', 'water:', 'islands:'):
            # Drawn by hand in the spec (SHAPES): a band along a valley, a rounded outline, one cut to the shore
            # (land: the part ashore; water: the part at sea), or the islands inside a box.
            v = S.SHAPES[pid]
            if shape == 'islands:': rings = [r for r in home_rings if len(r) < 1500 and all(v[0] < p[0] < v[2] and v[1] < p[1] < v[3] for p in r)]
            else:
                ring = band(*v) if shape == 'band:' else blob(v); rings = [ring]
                if shape in ('land:', 'water:'):
                    main = [tuple(p[:2]) for p in max(home_rings, key=len)]
                    rings = [r for r in cut(ring, main[:-1] if main[0] == main[-1] else main, shape == 'water:') if abs(signed(r)) > 0.0004]
            k = KIND[kind] if kind in ('valley', 'region') else 'area'   # 'area': a shape taught among the points (bays, parks, coasts)
            F[pid] = poly_feat(k, {'type': 'MultiPolygon', 'coordinates': [[list(r) + [r[0]]] for r in rings]}, 0.15, 0.02)
        elif shape.startswith('counties:'):
            names = [n.strip() for n in shape[9:].split(',')]
            miss = [n for n in names if n not in counties]
            if miss: problems.append(f'{pid}: unknown counties {miss}'); continue
            F[pid] = poly_feat('region', dissolve([counties[n] for n in names]), TOL, 0.3)

OUT = os.path.join(HERE, '..', 'data', f'geo-{SPOT}.js')
data = {'w': r1(W), 'h': r1(H), 'context': ''.join(ctx), 'lakes': ''.join(lakes_all), 'f': F, 'cities': cities}
with open(OUT, 'w', encoding='utf-8') as f:
    f.write('// Generated by tools/build_spot.py (Census and INEGI outlines via geoBoundaries, Natural Earth, U.S. EPA ecoregions, Wikipedia coordinates). Do not edit by hand.\n')
    f.write(f'(window.GEOS = window.GEOS || {{}}).{SPOT} = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(f'{OUT}: {len(F)} places, {len(cities)} cities, {os.path.getsize(OUT) // 1024} KB, frame {W:.0f}×{H:.0f}')
for p in problems: print('  PROBLEM', p)
