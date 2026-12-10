"""historical-basemaps draws California's nations in detail only in 1492; its 1500-1800 maps lump the
Sierra Nevada foothills under the Pomo or Patwin, or leave them blank. These nations lived there through
1800 (the Gold Rush of 1848-55 is what displaced them), so their 1492 outlines are carried forward and
drawn on top. Run after build_hist_world.py: python3 tools/carry_ca_nations.py"""
import json
CARRY = ['Nisenan', "Kojomk'awi (Konkow)", 'Mountain Maidu', 'Wašišiw Ɂítdeʔ (Washoe)', 'Plains Miwok',
         'Me-Wuk (Northern Sierra Miwok)', 'Me-Wuk (Central Sierra Miwok)', 'Me-Wuk (Southern Sierra Miwok)']
SNAPS = ['1500', '1530', '1600', '1650', '1700', '1715', '1783', '1800']
def load(f):
    t = open(f).read(); i = t.index('] = ') + 4; j = t.rindex(';')
    return t, i, j, json.loads(t[i:j])
_, _, _, src = load('data/hist/na-1492.js')
keep = {x['n']: x for x in src if x['n'] in CARRY}
print('found', sorted(keep))
for s in SNAPS:
    f = f'data/hist/na-{s}.js'
    t, i, j, d = load(f)
    # 'Maiou' is the source's misspelling of Maidu; the carried Maidu groups (Mountain Maidu, Konkow, Nisenan) replace it
    # 'Maiou' is the source's misspelling of Maidu. Keep its outline, renamed, underneath the carried groups,
    # so the edges where the two maps disagree are not left blank.
    under = [dict(x, n='Maidu') for x in d if x['n'] in ('Maiou', 'Maidu')]
    d = under + [x for x in d if not x.get('from1492') and x['n'] not in ('Maiou', 'Maidu')]
    d += [dict(keep[n], from1492=1) for n in CARRY if n in keep and not any(x['n'] == n for x in d)]
    open(f, 'w').write(t[:i] + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + t[j:])
# the year ranges on the cards
t = open('data/hist-index.js').read(); i = t.index('= ') + 2
idx = json.loads(t[i:t.rindex(';')])
for n in keep: idx[n] = [1492, 1800]
idx['Maidu'] = [1530, 1800]
open('data/hist-index.js', 'w').write(t[:i] + json.dumps(idx, ensure_ascii=False, separators=(',', ':')) + ';\n')
