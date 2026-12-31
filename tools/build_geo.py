"""Builds a continent's map, already projected, as SVG path strings.
North America -> data/geo.js, South America -> data/geo-sa.js.

Usage: python3 -I tools/build_geo.py <natural-earth-geojson-dir> [na|sa]

The directory holds these Natural Earth 5.1.2 files (public domain), from
https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson :
  ne_10m_admin_0_countries, ne_10m_admin_1_states_provinces,
  ne_10m_geography_marine_polys, ne_10m_rivers_lake_centerlines, ne_10m_lakes,
  ne_10m_geography_regions_polys, ne_10m_populated_places_simple,
  ne_10m_geography_regions_elevation_points   (all .geojson)

Pure Python on purpose: this Mac has no node, shapely or mapshaper.
"""
import json, math, os, sys

SRC = sys.argv[1]
REGION = sys.argv[2] if len(sys.argv) > 2 and sys.argv[2] in ('na', 'sa', 'eu', 'af', 'as', 'an', 'oc') else 'na'
NEW = REGION in ('eu', 'af', 'as', 'an', 'oc')   # the four built from the WORLD table below
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'geo.js' if REGION == 'na' else 'geo-%s.js' % REGION)
# --hd: the zoomed-in detail file (data/hd/geo-<region>.js): land, state, lake and island outlines only,
# simplified far less and written to 0.01 units. The game swaps them in when you zoom in. Leaves geo.js alone.
HD = '--hd' in sys.argv
HD_TOL = 0.1   # tolerances are multiplied by this
if HD: OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'hd', 'geo-%s.js' % REGION)

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from world_tables import WORLD  # seas, lakes, rivers, land regions, points and peaks for eu, af, as, an

def load(name):
    with open(os.path.join(SRC, name + '.geojson'), encoding='utf-8') as f:
        return json.load(f)['features']

# ---------- projection: Lambert azimuthal equal-area centred on the continent ----------
LON0, LAT0 = [math.radians(v) for v in {'na': (-100, 46), 'sa': (-60, -22), 'eu': (15, 53), 'af': (18, 1), 'as': (88, 27), 'an': (0, -90), 'oc': (-178, -14)}[REGION]]
R = 1000 / 2.0  # scale chosen so the frame is about 1000 units wide

def proj(lon, lat):
    if REGION == 'na' and lon > 60: lon -= 360   # the Aleutians and Chukotka sit across 180°
    if REGION == 'oc':
        # Oceania spans almost half the globe, so a familiar flat (equirectangular) map reads better:
        # north straight up, Australia upright. Longitudes are measured from the map's middle, near Fiji.
        d = (lon - math.degrees(LON0) + 180) % 360 - 180
        return (math.radians(d) * math.cos(math.radians(20)) * R, -math.radians(lat) * R)
    l, p = math.radians(lon), math.radians(lat)
    k = 1 + math.sin(LAT0) * math.sin(p) + math.cos(LAT0) * math.cos(p) * math.cos(l - LON0)
    k = math.sqrt(2 / max(k, 1e-9))
    x = k * math.cos(p) * math.sin(l - LON0)
    y = k * (math.cos(LAT0) * math.sin(p) - math.sin(LAT0) * math.cos(p) * math.cos(l - LON0))
    return (x * R, -y * R)

# Frame: Attu Island in the west, Greenland's east coast, Panama in the south, Ellesmere in the north.
# South America: the Galápagos, the Caribbean coast, Brazil's eastern tip, Cape Horn, the Falklands.
pts = [proj(*p) for p in ({'na': [(172.5, 52.5), (-160, 18.5), (-77, 6.5), (-11.5, 70), (-20, 83.6), (-70, 83.2), (-60, 9.5)],
                          'sa': [(-92, -1.5), (-80, 12.8), (-60, 12.5), (-34.5, -7), (-67.5, -56), (-57, -52.5), (-80, -34), (-74, -55), (-64, -59.5)],
                          # Europe: Iceland, Portugal, Crete and Malta, the Caspian, the Urals, North Cape.
                          'eu': [(-24.5, 66), (-31.3, 39.5), (-18.2, 27.6), (-9.8, 37), (-9.5, 43), (14.5, 35.7), (25, 34.8), (34, 36), (50, 41), (60, 55), (60, 68), (28, 71.3), (15, 69.5)],
                          # Africa: Cape Verde, the Strait of Gibraltar, Tunisia, Sinai, the Horn, Seychelles, Mauritius, the Cape.
                          'af': [(-25.4, 17), (-17.5, 14.7), (-6, 36), (10, 37.4), (34.5, 31.5), (51.4, 11.9), (55.8, -4.6), (57.9, -20.3), (45, -25.6), (20, -34.9), (11.5, -17.5)],
                          # Asia: Turkey, Yemen, the Maldives, Java, Timor, Papua, Japan, Kazakhstan, Mongolia.
                          'as': [(26, 40.5), (26.5, 36), (43, 12.5), (54, 12.3), (73.2, -0.7), (105, -7), (127, -9.6), (141, -9.2), (146, 43.5), (145.5, 45.5), (69, 55.5), (100, 52.5), (130, 48)],
                          # Antarctica: the whole continent with South Georgia and the tip of South America at the edge.
                          'an': [(-36.5, -54), (-68, -55), (-90, -62), (180, -60), (90, -60), (0, -60), (135, -60), (-135, -62), (45, -60)],
                          # Oceania: Western Australia, Tasmania, New Zealand's south, the Chathams, Easter Island, Hawaii, the Marianas, Palau.
                          'oc': [(113, -22), (115, -34.5), (146, -43.6), (166.5, -47), (-176.5, -44), (-109.4, -27.1), (-155, 19), (-160.5, 22.2), (145.8, 15.2), (134.3, 7.5), (130.8, -12.4)]}[REGION])]
PAD = 25
X0 = min(p[0] for p in pts) - PAD; X1 = max(p[0] for p in pts) + PAD
Y0 = min(p[1] for p in pts) - PAD; Y1 = max(p[1] for p in pts) + PAD
W, H = X1 - X0, Y1 - Y0

def P(lon, lat):
    x, y = proj(lon, lat)
    return (x - X0, y - Y0)

# ---------- geometry helpers ----------
def rings_of(g):
    if g is None: return []
    if g['type'] == 'Polygon': return [g['coordinates']]
    if g['type'] == 'MultiPolygon': return g['coordinates']
    return []

def lines_of(g):
    if g is None: return []
    if g['type'] == 'LineString': return [g['coordinates']]
    if g['type'] == 'MultiLineString': return g['coordinates']
    return []

def unwrap(r):
    out = [list(r[0])]
    for x, y in r[1:]:
        while x - out[-1][0] > 180: x -= 360
        while x - out[-1][0] < -180: x += 360
        out.append([x, y])
    return out

def clip_edge(pts, inside, inter):
    out = []
    for i in range(len(pts)):
        a, b = pts[i - 1], pts[i]
        ia, ib = inside(a), inside(b)
        if ia != ib: out.append(inter(a, b))
        if ib: out.append(b)
    return out

M = 60 if not NEW else round(0.6 * max(W, H))  # keep a margin beyond the frame so panning near the edge still shows land
def clip_rect(pts):
    def ix(x0):
        return lambda a, b: (x0, a[1] + (x0 - a[0]) * (b[1] - a[1]) / (b[0] - a[0]))
    def iy(y0):
        return lambda a, b: (a[0] + (y0 - a[1]) * (b[0] - a[0]) / (b[1] - a[1]), y0)
    for inside, inter in [(lambda p: p[0] >= -M, ix(-M)), (lambda p: p[0] <= W + M, ix(W + M)),
                          (lambda p: p[1] >= -M, iy(-M)), (lambda p: p[1] <= H + M, iy(H + M))]:
        if not pts: return pts
        pts = clip_edge(pts, inside, inter)
    return pts

def densify(r, step=1.0):
    """Long straight edges in lon/lat (ocean polygons) become curves after projection."""
    out = []
    for i in range(len(r) - 1):
        a, b = r[i], r[i + 1]
        n = max(1, int(max(abs(b[0] - a[0]), abs(b[1] - a[1])) / step))
        for k in range(n):
            out.append((a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n))
    out.append(tuple(r[-1]))
    return out

def dp(pts, tol):
    if HD: tol *= HD_TOL
    if len(pts) < 3: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    t2 = tol * tol
    while stack:
        i, j = stack.pop()
        ax, ay = pts[i]; bx, by = pts[j]
        dx, dy = bx - ax, by - ay
        L = dx * dx + dy * dy
        best, bi = -1, -1
        for k in range(i + 1, j):
            px, py = pts[k]
            if L == 0: d = (px - ax) ** 2 + (py - ay) ** 2
            else:
                t = max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / L))
                d = (ax + t * dx - px) ** 2 + (ay + t * dy - py) ** 2
            if d > best: best, bi = d, k
        if best > t2:
            keep[bi] = True
            stack += [(i, bi), (bi, j)]
    return [p for p, k in zip(pts, keep) if k]

def area(r):
    return abs(sum(r[i - 1][0] * r[i][1] - r[i][0] * r[i - 1][1] for i in range(len(r)))) / 2

def poly_rings(g, tol, min_area, dens=False):
    """Projected, clipped, simplified rings, grouped per polygon (outer ring first)."""
    out = []
    for poly in rings_of(g):
        rs = []
        for ri, r in enumerate(poly):
            # Antarctica's outline runs down the 180° line to the pole and back: drop that seam.
            r = [q for q in r if q[1] > -89.9 and not (abs(abs(q[0]) - 180) < 1e-6 and q[1] < -60)]  # (on every map: Oceania's sees it too)
            r = unwrap(r)
            if len(r) < 3: continue
            # Land on the far side of the globe wraps around the map's edge in this projection: leave it out.
            if REGION == 'oc':
                # Flat map: only land that crosses the seam on the far side (2°E) would wrap; keep everything else whole.
                if any(abs((x - math.degrees(LON0) + 180) % 360 - 180) > 170 for x, y in r): continue
            elif any(math.sin(LAT0) * math.sin(math.radians(y)) + math.cos(LAT0) * math.cos(math.radians(y)) * math.cos(math.radians(x) - LON0) < -0.08 for x, y in r): continue
            if dens: r = densify(r)
            pr = clip_rect([P(x, y) for x, y in r])
            if len(pr) < 3: continue
            pr = dp(pr + [pr[0]], tol)[:-1]
            if len(pr) < 3: continue
            a = area(pr)
            if a < min_area and not (ri == 0 and a > min_area / 40 and keep_tiny): continue
            rs.append(pr)
        if rs: out.append(rs)
    return out

keep_tiny = False

def slug(n):
    import unicodedata
    n = unicodedata.normalize('NFD', n.lower())
    n = ''.join(ch for ch in n if unicodedata.category(ch) != 'Mn')
    return n.replace(' ', '-').replace('.', '').replace('(', '').replace(')', '').replace("'", '')

def fmt(v): return (('%.2f' if HD else '%.1f') % v).rstrip('0').rstrip('.')

def path_poly(polys):
    s = []
    for poly in polys:
        for r in poly:
            s.append('M' + 'L'.join(fmt(x) + ',' + fmt(y) for x, y in r) + 'Z')
    return ''.join(s)

def path_lines(ls):
    return ''.join('M' + 'L'.join(fmt(x) + ',' + fmt(y) for x, y in l) for l in ls)

def bbox(points):
    xs = [p[0] for p in points]; ys = [p[1] for p in points]
    return [round(min(xs), 1), round(min(ys), 1), round(max(xs), 1), round(max(ys), 1)]

def inside(pt, ring):
    x, y = pt; c = False
    for i in range(len(ring)):
        (x1, y1), (x2, y2) = ring[i - 1], ring[i]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
    return c

def seg_dist(p, a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    L = dx * dx + dy * dy
    t = 0 if L == 0 else max(0, min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L))
    return math.hypot(a[0] + t * dx - p[0], a[1] + t * dy - p[1])

def label_point(polys):
    """A point well inside the largest polygon (coarse pole of inaccessibility)."""
    poly = max(polys, key=lambda p: area(p[0]))
    outer = poly[0]
    x0, y0, x1, y1 = bbox(outer)
    best, bp = -1, ((x0 + x1) / 2, (y0 + y1) / 2)
    n = 24
    for i in range(n + 1):
        for j in range(n + 1):
            p = (x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * j / n)
            if not inside(p, outer) or any(inside(p, h) for h in poly[1:]): continue
            d = min(seg_dist(p, outer[k - 1], outer[k]) for k in range(len(outer)))
            if d > best: best, bp = d, p
    return [round(bp[0], 1), round(bp[1], 1)]

F = {}  # id -> feature
# Lon/lat box a river, region or peak must start in to belong to this continent.
BOUNDS = {'na': lambda lon, lat: (-180 < lon < -50 or lon > 170) and 5 < lat < 84,
          'sa': lambda lon, lat: -95 < lon < -28 and -60 < lat < 13.5,
          'eu': lambda lon, lat: -32 < lon < 62 and 34.5 < lat < 82 and not (lon > 26 and lat < 41.5) and not (lon > 47 and lat < 45),
          'af': lambda lon, lat: -26 < lon < 60 and -36 < lat < 37.6 and not (lon > 32.5 and lat > 29.5) and not (lon > 42.5 and lat > 12.2) and not (lon > 37 and lat > 16),
          'as': lambda lon, lat: 26 < lon < 150 and -11 < lat < 56 and not (lon < 44 and lat < 29.5 and lon < 32.5) and not (lon < 42.5 and lat < 16) and not (lon < 41.5 and lat > 41.2) and not (lon < 50 and lat > 45),
          'an': lambda lon, lat: lat < -53,
          'oc': lambda lon, lat: (lon > 110 or lon < -100) and -50 < lat < 23.5 and not (0 < lon < 130 and lat > -10.5) and not (0 < lon < 141 and -9 < lat < 2) and not (-120 < lon < 0 and lat > 10)}[REGION]

def add_poly(fid, kind, g, tol=0.18, min_area=0.02, dens=False, tiny=False):
    global keep_tiny
    keep_tiny = tiny
    polys = poly_rings(g, tol, min_area, dens)
    if not polys and tiny and NEW:
        # Too small to draw (Vatican City): a little diamond at its middle keeps it tappable.
        pts = [P(x, y) for poly in rings_of(g) for x, y in poly[0]]
        cx, cy = sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts)
        r = 0.35
        polys = [[[(cx, cy - r), (cx + r, cy), (cx, cy + r), (cx - r, cy)]]]
    if not polys:
        print('  (empty)', fid); return
    allpts = [p for poly in polys for p in poly[0]]
    F[fid] = {'k': kind, 'd': path_poly(polys), 'c': label_point(polys), 'b': bbox(allpts),
              'a': round(sum(area(poly[0]) for poly in polys), 1)}
    return polys

# New regions: pieces sharing a name (both Atlantics, the two Aral Seas) become one feature.
# A table value is a nice name, or (nice name, id) when the id must differ from another continent's.
GATHER = {}
def gather(prefix, v, n, kind, g, **kw):
    nice, fid = v if isinstance(v, tuple) else (v or n, None)
    fid = fid or prefix + slug(nice)
    GATHER.setdefault(fid, [kind, [], kw])[1].append(g)
    SEEN_NAMES.add(n)
SEEN_NAMES = set()
def flush():
    for fid, (kind, gs, kw) in GATHER.items():
        add_poly(fid, kind, {'type': 'MultiPolygon', 'coordinates': [poly for g in gs for poly in rings_of(g)]}, **kw)
    GATHER.clear()

# ---------- countries and territories ----------
countries = load('ne_10m_admin_0_countries')
NA = {}
for f in countries:
    p = f['properties']
    NA[p['ADM0_A3']] = f
SKIP_AS_ITEM = {'USG', 'UMI', 'BJN', 'SER', 'BRI', 'SPI', 'ATC', 'CSI'}
CONT = {'na': 'North America', 'sa': 'South America', 'eu': 'Europe', 'af': 'Africa', 'as': 'Asia', 'an': 'Antarctica', 'oc': 'Oceania'}[REGION]
na_codes = [p['properties']['ADM0_A3'] for p in countries if p['properties']['CONTINENT'] == CONT]
# Island nations Natural Earth files under "Seven seas", and the bits it splits off that most maps (and the US) draw as one country.
na_codes += {'af': ['SYC', 'MUS'], 'as': ['MDV'], 'an': ['SGS']}.get(REGION, [])
SKIP_AS_ITEM |= {'ALD', 'GGY', 'JEY', 'IMN', 'BRT', 'SOL', 'CYN', 'CNM', 'ESB', 'WSB', 'KAB', 'KAS', 'SCR', 'PGA', 'IOA', 'HKG', 'MAC'}
MERGE = {'SOM': ['SOL'], 'CYP': ['CYN', 'CNM', 'ESB', 'WSB'], 'KAZ': ['KAB'], 'FIN': ['ALD'], 'IND': ['KAS'], 'CHN': ['HKG', 'MAC']}
def merged(a3):
    g = NA[a3]['geometry']
    parts = [g] + [NA[b]['geometry'] for b in MERGE.get(a3, []) if b in NA] if NEW else [g]
    return {'type': 'MultiPolygon', 'coordinates': [poly for gg in parts for poly in rings_of(gg)]}

# Context land: every other country that reaches into the frame, drawn grey and not tappable.
ctx = []
for f in countries:
    a3 = f['properties']['ADM0_A3']
    if a3 in na_codes and a3 not in SKIP_AS_ITEM: continue
    if a3 in ('USA', 'CAN', 'MEX') and REGION == 'na': continue
    if NEW and any(a3 in MERGE.get(m, []) for m in na_codes): continue
    polys = poly_rings(f['geometry'], 0.4 if NEW else 0.25, 0.005 if REGION == 'oc' else 0.15 if NEW else 0.05)  # Oceania keeps its tiny islands (Easter Island, Hawaii's small ones)
    if polys: ctx.extend(polys)
context_d = path_poly(ctx)

if REGION == 'eu':
    # Natural Earth draws Crimea as Russian; the United States (and this game) count it as Ukraine.
    in_crimea = lambda poly: 32.3 < sum(q[0] for q in poly[0]) / len(poly[0]) < 36.3 and 44 < sum(q[1] for q in poly[0]) / len(poly[0]) < 46.3
    rus = NA['RUS']['geometry']
    crimea = [poly for poly in rings_of(rus) if in_crimea(poly)]
    NA['RUS']['geometry'] = {'type': 'MultiPolygon', 'coordinates': [poly for poly in rings_of(rus) if not in_crimea(poly)]}
    NA['UKR']['geometry'] = {'type': 'MultiPolygon', 'coordinates': rings_of(NA['UKR']['geometry']) + crimea}
    print('  Crimea pieces moved to Ukraine:', len(crimea))
if REGION == 'as':
    # Natural Earth draws the Golan Heights as Israeli. The UN counts it as Syrian land occupied by Israel,
    # so it is drawn as Syria. Everything Israel holds east of 35.63°E is the Golan.
    def half(ring, keep_east, x0=35.63):
        out = []
        inside = lambda q: (q[0] >= x0) == keep_east
        for i in range(len(ring)):
            a, b = ring[i - 1], ring[i]
            if inside(b):
                if not inside(a): out.append([x0, a[1] + (b[1] - a[1]) * (x0 - a[0]) / (b[0] - a[0])])
                out.append(list(b[:2]))
            elif inside(a):
                out.append([x0, a[1] + (b[1] - a[1]) * (x0 - a[0]) / (b[0] - a[0])])
        if out and out[0] != out[-1]: out.append(out[0])
        return out if len(out) > 3 else None
    west, golan = [], []
    for poly in rings_of(NA['ISR']['geometry']):
        w, e = half(poly[0], False), half(poly[0], True)
        if w: west.append([w])
        if e: golan.append([e])
    NA['ISR']['geometry'] = {'type': 'MultiPolygon', 'coordinates': west}
    NA['SYR']['geometry'] = {'type': 'MultiPolygon', 'coordinates': rings_of(NA['SYR']['geometry']) + golan}
    print('  Golan pieces moved to Syria:', len(golan))

for a3 in na_codes:
    if a3 in SKIP_AS_ITEM: continue
    add_poly('c-' + a3, 'country', merged(a3), tol=0.15 if REGION != 'eu' else 0.12, min_area=0.01, tiny=True)

# French and Dutch Caribbean islands live inside France's and the Netherlands' shapes.
def carve(a3, fid, box):
    x0, y0, x1, y1 = box
    polys = [poly for poly in rings_of(NA[a3]['geometry'])
             if all(x0 <= x <= x1 and y0 <= y <= y1 for x, y in poly[0])]
    add_poly(fid, 'country', {'type': 'MultiPolygon', 'coordinates': polys}, tol=0.1, min_area=0.005, tiny=True)
if REGION == 'na':
    carve('FRA', 'c-GLP', (-62, 15.8, -60.9, 16.6))
    carve('FRA', 'c-MTQ', (-61.3, 14.3, -60.7, 15.0))
    carve('NLD', 'c-BES', (-69, 11.9, -62.8, 17.8))
elif REGION == 'sa':
    carve('FRA', 'c-GUF', (-55, 1.5, -51, 6.5))

# ---------- states, provinces and territories ----------
adm1 = load('ne_10m_admin_1_states_provinces')
for f in adm1:
    p = f['properties']
    if p['adm0_a3'] not in {'na': ('USA', 'CAN', 'MEX', 'CUB', 'GTM', 'BLZ', 'HND', 'SLV', 'NIC', 'CRI', 'PAN'), 'sa': ('BRA', 'ARG', 'CHL', 'COL', 'PER', 'VEN', 'BOL', 'ECU', 'URY', 'PRY', 'GUY', 'SUR')}.get(REGION, ()): continue
    iso = p['iso_3166_2']
    if not p['name'] or iso.endswith('~'): continue
    # Bogotá and Lima city share codes with the regions around them; give them their own.
    iso = {('CO-CUN', 'Bogota'): 'CO-DC', ('PE-LIM', 'Lima Province'): 'PE-LMA'}.get((iso, p['name']), iso)
    add_poly('s-' + iso, 'state', f['geometry'], tol=0.15, min_area=0.01, tiny=True)

# Europe's big countries. Germany, Poland and Ukraine come as states; France, Spain, Italy and the UK come as
# small pieces (departments, provinces, counties) that are merged into their regions here.
def dissolve(geoms):
    """Joins touching polygons: edges shared by two pieces cancel, the rest chain into outlines."""
    key = lambda q: (round(q[0], 5), round(q[1], 5))
    count, edges = {}, []
    for g in geoms:
        for poly in rings_of(g):
            for r in poly:
                pts = [key(q) for q in r]
                for i in range(len(pts) - 1):
                    a, b = pts[i], pts[i + 1]
                    if a == b: continue
                    edges.append((a, b)); u = (a, b) if a < b else (b, a); count[u] = count.get(u, 0) + 1
    out = {}
    for a, b in edges:
        if count[(a, b) if a < b else (b, a)] == 1: out.setdefault(a, []).append(b)
    rings = []
    while out:
        start = next(iter(out)); ring = [start]; cur = start
        while True:
            nxt = out[cur].pop()
            if not out[cur]: del out[cur]
            ring.append(nxt); cur = nxt
            if cur == start or cur not in out: break
        if len(ring) > 3: rings.append([[list(q) for q in ring]])
    return {'type': 'MultiPolygon', 'coordinates': rings}

if REGION == 'oc':
    # Easter Island belongs to Chile, which is off this map: draw its own outline as a tappable island.
    easter = [poly for poly in rings_of(NA['CHL']['geometry']) if poly[0][0][0] < -108]
    add_poly('g-easter-island', 'island', {'type': 'MultiPolygon', 'coordinates': easter}, tol=0.02, min_area=0.001, tiny=True)
    # Australia's six states and two big territories. Lord Howe Island is part of New South Wales.
    aus = {}
    for f in adm1:
        p = f['properties']
        if p['adm0_a3'] == 'AUS' and not p['iso_3166_2'].startswith('AU-X'):
            aus.setdefault(p['iso_3166_2'], []).extend(rings_of(f['geometry']))
    for iso, polys in aus.items():
        add_poly('s-' + iso, 'state', {'type': 'MultiPolygon', 'coordinates': polys}, tol=0.15, min_area=0.01, tiny=True)

if REGION in ('as', 'af'):
    # The big countries' states and provinces (Hard topics). China's mainland, plus Hong Kong and Macau;
    # India's states and union territories; Japan's prefectures; Nigeria, South Africa and Egypt.
    # Left out on purpose: Russia (taught with Europe), and countries whose Natural Earth units are out of date
    # (Indonesia's Papua and Kalimantan splits, DR Congo's 26 provinces, Ethiopia's new regions, Algeria's 58, Kenya's counties).
    BIG1 = {'as': ('CHN', 'HKG', 'MAC', 'IND', 'JPN'), 'af': ('NGA', 'ZAF', 'EGY')}[REGION]
    big1 = {}
    for f in adm1:
        p = f['properties']
        if p['adm0_a3'] not in BIG1 or not p['name'] or (p['iso_3166_2'].endswith('~') and p['adm0_a3'] != 'HKG'): continue
        iso = {'HKG': 'CN-HK', 'MAC': 'CN-MO'}.get(p['adm0_a3'], p['iso_3166_2'])
        big1.setdefault(iso, []).append(f['geometry'])
    # Far-off islands would stretch a state's box across the ocean: Tokyo's Ogasawara Islands, Western Cape's Prince Edward Islands.
    FAR = {'JP-13': lambda x, y: x < 140.5 and y > 33, 'ZA-WC': lambda x, y: y > -40}
    for iso in [i for i in FAR if i in big1]:
        big1[iso] = [{'type': 'MultiPolygon', 'coordinates': [poly for g in big1[iso] for poly in rings_of(g) if FAR[iso](*poly[0][0])]}]
    for iso, gs in big1.items():   # Hong Kong comes as 18 districts: join them
        add_poly('s-' + iso, 'state', gs[0] if len(gs) == 1 else dissolve(gs), tol=0.12, min_area=0.005, tiny=True)

if REGION == 'eu':
    GROUP ={'FRA': 'region_cod', 'ESP': 'region_cod', 'ITA': 'region_cod', 'GBR': 'geonunit'}
    SKIP_REG = {'FR-GUF', 'FR-MTQ', 'FR-GLP', 'FR-GUA', 'FR-REU', 'FR-LRE', 'FR-MAY', 'FR-MYT', 'ES.CE', 'ES.ML'}
    GB = {'England': 'GB-ENG', 'Scotland': 'GB-SCT', 'Wales': 'GB-WLS', 'Northern Ireland': 'GB-NIR'}
    groups = {}
    for f in adm1:
        p = f['properties']; a3 = p['adm0_a3']
        if p['iso_3166_2'] in ('UA-43', 'UA-40'): a3 = 'UKR'   # Crimea and Sevastopol: see the country note above
        if a3 in ('DEU', 'POL', 'UKR'):
            add_poly('s-' + p['iso_3166_2'], 'state', f['geometry'], tol=0.12, min_area=0.01, tiny=True)
        elif a3 in GROUP:
            k = (p.get(GROUP[a3]) or '').strip()
            if not k or k in SKIP_REG or p['name'] in ('Ceuta', 'Melilla'): continue
            k = GB.get(k, k).replace('.', '-')
            groups.setdefault(k, []).append(f['geometry'])
    for k, gs in sorted(groups.items()):
        d = dissolve(gs)
        add_poly('s-' + k, 'state', d, tol=0.12, min_area=0.01, tiny=True)
    # The Atlantic islands, as islands with their own names: Portugal's Azores and Madeira, Spain's Canaries.
    ISL = {'PT-20': 'g-azores', 'PT-30': 'g-madeira', 'ES-CN': 'g-canary-islands-eu'}
    for f in adm1:
        p = f['properties']
        fid = ISL.get(p['iso_3166_2']) or (ISL['ES-CN'] if p.get('region_cod') == 'ES.CN' else None)
        if fid: gather('', fid, fid, 'island', f['geometry'], tol=0.03, min_area=0.002, tiny=True)

# ---------- water ----------
MARINE = {
    'North Pacific Ocean': 'Pacific Ocean', 'North Atlantic Ocean': 'Atlantic Ocean', 'Arctic Ocean': 'Arctic Ocean',
    'Gulf of Mexico': None, 'Caribbean Sea': None, 'Gulf of Alaska': None, 'Hudson Bay': None, 'James Bay': None,
    'Baffin Bay': None, 'Labrador Sea': None, 'Beaufort Sea': None, 'Bering Sea': None, 'Chukchi Sea': None,
    'Sargasso Sea': None, 'Golfo de California': 'Gulf of California', 'Bahía de Campeche': 'Bay of Campeche',
    'Gulf of Saint Lawrence': 'Gulf of St. Lawrence', 'Bay of Fundy': None, 'Chesapeake Bay': None,
    'Gulf of Honduras': None, 'Golfo de Panamá': 'Gulf of Panama', 'Golfo de Tehuantepec': 'Gulf of Tehuantepec',
    'Gulf of Maine': None, 'Straits of Florida': None, 'Davis Strait': None,
    'Hudson Strait': None, 'Salish Sea': None, 'Long Island Sound': None, 'Prince William Sound': None,
    'Cook Inlet': None, 'Bristol Bay': None, 'San Francisco Bay': None, 'Delaware Bay': None, 'Pamlico Sound': None,
    'Ungava Bay': None, 'Foxe Basin': None, 'The North Western Passages': 'Northwest Passage',
    'Massachusetts Bay': None, 'Monterey Bay': None, 'Norton Sound': None, 'Strait of Belle Isle': None,
    'Lake Pontchartrain': None,
}
if REGION == 'sa':
    MARINE = {'South Atlantic Ocean': None, 'South Pacific Ocean': None, 'Scotia Sea': None,
              'Río de la Plata': None, 'Estrecho de Magellanes': 'Strait of Magellan', 'Golfo de Guayaquil': 'Gulf of Guayaquil',
              'Golfo San Jorge': 'Gulf of San Jorge', 'Golfo San Matías': 'Gulf of San Matías', 'Lago de Maracaibo': 'Lake Maracaibo',
              'Golfo de Penas': 'Gulf of Penas', 'Lagoa dos Patos': 'Lagoa dos Patos', }
if NEW: MARINE = WORLD[REGION]['marine']
for f in load('ne_10m_geography_marine_polys'):
    n = f['properties']['name']
    if n in MARINE and f['geometry'] and NEW:
        gather('w-', MARINE[n], n, 'sea', f['geometry'], tol=0.3, min_area=0.05, dens=True); continue
    if n in MARINE and f['geometry']:
        nice = MARINE[n] or n
        fid = 'w-' + slug(nice)
        if fid in F: continue
        add_poly(fid, 'sea', f['geometry'], tol=0.3, min_area=0.05, dens=True)

flush()
LAKES = ['Lake Superior', 'Lake Michigan', 'Lake Huron', 'Lake Erie', 'Lake Ontario', 'Great Bear Lake',
         'Great Slave Lake', 'Lake Winnipeg', 'Great Salt Lake', 'Lago de Nicaragua', 'Lake Okeechobee',
         'Lake Athabasca', 'Lake of the Woods', 'Lake Champlain', 'Lake Tahoe', 'Lake Manitoba', 'Reindeer Lake',
         'Lago de Chapala', 'Lake Mead', 'Lake Powell', 'Lago Gatun', 'Salton Sea', 'Yellowstone Lake',
         'Lake Saint Clair', 'Georgian Bay', 'Lake Nipigon', 'Lago de Managua', 'Flathead Lake']
LAKE_NICE = {'Lago de Nicaragua': 'Lake Nicaragua', 'Lago de Chapala': 'Lake Chapala', 'Lago Gatun': 'Gatun Lake',
             'Lago de Managua': 'Lake Managua', 'Lake Saint Clair': 'Lake St. Clair'}
if REGION == 'sa':
    LAKES = ['Lago Titicaca', 'Lago Poopó', 'Lago Argentino', 'Lago Nahuel Huapí', 'Lago Buenos Aires', 'Lago Llanquihue',
             'Lago Viedma', 'Represa Itaipu', 'Embalse de Guri', 'Lagoa Mirim', 'Mar Chiquita']
    LAKE_NICE = {'Lago Titicaca': 'Lake Titicaca', 'Lago Poopó': 'Lake Poopó', 'Lago Argentino': 'Lake Argentino',
                 'Lago Nahuel Huapí': 'Nahuel Huapi Lake', 'Lago Buenos Aires': 'General Carrera Lake', 'Lago Llanquihue': 'Lake Llanquihue',
                 'Lago Viedma': 'Lake Viedma', 'Represa Itaipu': 'Itaipu Reservoir', 'Embalse de Guri': 'Guri Reservoir',
                 'Lagoa Mirim': 'Mirim Lagoon', 'Mar Chiquita': 'Mar Chiquita'}
if NEW: LAKE_NICE = WORLD[REGION]['lakes']; LAKES = list(LAKE_NICE)
lakes_all = []
for f in load('ne_10m_lakes'):
    p = f['properties']; n = p['name']
    polys = None
    if n in LAKES and NEW:
        gather('l-', LAKE_NICE[n], n, 'lake', f['geometry'], tol=0.12, min_area=0.01, tiny=True)
    elif n in LAKES:
        nice = LAKE_NICE.get(n, n)
        fid = 'l-' + slug(nice)
        if fid not in F:
            polys = add_poly(fid, 'lake', f['geometry'], tol=0.12, min_area=0.01, tiny=True)
    if p['scalerank'] <= (4 if NEW else 5):
        pr = poly_rings(f['geometry'], 0.15, 0.05)
        lakes_all.extend(pr)
lakes_d = path_poly(lakes_all)
flush()

RIVERS = {'Mississippi': None, 'Missouri': None, 'Ohio': None, 'Rio Grande': None, 'Colorado': None,
          'Columbia': None, 'Yukon': None, 'Mackenzie': None, 'St. Lawrence': None, 'Arkansas': None,
          'Tennessee': None, 'Snake': None, 'Hudson': None, 'Potomac': None, 'Red': None, 'Nelson': None,
          'Fraser': None, 'Peace': None, 'Saskatchewan': None, 'Ottawa': None, 'Niagara': None,
          'Sacramento': None, 'San Joaquin': None, 'Platte': None, 'Wabash': None, 'Savannah': None,
          'Chattahoochee': None, 'Connecticut': None, 'Susquehanna': None, 'Usumacinta': None, 'San Juan': None,
          'Coco': None, 'Lempa': None, 'Pecos': None, 'Yellowstone': None, 'Saint John': None, 'Brazos': None,
          'Gila': None, 'Willamette': None, 'Panama Canal': None, 'Churchill': None, 'Athabasca': None}
RIVER_NICE = {'St. Lawrence': 'St. Lawrence River', 'Panama Canal': 'Panama Canal', 'Red': 'Red River',
              'Coco': 'Coco River', 'San Juan': 'San Juan River', 'Saint John': 'Saint John River', 'Rio Grande': 'Rio Grande'}
if REGION == 'sa':
    RIVER_NICE = {'Amazonas': 'Amazon River', 'Paraná': 'Paraná River', 'Orinoco': 'Orinoco River', 'Madeira': 'Madeira River',
                  'Negro': 'Rio Negro', 'Negro AR': 'Negro River (Argentina)', 'São  Francisco': 'São Francisco River', 'Uruguay': 'Uruguay River', 'Magdalena': 'Magdalena River',
                  'Tocantins': 'Tocantins River', 'Araguaia': 'Araguaia River', 'Xingu': 'Xingu River', 'Tapajós': 'Tapajós River',
                  'Pilcomayo': 'Pilcomayo River', 'Ucayali': 'Ucayali River', 'Marañón': 'Marañón River', 'Essequibo': 'Essequibo River',
                  'Colorado': 'Colorado River (Argentina)', 'Japurá': 'Japurá River', 'Purús': 'Purus River', 'Juruá': 'Juruá River',
                  'Napo': 'Napo River', 'Putumayo': 'Putumayo River', 'Meta': 'Meta River', 'Apure': 'Apure River',
                  'Mamoré': 'Mamoré River', 'Beni': 'Beni River', 'Bío-Bío': 'Biobío River',
                  'Chubut': 'Chubut River', 'Maroni': 'Maroni River', 'Courantyne': 'Courantyne River',
                  'Caroní': 'Caroní River', 'Parnaíba': 'Parnaíba River'}
    RIVERS = {k: None for k in RIVER_NICE}
if NEW: RIVER_NICE = WORLD[REGION]['rivers']; RIVERS = {k: None for k in RIVER_NICE}
river_parts = {}
for f in load('ne_10m_rivers_lake_centerlines'):
    p = f['properties']; n = p.get('name')
    if n not in RIVERS: continue
    SEEN_NAMES.add(n)
    for l in lines_of(f['geometry']):
        if not l: continue
        if not BOUNDS(l[0][0], l[0][1]): continue
        if REGION == 'sa' and n == 'Negro':
            # Three rivers share the name: Brazil's (kept), Argentina's (renamed), Uruguay's (dropped).
            lat = l[0][1]
            if -35 < lat < -10: continue
            if lat <= -35:
                river_parts.setdefault('Negro AR', []).append(dp([P(x, y) for x, y in l], 0.15)); continue
        # Same name, different rivers: keep only the one the game teaches.
        if REGION == 'sa' and n == 'Paraná' and p.get('rivernum') == 36: continue   # Natural Earth files the whole Paraguay River under "Paraná"
        if REGION == 'na' and n == 'San Juan' and (l[0][1] > 15 or l[0][0] < -85 or p.get('featurecla') == 'Lake Centerline'): continue  # Nicaragua's, lake to sea; not Utah's, Nuevo León's or the Tipitapa
        if REGION == 'na' and n == 'Churchill' and l[0][0] > -80: continue     # Manitoba's, not Labrador's
        if REGION == 'na' and n == 'Fraser' and l[0][0] > -100: continue       # British Columbia's, not Labrador's
        if REGION == 'na' and n == 'Columbia' and l[0][0] > -114 and l[0][1] < 44:
            # Natural Earth files the Snake's course (Wyoming to Pasco) under "Columbia"; only its reservoir bits say Snake.
            n = 'Snake'
        pl = dp([P(x, y) for x, y in l], 0.15)
        river_parts.setdefault(RIVER_NICE.get(n, n + ' River') if NEW else n, []).append(pl)
for n, ls in river_parts.items():
    nice = n if NEW else RIVER_NICE.get(n, n + ' River')
    if REGION == 'na' and n == 'Red':
        # Natural Earth has the Red River of the South only in the south; drop the northern one.
        ls = [l for l in ls if l[0][1] > P(-97, 40)[1]]
    pts = [p for l in ls for p in l]
    mid = max(ls, key=len); c = mid[len(mid) // 2]
    F['r-' + slug(nice)] = {'k': 'river', 'd': path_lines(ls), 'c': [round(c[0], 1), round(c[1], 1)], 'b': bbox(pts), 'a': 0}

# ---------- land regions: ranges, deserts, plains, peninsulas, islands ----------
REGIONS = {
    'ROCKY MOUNTAINS': 'Rocky Mountains', 'APPALACHIAN MTS.': 'Appalachian Mountains', 'SIERRA NEVADA': 'Sierra Nevada',
    'CASCADE RANGE': 'Cascade Range', 'ALASKA RANGE': 'Alaska Range', 'BROOKS RANGE': 'Brooks Range',
    'COAST MOUNTAINS': 'Coast Mountains', 'SIERRA MADRE OCCIDENTAL': 'Sierra Madre Occidental',
    'SIERRA MADRE ORIENTAL': 'Sierra Madre Oriental', 'Sierra Madre del Sur': 'Sierra Madre del Sur',
    'MACKENZIE MTS.': 'Mackenzie Mountains', 'Ozark Plateau': 'Ozark Plateau', 'Black Hills': 'Black Hills',
    'Adirondack Mts.': 'Adirondack Mountains', 'Blue Ridge': 'Blue Ridge Mountains',
    'SONORAN DESERT': 'Sonoran Desert', 'CHIHUAHUAN DESERT': 'Chihuahuan Desert', 'GREAT BASIN': 'Great Basin',
    'GREAT PLAINS': 'Great Plains', 'CANADIAN SHIELD': 'Canadian Shield', 'COLORADO PLATEAU': 'Colorado Plateau',
    'Grand Canyon': 'Grand Canyon', 'Central Valley': 'Central Valley', 'Mississippi Delta': 'Mississippi Delta',
    'ALTI-PLANICIE MEXICANA': 'Mexican Plateau', 'COASTAL PLAIN': 'Atlantic and Gulf Coastal Plain',
    'BAJA CALIFORNIA': 'Baja California Peninsula', 'FLORIDA': 'Florida Peninsula',
    'PEN. DE YUCATÁN': 'Yucatán Peninsula', 'ALASKA PENINSULA': 'Alaska Peninsula', 'LABRADOR': 'Labrador Peninsula',
    'Seward Peninsula': 'Seward Peninsula', 'Kenai Peninsula': 'Kenai Peninsula',
    'BAFFIN ISLAND': 'Baffin Island', 'VICTORIA ISLAND': 'Victoria Island', 'ELLESMERE  ISLAND': 'Ellesmere Island',
    'ISLAND OF NEWFOUNDLAND': 'Newfoundland', 'Vancouver Island': 'Vancouver Island', 'CUBA': None,
    'HISPANIOLA': 'Hispaniola', 'Prince Edward I.': None, 'Cape Breton Island': 'Cape Breton Island',
    'Kodiak Island': 'Kodiak Island', 'Long I.': 'Long Island', 'Devon Island': 'Devon Island',
    'ARCTIC ARCHIPELAGO': 'Arctic Archipelago', 'HAWAIIAN ISLANDS': 'Hawaiian Islands',
    'BAHAMA ISLANDS': None, 'GREATER ANTILLES': 'Greater Antilles', 'LESSER ANTILLES': 'Lesser Antilles',
    'Channel Islands': 'Channel Islands', 'Haida Gwaii': 'Haida Gwaii', 'Alexander Archipelago': 'Alexander Archipelago',
    'Is. de Panamá': 'Isthmus of Panama', 'Istmo de Tehuantepec': 'Isthmus of Tehuantepec',
    'Costa de los Mosquitos': 'Mosquito Coast', 'Big Bend': None,
}
KIND = {'Range/mtn': 'range', 'Desert': 'desert', 'Basin': 'plain', 'Plain': 'plain', 'Plateau': 'plain',
        'Tundra': 'plain', 'Gorge': 'plain', 'Valley': 'plain', 'Delta': 'plain', 'Pen/cape': 'peninsula',
        'Isthmus': 'peninsula', 'Coast': 'peninsula', 'Island': 'island', 'Island group': 'island'}
if REGION == 'sa':
    REGIONS = {'ANDES': 'Andes', 'AMAZON BASIN': 'Amazon Basin', 'DESIERTO DE ATACAMA': 'Atacama Desert', 'PATAGONIA': 'Patagonia',
               'PAMPAS': 'Pampas', 'GRAN CHACO': 'Gran Chaco', 'PANTANAL': 'Pantanal', 'LLANOS': 'Llanos', 'ALTIPLANO': 'Altiplano',
               'BRAZILIAN HIGHLANDS': 'Brazilian Highlands', 'GUIANA HIGHLANDS': 'Guiana Highlands', 'Salar de Uyuni': 'Salar de Uyuni',
               'TIERRA DEL FUEGO': 'Tierra del Fuego', 'ARCHIPIÉLAGO DE COLÓN': 'Galápagos Islands', 'FALKLAND IS.': None,
               'Isla de Chiloé': 'Chiloé Island', 'Ilha de Marajó': 'Marajó Island', 'Península Valdés': 'Valdés Peninsula',
               'Pen. de la Guajira': 'Guajira Peninsula', 'Amazon Delta': None, 'CAATINGAS': 'Caatinga',
               'Serra do Mar': 'Serra do Mar', 'Islas Juan Fernandez': 'Juan Fernández Islands', 'Cord. de Mérida': 'Mérida Range'}
    KIND['Wetlands'] = 'plain'; KIND['Geoarea'] = 'plain'
if NEW:
    REGIONS = WORLD[REGION]['regions']; KIND['Wetlands'] = 'plain'; KIND['Geoarea'] = 'plain'; KIND['Lowland'] = 'plain'
    KIND['Peninsula'] = 'peninsula'; KIND['Continent'] = 'plain'
for f in load('ne_10m_geography_regions_polys'):
    p = f['properties']; n = p['NAME']
    if n not in REGIONS or REGIONS[n] is None: continue
    if not f['geometry']: continue
    fp = f['geometry']['coordinates']
    while isinstance(fp[0], list): fp = fp[0]
    if not NEW and not BOUNDS(fp[0], fp[1]): continue
    if NEW:
        gather('g-', REGIONS[n], n, KIND.get(p['FEATURECLA'], 'plain'), f['geometry'], tol=0.25, min_area=0.05); continue
    nice = REGIONS[n]
    fid = 'g-' + slug(nice)
    if fid in F:
        continue
    add_poly(fid, KIND.get(p['FEATURECLA'], 'plain'), f['geometry'], tol=0.25, min_area=0.05)

# Hand-placed features Natural Earth lacks: a point with a radius (in map units).
POINTS = {
    'g-mojave-desert': ('desert', -116.0, 35.1, 14, 'Mojave Desert'),
    'w-bering-strait': ('sea', -168.9, 65.8, 6, 'Bering Strait'),
    'g-death-valley': ('plain', -116.9, 36.5, 4, 'Death Valley'),
    'g-yellowstone': ('plain', -110.6, 44.6, 5, 'Yellowstone'),
    'w-puget-sound': ('sea', -122.45, 47.6, 3, 'Puget Sound'),
    'w-strait-of-juan-de-fuca': ('sea', -123.9, 48.25, 3, 'Strait of Juan de Fuca'),
    'w-cabot-strait': ('sea', -59.6, 47.4, 4, 'Cabot Strait'),
    'w-windward-passage': ('sea', -73.8, 20.0, 4, 'Windward Passage'),
    'w-mona-passage': ('sea', -67.8, 18.2, 3, 'Mona Passage'),
    'w-gulf-of-fonseca': ('sea', -87.7, 13.2, 3, 'Gulf of Fonseca'),
    'w-yucatan-channel': ('sea', -85.9, 21.7, 5, 'Yucatan Channel'),
}
if REGION == 'sa':
    POINTS = {
        'g-angel-falls': ('plain', -62.535, 5.967, 3, 'Angel Falls'),
        'g-iguazu-falls': ('plain', -54.44, -25.69, 3, 'Iguazu Falls'),
        'w-beagle-channel': ('sea', -68.3, -54.87, 3, 'Beagle Channel'),
        'g-cape-horn': ('peninsula', -67.27, -55.98, 3, 'Cape Horn'),
        'g-machu-picchu': ('plain', -72.545, -13.163, 2.5, 'Machu Picchu'),
        'w-drake-passage': ('sea', -65.5, -57.8, 9, 'Drake Passage'),
    }
flush()
if NEW: POINTS = WORLD[REGION]['points']
for fid, (kind, lon, lat, rad, nm) in POINTS.items():
    x, y = P(lon, lat)
    F[fid] = {'k': kind, 'pt': [round(x, 1), round(y, 1)], 'r': rad, 'c': [round(x, 1), round(y, 1)],
              'b': [round(x - rad, 1), round(y - rad, 1), round(x + rad, 1), round(y + rad, 1)], 'a': 0}

# ---------- peaks ----------
PEAKS = ['Denali', 'Mount Logan', 'Pico de Orizaba', 'Volcán Popocatépetl', 'Mount Whitney', 'Mount Elbert',
         'Mount Rainier', 'Mount Shasta', 'Mauna Kea', 'Mount Robson', 'Volcán Tajumulco', 'Pico Duarte',
         'Cerro Chirripó', 'Mount Hood', 'Grand Teton']
PEAK_NICE = {'Volcán Popocatépetl': 'Popocatépetl', 'Volcán Tajumulco': 'Tajumulco Volcano', 'Cerro Chirripó': 'Cerro Chirripó'}
if REGION == 'sa':
    PEAK_NICE = {'Cerro Aconcagua': 'Aconcagua', 'Nevado Ojos del Salado': 'Ojos del Salado', 'Nevado Huascarán': 'Huascarán',
                 'Chimborazo': 'Chimborazo', 'Pico Cristóbal Colón': 'Pico Cristóbal Colón', 'Pico Bolívar': 'Pico Bolívar',
                 'Mount Roraima': 'Mount Roraima', 'Pico da Neblina': 'Pico da Neblina', 'Monte Fitz Roy': 'Mount Fitz Roy',
                 'Torres del Paine': 'Torres del Paine', 'Nevado Sajama': 'Sajama', 'Nevado Illimani': 'Illimani',
                 'Volcán Llullaillaco': 'Llullaillaco', 'Volcaán Villarrica': 'Villarrica Volcano', 'Nevado del Ruiz': 'Nevado del Ruiz'}
    PEAKS = list(PEAK_NICE)
if NEW: PEAK_NICE = WORLD[REGION]['peaks']; PEAKS = list(PEAK_NICE)
for f in load('ne_10m_geography_regions_elevation_points'):
    p = f['properties']; n = p.get('name')
    if n in PEAKS and f['geometry']:
        lon, lat = f['geometry']['coordinates']
        if not BOUNDS(lon, lat): continue
        x, y = P(lon, lat)
        nice = PEAK_NICE.get(n, n)
        if isinstance(nice, tuple): nice = nice[0]
        SEEN_NAMES.add(n)
        fid = 'm-' + slug(nice)
        F[fid] = {'k': 'peak', 'pt': [round(x, 1), round(y, 1)], 'r': 2, 'c': [round(x, 1), round(y, 1)],
                  'b': [round(x - 2, 1), round(y - 2, 1), round(x + 2, 1), round(y + 2, 1)], 'a': 0, 'el': p.get('elevation')}

# Where a label goes when a shape's own middle is off this map (Russia's is in Siberia).
for fid, (lon, lat) in (WORLD[REGION].get('labels', {}) if NEW else {}).items():
    x, y = P(lon, lat); F[fid]['c'] = [round(x, 1), round(y, 1)]

# ---------- cities ----------
cities = []
for f in load('ne_10m_populated_places_simple'):
    p = f['properties']
    if p['adm0_a3'] not in na_codes and p['adm0_a3'] not in ('FRA', 'NLD'): continue
    lon, lat = p['longitude'], p['latitude']
    if not BOUNDS(lon, lat) or (REGION == 'na' and lon > 0): continue
    if NEW and p['pop_max'] < 150000 and not p['adm0cap']: continue
    x, y = P(lon, lat)
    cities.append({'n': p['name'], 'a3': p['adm0_a3'], 'adm1': p['adm1name'], 'pop': p['pop_max'],
                   'cap': 2 if p['adm0cap'] else (1 if p['featurecla'] == 'Admin-1 capital' else 0),
                   'pt': [round(x, 1), round(y, 1)]})

# Home towns too small for Natural Earth: (name, country, state, lon, lat, population).
EXTRA_CITIES = {'na': [('Grass Valley', 'USA', 'California', -121.0611, 39.2191, 14000),
                       ('Nevada City', 'USA', 'California', -121.0161, 39.2616, 3200)],
                'oc': [('Hobart', 'AUS', 'Tasmania', 147.33, -42.88, 250000), ('Darwin', 'AUS', 'Northern Territory', 130.84, -12.46, 150000),
                       ('Alice Springs', 'AUS', 'Northern Territory', 133.88, -23.70, 26000), ('Papeete', 'PYF', '', -149.57, -17.54, 137000),
                       ('Nouméa', 'NCL', '', 166.45, -22.27, 180000)]}
for n, a3, adm1, lon, lat, pop in EXTRA_CITIES.get(REGION, []):
    x, y = P(lon, lat)
    cities.append({'n': n, 'a3': a3, 'adm1': adm1, 'pop': pop, 'cap': 0, 'pt': [round(x, 1), round(y, 1)]})

# Land that belongs to another continent's map but whose history happens here: Siberia (Russia east of the Urals) on Asia's.
# Used only to let the History view color it; it is never a place you can tap.
hist_d = ''
if REGION == 'as':
    g = merged('RUS')
    cs = [poly for poly in (g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']])
          if sum(x for x, y in poly[0]) / len(poly[0]) > 59 or sum(x for x, y in poly[0]) / len(poly[0]) < -160]
    hist_d = path_poly(poly_rings({'type': 'MultiPolygon', 'coordinates': cs}, 0.15, 0.01))

HD_KINDS = ('country', 'state', 'lake', 'island')
if HD:
    js = ('// Generated by tools/build_geo.py --hd from Natural Earth (public domain). Do not edit by hand.\n'
          '(window.GEOHD = window.GEOHD || {}).' + REGION + ' = ' + json.dumps({'context': context_d, 'lakes': lakes_d,
          'f': {i: {'d': v['d'], 'b': v['b']} for i, v in F.items() if v.get('k') in HD_KINDS and v.get('d')}}, ensure_ascii=False, separators=(',', ':')) + ';\n')
else:
  js = ('// Generated by tools/build_geo.py from Natural Earth (public domain). Do not edit by hand.\n'
      '(window.GEOS = window.GEOS || {}).' + REGION + ' = ' + json.dumps({'w': round(W, 1), 'h': round(H, 1), 'context': context_d, 'lakes': lakes_d,
                                    'f': F, 'cities': cities, **({'hist': hist_d} if hist_d else {})}, ensure_ascii=False, separators=(',', ':')) + ';\n'
      'window.GEO = window.GEO || window.GEOS.' + REGION + ';\n')
if NEW:
    T = WORLD[REGION]
    missing = [n for k in ('marine', 'lakes', 'rivers', 'regions', 'peaks') for n in T[k] if n not in SEEN_NAMES]
    if missing: print('NOT FOUND in Natural Earth:', missing)
os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, 'w', encoding='utf-8') as f:
    f.write(js)
print('features', len(F), 'cities', len(cities), 'bytes', len(js), 'frame', round(W), round(H))
