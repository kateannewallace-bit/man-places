# Satellite pictures for the "from space" questions: img/sat/<region>.jpg, lined up with each map.
# Source: NASA Blue Marble, "Land shallow topo 2048.jpg" on Wikimedia Commons (public domain, 21600 x 10800).
# First make copies with sips:  sips -s format bmp --resampleHeightWidth 2160 4320 <jpg> --out w4320.bmp   (also 5400 10800 -> w10800.bmp, full size -> w21600.bmp)
# Usage: python3 -I tools/build_sat.py <folder with the .bmp copies> <region>     (macOS: uses sips to write the JPEG)
import sys, os, math, mmap, re, struct, subprocess, tempfile
SRCDIR, REG = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
M = 400          # map units past the frame on every side (js/map.js draws the picture this big)
code = open(os.path.join(HERE, 'build_geo.py'), encoding='utf-8').read()
G = {'__file__': os.path.join(HERE, 'build_geo.py')}
sys.path.insert(0, HERE)
SPOT = {'cal': ((-119.4, 37.3), [(-125.2, 42.6), (-113.6, 42.6), (-125.2, 32.0), (-113.6, 32.0)], 5500),   # same as build_spot.py
        'grc': ((20.0, 38.5), [(-4.0, 47.5), (44.5, 47.5), (-4.0, 29.0), (44.5, 29.0)], 2000)}               # same as build_spot_grc.py
sys.argv = ['build_geo.py', '-', 'na' if REG in SPOT else REG]
exec(compile(code[:code.index('def P(lon, lat)')], 'build_geo.py', 'exec'), G)
if REG in SPOT:
    c, box, R = SPOT[REG]
    G['REGION'] = 'spot'; G['LON0'], G['LAT0'] = map(math.radians, c); G['R'] = R
    pts = [G['proj'](*p) for p in box]
    G['X0'], G['Y0'] = min(p[0] for p in pts), min(p[1] for p in pts)
    G['W'], G['H'] = max(p[0] for p in pts) - G['X0'], max(p[1] for p in pts) - G['Y0']
X0, Y0, W, H, R, LON0, LAT0 = (G[k] for k in ('X0', 'Y0', 'W', 'H', 'R', 'LON0', 'LAT0'))
SCALE = 1.0 if REG in SPOT else 1.25     # picture pixels per map unit
f = open(os.path.join(SRCDIR, {'cal': 'w21600.bmp', 'grc': 'w10800.bmp'}.get(REG, 'w4320.bmp')), 'rb')
B = mmap.mmap(f.fileno(), 0, access=mmap.ACCESS_READ)
off, = struct.unpack('<I', B[10:14]); sw, sh = struct.unpack('<ii', B[18:26]); assert sh < 0; sh = -sh
row = (sw * 3 + 3) // 4 * 4
w, h = round((W + 2 * M) * SCALE), round((H + 2 * M) * SCALE)
sinp, cosp = math.sin(LAT0), math.cos(LAT0); OCEAN = bytes((50, 10, 11))
sin, asin, atan2, sqrt, cos, floor = math.sin, math.asin, math.atan2, math.sqrt, math.cos, math.floor
out = bytearray(); pad = b'\0' * (-w * 3 % 4); K = sw / (2 * math.pi)
for j in range(h):
    y = (j + .5) / SCALE - M + Y0; line = bytearray()
    for i in range(w):
        x = (i + .5) / SCALE - M + X0
        if REG == 'oc':
            lat = -y / R; lon = LON0 + x / (R * cos(math.radians(20)))
            if abs(lat) > 1.57: line += OCEAN; continue
        else:
            X, Y = x / R, -y / R; r = sqrt(X * X + Y * Y)
            if r > 1.99: line += OCEAN; continue
            c = 2 * asin(r / 2); sc, cc = sin(c), cos(c)
            lat = asin(max(-1, min(1, cc * sinp + (Y * sc * cosp / r if r else 0))))
            lon = LON0 + atan2(X * sc, r * cosp * cc - Y * sinp * sc)
        a = off + min(sh - 1, int((math.pi / 2 - lat) * K)) * row + int((lon + math.pi) * K) % sw * 3
        line += B[a:a + 3]
    out += line + pad
tmp = os.path.join(tempfile.mkdtemp(), REG + '.bmp')
with open(tmp, 'wb') as o:
    o.write(b'BM' + struct.pack('<IHHI', 54 + len(out), 0, 0, 54) + struct.pack('<IiiHHIIiiII', 40, w, -h, 1, 24, 0, len(out), 2835, 2835, 0, 0) + out)
dst = os.path.join(HERE, '..', 'img', 'sat', REG + '.jpg')
subprocess.run(['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '55', tmp, '--out', dst], check=True, stdout=subprocess.DEVNULL)
os.remove(tmp); print(REG, w, h, os.path.getsize(dst) // 1024, 'KB  map', round(W, 1), round(H, 1))
