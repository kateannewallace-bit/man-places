"""Draws the app icon: North America in a round sea, framed like an atlas medallion, on paper.
Usage: python3 -I tools/make_icon.py   (reads data/geo.js; writes icons/*.png)
No image library needed: a small polygon filler with supersampling (adapted from Tom's Atlas)."""
import json, math, os, re, struct, zlib

HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, '..', 'data', 'geo.js'), encoding='utf-8').read()
G = json.loads(src[src.index('{'):src.rindex('}') + 1])

PAPER, INK, SEA, LAND, GOLD = (246, 241, 230), (43, 36, 27), (176, 205, 222), (243, 236, 220), (184, 142, 40)
C, R = 256, 196
def circle(cx, cy, r, n=240): return [(cx + r * math.cos(2 * math.pi * i / n), cy + r * math.sin(2 * math.pi * i / n)) for i in range(n)]

shapes = [(PAPER, [[(0, 0), (512, 0), (512, 512), (0, 512)]]),
          (INK, [circle(C, C, R + 10)]), (PAPER, [circle(C, C, R + 7)]), (GOLD, [circle(C, C, R + 4)]), (SEA, [circle(C, C, R)])]

# Land: the map's own country shapes, fitted into the circle and clipped to it.
x0, y0, x1, y1 = 150, 20, 760, 700
s = (2 * R * 0.94) / max(x1 - x0, y1 - y0)
ox, oy = C - (x0 + x1) / 2 * s, C - (y0 + y1) / 2 * s + 6
def rings(d):
    out = []
    for part in re.findall(r'M([^MZ]+)Z', d):
        pts = [tuple(map(float, p.split(','))) for p in part.split('L')]
        pts = [(ox + x * s, oy + y * s) for x, y in pts]
        if len(pts) >= 3: out.append(pts)
    return out
def inside_circle(pts, r):
    # Sutherland-Hodgman against a polygonal circle (convex), so land stops at the rim.
    clip = circle(C, C, r, 120)
    for i in range(len(clip)):
        a, b = clip[i - 1], clip[i]
        def inn(p): return (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) >= 0
        def cut(p, q):
            dx, dy = q[0] - p[0], q[1] - p[1]; ex, ey = b[0] - a[0], b[1] - a[1]
            t = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / (dx * ey - dy * ex)
            return (p[0] + t * dx, p[1] + t * dy)
        out = []
        for j in range(len(pts)):
            p, q = pts[j - 1], pts[j]
            if inn(q):
                if not inn(p): out.append(cut(p, q))
                out.append(q)
            elif inn(p): out.append(cut(p, q))
        pts = out
        if not pts: break
    return pts
land = []
for r in rings(G['context']):
    c = inside_circle(r, R - 1)
    if len(c) > 2: land.append(c)
for fid, f in G['f'].items():
    if f['k'] == 'country' and f.get('d'):
        for r in rings(f['d']):
            c = inside_circle(r, R - 1)
            if len(c) > 2: land.append(c)
for r in land: shapes.append((LAND, [r]))
lakes = [c for r in rings(G['lakes']) for c in [inside_circle(r, R - 1)] if len(c) > 2]
for r in lakes: shapes.append((SEA, [r]))

def render(size, ss=4):
    n = size * ss; k = n / 512
    px = [bytearray(n * 3) for _ in range(n)]
    for color, rs in shapes:
        edges = []
        for r in rs:
            for (a0, b0), (a1, b1) in zip(r, r[1:] + r[:1]):
                if b0 != b1: edges.append((a0 * k, b0 * k, a1 * k, b1 * k))
        if not edges: continue
        ymin = max(0, int(min(min(e[1], e[3]) for e in edges))); ymax = min(n - 1, int(max(max(e[1], e[3]) for e in edges)) + 1)
        cb = bytes(color)
        for yi in range(ymin, ymax + 1):
            y = yi + 0.5
            xs = sorted(a0 + (y - b0) * (a1 - a0) / (b1 - b0) for a0, b0, a1, b1 in edges if (b0 <= y < b1) or (b1 <= y < b0))
            row = px[yi]
            for a, b in zip(xs[::2], xs[1::2]):
                a = max(0, int(a + 0.5)); b = min(n, int(b + 0.5))
                if b > a: row[a * 3:b * 3] = cb * (b - a)
    out = bytearray()
    for y in range(size):
        out.append(0)
        rows = px[y * ss:(y + 1) * ss]
        for x in range(size):
            for ch in range(3):
                out.append(sum(r[(x * ss + i) * 3 + ch] for r in rows for i in range(ss)) // (ss * ss))
    def chunk(t, d): return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    return b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(bytes(out), 9)) + chunk(b'IEND', b'')

out_dir = os.path.join(HERE, '..', 'icons')
os.makedirs(out_dir, exist_ok=True)
for name, size in (('icon-512.png', 512), ('icon-192.png', 192), ('icon-180.png', 180)):
    open(os.path.join(out_dir, name), 'wb').write(render(size, 4 if size < 300 else 2))
    print('wrote', name)
