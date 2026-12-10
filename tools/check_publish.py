#!/usr/bin/env python3
"""Checks a commit before it is published, so a push can't break the app on the iPads.

Usage: python3 -I tools/check_publish.py [commit]     (default HEAD)
Run automatically by the git pre-push hook (tools/pre-push; install with tools/install_hooks.sh).

It checks the commit itself (not the working folder, which other sessions share):
  1. sw.js's VERSION and every ?v= in index.html and sw.js are the same number.
  2. That number is higher than the version live on the site (the version was bumped).
  3. Every file in sw.js's offline list exists in the commit (one missing file stops the app saving itself offline).
  4. Every local script and stylesheet index.html loads exists in the commit and is in the offline list.
  5. Every changed .js file parses (checked with macOS's JavaScriptCore).
Exits 1 with the problems listed if anything fails.
"""
import os, re, subprocess, sys, tempfile, urllib.request

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
LIVE = 'https://kateannewallace-bit.github.io/man-places/sw.js'


def git(*a, check=True):
    r = subprocess.run(['git', '-C', ROOT, *a], capture_output=True, text=True)
    if check and r.returncode:
        raise SystemExit('git %s failed: %s' % (' '.join(a), r.stderr.strip()))
    return r


def show(commit, path):
    r = git('show', '%s:%s' % (commit, path), check=False)
    return r.stdout if r.returncode == 0 else None


def main():
    commit = sys.argv[1] if len(sys.argv) > 1 else 'HEAD'
    problems = []
    tree = set(git('ls-tree', '-r', '--name-only', commit).stdout.split('\n'))
    sw, index = show(commit, 'sw.js'), show(commit, 'index.html')
    if sw is None or index is None:
        raise SystemExit('sw.js or index.html is missing from %s' % commit)

    # 1. One version number everywhere.
    m = re.search(r"const VERSION = 'man-places-(\d+)';", sw)
    version = int(m.group(1)) if m else None
    if version is None:
        problems.append("sw.js has no VERSION line")
    vs = set(int(v) for v in re.findall(r'\?v=(\d+)', sw + index))
    if version is not None and vs - {version}:
        problems.append('?v= numbers %s differ from sw.js VERSION %s' % (sorted(vs - {version}), version))

    # 2. Higher than what's live, unless the push only changes tools or notes (the app itself is unchanged).
    base = git('merge-base', commit, 'origin/main', check=False).stdout.strip()
    changed = git('diff', '--name-only', base, commit).stdout.split() if base else sorted(tree)
    app_changed = any(not (f.startswith('tools/') or f.endswith('.md')) for f in changed)
    try:
        if not app_changed:
            raise RuntimeError('only tools or notes changed')
        live = urllib.request.urlopen(urllib.request.Request(LIVE + '?check', headers={'User-Agent': 'man-places-publish-check'}), timeout=10).read().decode()
        lm = re.search(r"man-places-(\d+)", live)
        if lm and version is not None and version <= int(lm.group(1)):
            problems.append('version %s is not higher than the live version %s: run tools/bump.sh' % (version, lm.group(1)))
    except Exception as e:
        print('(version check skipped: %s)' % e)

    # 3. Offline list: every file exists.
    fm = re.search(r'const FILES = \[(.*?)\];', sw, re.S)
    files = [f.split('?')[0] for f in re.findall(r"'([^']+)'", fm.group(1))] if fm else []
    if not files:
        problems.append('could not read the FILES list in sw.js')
    for f in files:
        if f in ('./',):
            continue
        if f not in tree:
            problems.append('sw.js lists %s, which is not in the commit' % f)

    # 4. What index.html loads: exists, and is saved offline.
    for ref in re.findall(r'<(?:script[^>]*\ssrc|link[^>]*\shref)="([^"]+)"', index):
        if re.match(r'^(https?:)?//', ref):
            continue
        p = ref.split('?')[0]
        if p not in tree:
            problems.append('index.html loads %s, which is not in the commit' % p)
        elif p not in files and not p.startswith('icons/'):
            problems.append('index.html loads %s, but sw.js does not save it for offline use' % p)

    # 5. Changed JavaScript parses.
    for f in changed:
        if not f.endswith('.js') or f not in tree:
            continue
        src = show(commit, f)
        with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as t:
            t.write(src)
        r = subprocess.run(['osascript', '-l', 'JavaScript', '-e',
                            'ObjC.import("Foundation"); function run(argv){ try { new Function(ObjC.unwrap($.NSString.stringWithContentsOfFileEncodingError(argv[0], 4, null))); return "ok"; } catch (e) { return "ERR " + e; } }', t.name],
                           capture_output=True, text=True)
        os.unlink(t.name)
        out = (r.stdout or r.stderr).strip()
        if not out.startswith('ok'):
            problems.append('%s does not parse: %s' % (f, out[:200]))

    if problems:
        print('Not safe to publish %s:' % commit)
        for p in problems:
            print('  - ' + p)
        sys.exit(1)
    print('Publish check passed for %s (version %s, %d offline files).' % (commit, version, len(files)))


if __name__ == '__main__':
    main()
