"""Gives the Mojave Desert a real outline in data/geo.js (Natural Earth has none; the build makes it a circle).
Run after `python3 -I tools/build_geo.py <ne dir> na`.

Source: U.S. EPA Level III Ecoregion 14, "Mojave Basin and Range" (December 2011, public domain), from
https://geodata.epa.gov/arcgis/rest/services/ORD/USEPA_Ecoregions_Level_III_and_IV/MapServer/11
(query US_L3CODE='14', outSR 4326, maxAllowableOffset 0.005), saved as tools/sources/mojave-epa-l3-14.geojson.
Usage: python3 -I tools/add_mojave.py <natural earth folder>"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
code = open(os.path.join(HERE, 'build_geo.py'), encoding='utf-8').read()
sys.argv = [sys.argv[0], sys.argv[1], 'na']
G = {'__file__': os.path.join(HERE, 'build_geo.py')}
exec(compile(code[:code.index('\nF = {}')], 'build_geo.py', 'exec'), G)

g = json.load(open(os.path.join(HERE, 'sources', 'mojave-epa-l3-14.geojson'), encoding='utf-8'))['features'][0]['geometry']
polys = G['poly_rings'](g, 0.15, 0.05)
pts = [p for poly in polys for p in poly[0]]
feat = {'k': 'desert', 'd': G['path_poly'](polys), 'c': G['label_point'](polys), 'b': G['bbox'](pts),
        'a': round(sum(G['area'](poly[0]) for poly in polys), 1)}

OUT = os.path.join(HERE, '..', 'data', 'geo.js')
s = open(OUT, encoding='utf-8').read()
i = s.index('.na = ') + 6
data, end = json.JSONDecoder().raw_decode(s[i:])
old = data['f']['g-mojave-desert']
data['f']['g-mojave-desert'] = feat
open(OUT, 'w', encoding='utf-8').write(s[:i] + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + s[i + end:])
print('Mojave: was', old.get('r') and 'a circle' or 'an outline', '| now', len(pts), 'points, box', feat['b'], 'label', feat['c'])
