"""Hand-drawn shapes for the Spotlight maps (build_spot.py, build_spot_grc.py): softened outlines, bands along a valley or
a mountain ridge, and cutting either to the real coast. Points are (lon, lat)."""
import math

def inside_ll(pt, ring):
    x, y, c = pt[0], pt[1], False
    for i in range(len(ring)):
        (x1, y1), (x2, y2) = ring[i - 1], ring[i]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1: c = not c
    return c
def soften(line, times=3):
    """Rounds a border line's corners (Chaikin), keeping its ends so neighboring regions still meet."""
    for _ in range(times):
        out = [line[0]]
        for a, b in zip(line, line[1:]):
            out += [(a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25), (a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75)]
        line = out + [line[-1]]
    return line
def blob(points):
    """A closed outline with its corners rounded."""
    r = [tuple(p) for p in points]
    for _ in range(3):
        r = [q for a, b in zip(r, r[1:] + r[:1]) for q in ((a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25), (a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75))]
    return r
def band(line, widths, scale=1, rough=None):
    """A long shape following a line (a river's valley, a ridge). widths: half-widths in km, one or several spread along it; the ends are rounded.
    rough: a seed that makes the edges uneven, like a mountain range seen from above; scale: a share of the full width (a range's high core)."""
    line = soften([tuple(p) for p in line], 3)
    if not isinstance(widths, (list, tuple)): widths = [widths, widths]
    widths = [w * scale for w in widths]
    k = math.cos(math.radians(sum(p[1] for p in line) / len(line)))
    P = [(p[0] * 111 * k, p[1] * 111) for p in line]
    at = [0]
    for a, b in zip(P, P[1:]): at.append(at[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    L, left, right = at[-1], [], []
    if rough is not None:   # points close enough together for the uneven edges
        step = max(1.2, max(widths) / 5); n = max(8, int(L / step)); Q = []; j = 0
        for i in range(n + 1):
            d = L * i / n
            while j < len(at) - 2 and at[j + 1] < d: j += 1
            f = (d - at[j]) / ((at[j + 1] - at[j]) or 1)
            Q.append((P[j][0] + (P[j + 1][0] - P[j][0]) * f, P[j][1] + (P[j + 1][1] - P[j][1]) * f))
        P, at = Q, [L * i / n for i in range(n + 1)]
    def edge(d, side):
        if rough is None: return 1
        W = max(widths) or 1; s = rough * 1.7 + side * 2.9; end = min(1, .25 + min(d, L - d) / (W * 1.6))
        return end * (1 + .26 * math.sin(d / W * 1.5 + s) + .2 * math.sin(d / W * 3.4 + s * 2.3) + .13 * math.sin(d / W * 7.1 + s * 3.1))
    for i, p in enumerate(P):
        a, b = P[max(0, i - 1)], P[min(len(P) - 1, i + 1)]
        d = math.hypot(b[0] - a[0], b[1] - a[1]) or 1
        f = at[i] / L * (len(widths) - 1); n = min(int(f), len(widths) - 2)
        w = widths[n] + (widths[n + 1] - widths[n]) * (f - n)
        nx, ny = -(b[1] - a[1]) / d * w, (b[0] - a[0]) / d * w; l, r = edge(at[i], 1), edge(at[i], 2)
        left.append((p[0] + nx * l, p[1] + ny * l)); right.append((p[0] - nx * r, p[1] - ny * r))
    def cap(p, a, b, w):   # half a circle around an end, from a to b
        t0 = math.atan2(a[1] - p[1], a[0] - p[0])
        return [(p[0] + w * math.cos(t0 - math.pi * s / 8), p[1] + w * math.sin(t0 - math.pi * s / 8)) for s in range(1, 8)]
    out = left + right[::-1] if rough is not None else left + cap(P[-1], left[-1], right[-1], widths[-1]) + right[::-1] + cap(P[0], right[0], left[0], widths[0])
    return [(x / 111 / k, y / 111) for x, y in out]
def signed(r): return sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(r, r[1:] + r[:1])) / 2
def cut(ring, land, water=False):
    """The part of ring on this piece of land (or, with water=True, off it): the edges that bound it, joined end to end."""
    if signed(ring) < 0: ring = ring[::-1]
    if (signed(land) < 0) != water: land = land[::-1]
    x0, x1 = min(p[0] for p in ring), max(p[0] for p in ring); y0, y1 = min(p[1] for p in ring), max(p[1] for p in ring)
    A, B = list(zip(ring, ring[1:] + ring[:1])), list(zip(land, land[1:] + land[:1]))
    B = [e for e in B if max(e[0][0], e[1][0]) >= x0 and min(e[0][0], e[1][0]) <= x1 and max(e[0][1], e[1][1]) >= y0 and min(e[0][1], e[1][1]) <= y1]
    ca, cb = {}, {}
    for i, (a, b) in enumerate(A):
        for j, (c, d) in enumerate(B):
            if max(a[0], b[0]) < min(c[0], d[0]) or max(c[0], d[0]) < min(a[0], b[0]) or max(a[1], b[1]) < min(c[1], d[1]) or max(c[1], d[1]) < min(a[1], b[1]): continue
            den = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0])
            if not den: continue
            t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / den
            u = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / den
            if 0 <= t < 1 and 0 <= u < 1:
                p = (a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]))
                ca.setdefault(i, []).append((t, p)); cb.setdefault(j, []).append((u, p))
    nxt = {}
    for E, C, other in ((A, ca, land), (B, cb, ring)):
        for i, (a, b) in enumerate(E):
            ps = [a] + [p for _, p in sorted(C.get(i, []))] + [b]
            for p, q in zip(ps, ps[1:]):
                if p != q and inside_ll(((p[0] + q[0]) / 2, (p[1] + q[1]) / 2), other) != (water and other is land): nxt[p] = q
    rings = []
    while nxt:
        s, p = next(iter(nxt.items())); r = [s]; del nxt[s]
        while p != s:
            r.append(p)
            if p not in nxt: r = None; break
            p = nxt.pop(p)
        if r: rings.append(r)
        else: print('  PROBLEM an outline did not close')
    return rings
