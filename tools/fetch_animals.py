"""Finds a free-license photo for every animal named in data/places*.js and saves a small copy.
For each animal: its Wikipedia article's lead image -> that file's license and author on Wikimedia Commons
-> a 480px-wide copy in img/animals/. Only Creative Commons or public-domain images are kept.
Writes data/animals.js with the picture, credit and license for each animal.
Polite to Wikimedia: batched lookups, one download at a time, a pause between requests.
Usage: python3 -I tools/fetch_animals.py"""
import json, os, re, time, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..')
IMG = os.path.join(ROOT, 'img', 'animals')
os.makedirs(IMG, exist_ok=True)
UA = {'User-Agent': 'ManPlacesFamilyMapGame/1.0 (non-commercial educational app; python-urllib)'}

def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()

def api(host, params):
    params = dict(params, format='json', formatversion='2')
    time.sleep(1.5)
    return json.loads(get(f'https://{host}/w/api.php?' + urllib.parse.urlencode(params)))

# ---- the animals, as written in the content ----
names = set()
for fn in os.listdir(os.path.join(ROOT, 'data')):
    if (fn.startswith('places') or fn.startswith('sa-')) and fn.endswith('.js'):
        src = open(os.path.join(ROOT, 'data', fn), encoding='utf-8').read()
        for block in re.findall(r"animals: \[([^\]]*)\]", src):
            names.update(re.findall(r"'((?:[^'\\]|\\.)*)'", block))

# Names in the content -> the animal card they belong to. Written into data/animals.js for the app to use too.
SINGULAR = {'Sea turtles': 'Sea turtle', 'Monarch butterflies': 'Monarch butterfly', 'Bull sharks': 'Bull shark',
            'Flamingos': 'American flamingo', 'Humpback whales': 'Humpback whale', 'Iguanas': 'Iguana', 'Parrots': 'Parrot',
            'Caribbean flamingos': 'American flamingo', 'Flamingos on Anegada': 'American flamingo',
            'Curaçao white-tailed deer': 'White-tailed deer', 'Green vervet monkeys': 'Green monkey',
            'Leatherback sea turtles': 'Leatherback sea turtle', 'Mountain chicken frog': 'Mountain chicken',
            'Bahamian rock iguanas': 'Bahamian rock iguana', 'Aruban whiptail lizard': 'Aruban whiptail',
            'Saint Lucia whiptail lizard': 'Saint Lucia whiptail', 'Galliwasp lizard': 'Montserrat galliwasp',
            'Southern stingrays': 'Southern stingray', 'Swimming pigs of Big Major Cay': 'Swimming pigs',
            'White-faced capuchin monkey': 'White-faced capuchin', 'Magellanic penguins': 'Magellanic penguin', 'King penguins': 'King penguin'}
# Card name -> a chosen Commons photo, when the article's own picture is wrong for kids.
PICK = {'Monarch butterfly': 'Monarch (Danaus plexippus) (6849736006).jpg', 'Southern stingray': 'Cayman stingray city sandbar.jpg'}
# Card name -> Wikipedia article, where the plain name doesn't find a picture.
TITLE = {'Bahamian rock iguana': 'Northern Bahamian rock iguana', 'Aruban whiptail': 'Aruban whiptail',
         'Saint Lucia whiptail': 'Cnemidophorus vanzoi', 'Montserrat galliwasp': 'Diploglossus montisserrati',
         'Southern stingray': 'Southern stingray', 'Swimming pigs': 'Pig Beach', 'White-faced capuchin': 'Panamanian white-faced capuchin',
         'Cayman parrot': 'Cuban amazon', 'Pink river dolphin': 'Amazon river dolphin', 'Galápagos giant tortoise': 'Galápagos tortoise',
         'Huemul': 'South Andean deer', 'Pudu': 'Southern pudú', 'Fer-de-lance': 'Bothrops lanceolatus', 'Red-eyed tree frog': 'Agalychnis callidryas'}
def base(n):
    n = n.replace('’', "'")
    if n in SINGULAR: return SINGULAR[n]
    b = re.split(r'\s*[,(]|\s+in the |\s+on the |\s+around |\s+at |\s+on (?=[A-Z])|\s+of (?=[A-Z])', n)[0].strip()
    b = b.replace('’', "'")
    return SINGULAR.get(b, b)
want = sorted({base(n) for n in names})
print(len(names), 'animal mentions ->', len(want), 'animals')

out_path = os.path.join(ROOT, 'data', 'animals.js')
known = {}
if os.path.exists(out_path):
    s = open(out_path, encoding='utf-8').read()
    s = s.split('window.ANIMALS = ', 1)[1].split(';\nwindow.', 1)[0].rstrip().rstrip(';')
    known = json.loads(s)

# ---- lead image of each Wikipedia article (50 titles per request) ----
todo = [w for w in want if w not in known]
files = {}
for i in range(0, len(todo), 50):
    chunk = todo[i:i + 50]
    r = api('en.wikipedia.org', {'action': 'query', 'titles': '|'.join(TITLE.get(c, c) for c in chunk), 'prop': 'pageimages', 'piprop': 'name', 'redirects': 1})
    q = r['query']
    back = {}
    for x in q.get('normalized', []): back[x['to']] = back.get(x['from'], x['from'])
    for x in q.get('redirects', []): back[x['to']] = back.get(x['from'], x['from'])
    for p in q['pages']:
        t = p['title']
        orig = back.get(t, t)
        orig = back.get(orig, orig)
        orig = next((k for k, v in TITLE.items() if v == orig), orig)
        if p.get('pageimage'): files[orig] = p['pageimage']
for w in todo:
    if w in PICK: files[w] = PICK[w]
missing = [w for w in todo if w not in files]
print('no lead image:', missing)

# ---- license, author and a 480px copy, from Commons ----
def other_free(animal):
    # The article's other photos, in order: first JPEG with a free license.
    r = api('en.wikipedia.org', {'action': 'query', 'titles': TITLE.get(animal, animal), 'prop': 'images', 'imlimit': 40, 'redirects': 1})
    names = [i['title'] for p in r['query']['pages'] for i in p.get('images', []) if i['title'].lower().endswith(('.jpg', '.jpeg'))]
    if not names: return None
    r = api('commons.wikimedia.org', {'action': 'query', 'titles': '|'.join(names[:30]), 'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': 480})
    by = {p['title']: p['imageinfo'][0] for p in r['query']['pages'] if p.get('imageinfo')}
    for n in names:
        ii = by.get(n)
        if not ii: continue
        lic = re.sub(r'<[^>]+>', '', ii.get('extmetadata', {}).get('LicenseShortName', {}).get('value', '')).strip()
        if OK.match(lic): return ii, lic
    return None

OK = re.compile(r'^(CC0|CC BY(-SA)? \d|CC BY(-SA)? \d\.\d|Public domain|PD)', re.I)
strip = lambda h: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', h or '')).strip()
fl = list(files.items())
for i in range(0, len(fl), 40):
    chunk = fl[i:i + 40]
    r = api('commons.wikimedia.org', {'action': 'query', 'titles': '|'.join('File:' + f for _, f in chunk),
                                       'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': 480})
    info = {}
    for p in r['query']['pages']:
        if p.get('imageinfo'): info[p['title'][5:].replace(' ', '_')] = p['imageinfo'][0]
    for animal, f in chunk:
        ii = info.get(f.replace(' ', '_'))
        if not ii: print('not on Commons (skipped):', animal, f); continue
        md = ii.get('extmetadata', {})
        lic = strip(md.get('LicenseShortName', {}).get('value'))
        if not OK.match(lic):
            ii, lic = other_free(animal) or (None, lic)
            if not ii: print('license not free enough (skipped):', animal, lic); continue
            md = ii.get('extmetadata', {})
        author = strip(md.get('Artist', {}).get('value'))[:120] or 'Unknown'
        slug = re.sub(r'[^a-z0-9]+', '-', animal.lower()).strip('-')
        ext = '.png' if ii['thumburl'].lower().endswith('.png') else '.jpg'
        path = os.path.join(IMG, slug + ext)
        if not os.path.exists(path):
            time.sleep(1.5)
            data = get(ii['thumburl'])
            if data[:3] != b'\xff\xd8\xff' and data[:8] != b'\x89PNG\r\n\x1a\n':
                print('not an image (skipped):', animal); continue
            open(path, 'wb').write(data)
        known[animal] = {'img': 'img/animals/' + slug + ext, 'by': author, 'lic': lic, 'src': ii['descriptionurl']}
        print('ok', animal, '|', lic, '|', author[:40])

with open(out_path, 'w', encoding='utf-8') as f:
    f.write('// Generated by tools/fetch_animals.py: free-license animal photos from Wikimedia Commons, with credits.\n')
    f.write('window.ANIMALS = ' + json.dumps(known, ensure_ascii=False, indent=0, sort_keys=True) + ';\n')
    f.write('window.ANIMAL_ALIAS = ' + json.dumps(SINGULAR, ensure_ascii=False, indent=0, sort_keys=True) + ';\n')
print(len(known), 'animals with photos')
