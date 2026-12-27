"""Lists every river piece on every map with the towns nearest its two ends, in drawing order, to check that lines run downstream.
Usage: python3 -I tools/river_flow.py [region]"""
import json, re, sys, os, math
HERE = os.path.dirname(os.path.abspath(__file__))
def load(reg):
    s = open(os.path.join(HERE, '..', 'data', 'geo.js' if reg == 'na' else f'geo-{reg}.js'), encoding='utf-8').read()
    return json.JSONDecoder().raw_decode(s[s.index('= {', s.index('window.GEO')) + 2:])[0]
def pieces(d):
    """Points of each M… piece; the maps' paths use absolute M/L pairs or relative l runs."""
    out = []; cur = None; x = y = 0
    for c, a in re.findall(r'([MLlmZz])([^MLlmZz]*)', d):
        n = [float(v) for v in re.findall(r'-?\d*\.?\d+', a)]
        for i in range(0, len(n) - 1, 2):
            if c in 'ML': x, y = n[i], n[i + 1]
            else: x, y = x + n[i], y + n[i + 1]
            if c in 'Mm' and i == 0: cur = []; out.append(cur)
            cur.append((x, y))
    return out
length = lambda p: sum(math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(p, p[1:]))
if __name__ == '__main__':
    for reg in sys.argv[1:] or ['na', 'sa', 'eu', 'af', 'as', 'oc', 'cal', 'grc']:
        G = load(reg)
        near = lambda p: min(G['cities'], key=lambda c: math.hypot(c['pt'][0] - p[0], c['pt'][1] - p[1]))['n']
        print('##', reg)
        for k, f in G['f'].items():
            if f['k'] != 'river': continue
            ps = sorted(pieces(f['d']), key=length, reverse=True); tot = sum(map(length, ps))
            card = lambda p: ('N' if p[-1][1] < p[0][1] else 'S') + ('E' if p[-1][0] > p[0][0] else 'W')
            print(k, ' | '.join(f"{near(p[0])}>{near(p[-1])} {length(p):.0f}{card(p)}" for p in ps if length(p) > max(4, tot * .04)))
