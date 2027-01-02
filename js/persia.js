// Spotlight: The Persian Wars (499–449 BC), five maps inside Ancient Greece. Opened from the Ancient Greece page; kept apart from its other questions.
// Rounds, reviews and the camera are js/shift.js (StoryMaps). Here: the cards, the maps with their arrows, the people boxes and the extra questions.
// Data: data/persia.js, written by man-places-factcheck/persian/togame.py. Years are negative: -480 is 480 BC. Progress is player.persia.
(function () {
  const COL = { persia: '#dd9a72', under: '#ecbd94', gave: ['#dd9a72', '#f3d9b8'], greek: '#a9c58f', help: '#d0dfb2', rebel: '#d0dfb2', out: '#d5c8e0', none: '#f3eddf' }, ARM = { p: '#8e3b26', g: '#2f5d3a' };
  const LINES = { 'Sparta’s land': 'Sparta’s|land', 'Persian Empire': 'Persian|Empire', 'Isthmus of Corinth': 'Isthmus|of Corinth', 'Corinth and Megara': 'Corinth|and Megara', 'Bridges over the Hellespont': 'Bridges over|the Hellespont', 'Storm off Mount Athos': 'Storm off|Mount Athos', 'Salamis in Cyprus': 'Salamis|in Cyprus' };
  const THE = { 'Storm off Magnesia': 'the storm off Magnesia', 'Storm off Mount Athos': 'the storm off Mount Athos', 'Fire at Sardis': 'the fire at Sardis', 'Bridges over the Hellespont': 'the bridges over the Hellespont' };
  const the = n => THE[n] || (/^(Vale|Isthmus|Persian Empire|Aegean Sea)|River$/.test(n) ? 'the ' + n : n);
  const P = () => window.PERSIA, listed = a => /^(Storm|Fire|Bridges|Xerxes)/.test(a.n);

  // ---------- what shows ----------
  // While learning, a map holds only what has been met on it. A land without a card of its own appears with the city that stands for it.
  const owner = (D, z) => D.f[z.n] ? z.n : / island$/.test(z.n) ? z.n.slice(0, -7) : z.n === 'Attica' ? 'Athens' : z.n === 'Sparta’s land' ? 'Sparta' : z.n === 'Euboea' && D.f.Eretria ? 'Eretria' : null;
  // Lands with nothing to stand for them, and lands that later change sides, take their color once their side has been met.
  const PER = /^(persia|under|gave)$/;
  function sideMet(E, z) {
    if (PER.test(z.p)) return has(E, 'Persian Empire');
    const l = E.D.z.filter(x => owner(E.D, x) && (x.p2 || x.p) === z.p); return !l.length || l.some(x => has(E, owner(E.D, x)));
  }
  const all = E => !E.round || E.q && E.q.t === 'yr';
  const has = (E, n) => n == null || all(E) || !!E.st().s[`at:${E.yr}:${n}`] || n === E.sel || !!E.q && n === E.q.n;
  const shown = (E, a) => a.d && !owner(E.D, a) ? sideMet(E, a) : has(E, a.d ? owner(E.D, a) : a.n);
  const fill = p => Array.isArray(COL[p]) ? `url(#sna-p-${p})` : COL[p];
  // The view that gives a place the most room; the whole map when that is enough.
  // Nor may a town sit under the buttons on the map, which cover a good part of a phone's.
  function viewOf(E, a) {
    const r = E.rect(), x = a.x ?? a.l[0], y = a.y ?? a.l[1], btn = buttons(r); let best = null, most = -1;
    const under = i => { const c = E.fit(E.D.v[i][1]), u = (x - c[0]) / c[2] * r.width, w = (y - c[1]) / c[3] * r.height; return btn.some(b => u > b[0] - 14 && u < b[0] + b[2] + 14 && w > b[1] - 14 && w < b[1] + b[3] + 14); };
    for (let i = 0; i < E.D.v.length; i++) {
      if (!a.d && under(i)) continue;
      const v = E.D.v[i][1], s = Math.min(r.width / v[2], r.height / v[3]);
      if (x < v[0] + v[2] * .03 || y < v[1] + v[3] * .03 || x > v[0] + v[2] * .97 || y > v[1] + v[3] * .97) continue;
      let g = a.d ? a.size * s / 60 : Math.min(...E.D.t.filter(t => t !== a && shown(E, t)).map(t => Math.hypot(t.x - x, t.y - y)), 1e9) * s / 44;
      if (!i && g >= 1) return 0;
      g = Math.min(g, 1.6); if (g > most + .05) { most = g; best = i; }
    }
    return best || 0;
  }
  const buttons = r => [...document.querySelectorAll('#sna-vw button, #shift .zoom button')].map(b => { const c = b.getBoundingClientRect(); return [c.left - r.left, c.top - r.top, c.width, c.height]; });
  function star(x, y, R) { let o = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * .42 : R; o += (i ? 'L' : 'M') + (x + r * Math.cos(a)).toFixed(2) + ',' + (y + r * Math.sin(a)).toFixed(2); } return o + 'Z'; }
  const pen = document.createElement('canvas').getContext('2d');

  function draw(E, o) {
    const { D, q, sel, bad, k, el, $ } = E, { W, H, ph, dim, fresh, focus } = o, c0 = E.cam, sx = x => (x - c0[0]) * k, sy = y => (y - c0[1]) * k;
    const names = !q || q.done && q.t !== 'yr' || q.t === 'story', blank = q && !q.done && q.k === 'side';
    for (const z of D.z) {
      const o = owner(D, z), on = o ? has(E, o) : sideMet(E, z), p = on ? z.p2 || z.p : z.p2 && sideMet(E, z) ? z.p : 'none';
      for (const d of z.d) el('path', { d, fill: blank && z.n === q.n ? '#fffdf6' : fill(p), stroke: '#7c6a55', 'stroke-width': 1.1 / k, opacity: focus && z.n !== sel && z.n !== bad ? .55 : 1 }, $('zones'));
    }
    for (const n of [bad, sel]) if (n) {
      const a = E.by(n), c = n === bad ? '#6b3f86' : q && !q.done ? '#8e3b26' : '#3c6b3a', f = n === sel ? fresh : ''; if (!a) continue;
      if (a.d) for (const d of a.d) el('path', { class: 'edge' + f, d, fill: c, 'fill-opacity': blank ? 0 : .12, stroke: c, style: `--w:${4 / k}px` }, $('hl'));
      else el('circle', { class: 'spot' + f, cx: a.x, cy: a.y, r: 18 / k, fill: 'none', stroke: n === bad ? c : '#8e3b26', 'stroke-width': 2.8 / k }, $('fx'));
    }
    // Arrows: one for each leg, stopping short of both ends. The leg being read about is thicker.
    const dots = [], arrows = [], way = n => !q || q.t === 'yr' || (q.t === 'story' && q.way && q.way.includes(n)) || q.done && n === q.n || q.done && n === sel;
    for (const n in D.a) if (has(E, n) && way(n)) for (const a of D.a[n]) arrows.push([n, a]);
    arrows.sort((a, b) => (a[0] === sel) - (b[0] === sel));
    for (const [n, [who, how, d]] of arrows) {
      const now = n === sel, g = $('way'), p = el('path', { d }, g), L = p.getTotalLength(), a = Math.min(7 / k, L * .15), e = L - Math.min((now ? 19 : 9) / k, L * .2), hd = Math.min((now ? 17 : 12) / k, (e - a) * .6), N = Math.max(8, Math.min(90, L * k / 5 | 0)), pts = [];
      for (let i = 0; i <= N; i++) { const u = p.getPointAtLength(a + (e - hd * .7 - a) * i / N); pts.push(u); dots.push([sx(u.x), sy(u.y)]); }
      const t = p.getPointAtLength(e), b = p.getPointAtLength(e - hd), A = Math.atan2(t.y - b.y, t.x - b.x), h = hd * .52, opacity = focus && !now ? .5 : 1; p.remove();
      const line = 'M' + pts.map(u => u.x.toFixed(2) + ',' + u.y.toFixed(2)).join('L'), head = `M${t.x},${t.y}L${b.x - h * Math.sin(A)},${b.y + h * Math.cos(A)}L${b.x + h * Math.sin(A)},${b.y - h * Math.cos(A)}Z`;
      el('path', { d: line, stroke: '#faf5ea', 'stroke-width': (now ? 8 : 5) / k, opacity: .8 * opacity }, g);
      el('path', { d: line, stroke: ARM[who], opacity, 'stroke-width': (now ? 4.6 : 2.4) / k, ...(how === 's' ? { 'stroke-dasharray': 7 / k + ' ' + 7 / k } : {}) }, g);
      el('path', { d: head, fill: ARM[who], opacity, stroke: '#faf5ea', 'stroke-width': 1.2 / k }, g);
    }
    // Names: each tries a few spots around its place and gives way where there is no room.
    const boxes = buttons(E.rect());
    const inside = (x, y) => x > 4 && y > 4 && x < W - 4 && y < H - 4, T = D.t.filter(t => shown(E, t)), vis = T.filter(t => inside(sx(t.x), sy(t.y))).sort((a, b) => (b.e === 2) - (a.e === 2));
    for (const t of vis) boxes.push([sx(t.x) - 6, sy(t.y) - 6, 12, 12, t.n]);
    const taken = (b, me) => b[0] < 3 || b[1] < 3 || b[0] + b[2] > W - 3 || b[1] + b[3] > H - 3 || boxes.some(c => c[4] !== me && b[0] < c[0] + c[2] && b[0] + b[2] > c[0] && b[1] < c[1] + c[3] && b[1] + b[3] > c[1]);
    function word(n, x, y, size, cls, must, spots) {
      const ls = (LINES[n] || n).split('|'); pen.font = (cls === 'zn' ? 'bold ' : '') + size + 'px ' + (cls === 'zn' ? 'Georgia, serif' : 'Helvetica, Arial, sans-serif');
      const w = Math.max(...ls.map(s => pen.measureText(s).width)) + 4, h = ls.length * size * 1.08 + 2, l = spots(w, h); let best = null;
      l.forEach(([bx, by, an], i) => { const b = [x + bx, y + by, w, h]; if (taken(b, cls === 'zn' ? null : n)) return; const c = dots.filter(u => u[0] > b[0] - 2 && u[0] < b[0] + w + 2 && u[1] > b[1] - 2 && u[1] < b[1] + h + 2).length * 3 + i; if (!best || c < best[0]) best = [c, b, an]; });
      if (!best) { if (!must) return; best = [0, [Math.max(4, Math.min(W - w - 4, x + l[0][0])), Math.max(4, Math.min(H - h - 4, y + l[0][1])), w, h], l[0][2]]; }
      const b = best[1], an = best[2], X = an === 'start' ? b[0] + 2 : an === 'end' ? b[0] + w - 2 : b[0] + w / 2, t = el('text', { class: cls, 'font-size': size / k, 'stroke-width': 3.4 / k, style: `text-anchor:${an}`, opacity: dim(n), 'data-l': n }, $('lab')); boxes.push(b);
      ls.forEach((s, i) => { el('tspan', { x: X / k + c0[0], y: (b[1] + size * (.88 + i * 1.08)) / k + c0[1] }, t).textContent = s; });
    }
    for (const t of T) {
      const on = t.n === sel || t.n === bad, c = on ? t.n === bad ? '#6b3f86' : '#8e3b26' : t.n === 'Argos' ? '#7b5aa0' : t.e ? '#1f5f7a' : '#2c2620', look = { fill: c, stroke: '#faf5ea', 'stroke-width': 1.5 / k, opacity: q && !q.done && q.t === 'find' ? 1 : Math.max(.55, dim(t.n)), 'data-t': t.n };
      if (t.e) el('path', { d: star(t.x, t.y, (on ? 12 : 8.5) / k), ...look }, $('towns')); else el('circle', { cx: t.x, cy: t.y, r: (on ? 7 : 4.6) / k, ...look }, $('towns'));
    }
    const around = g => (w, h) => [[g, -h / 2, 'start'], [-g - w, -h / 2, 'end'], [-w / 2, -g - h, 'middle'], [-w / 2, g, 'middle'], [g * .6, -g * .6 - h, 'start'], [-g * .6 - w, -g * .6 - h, 'end'], [g * .6, g * .6, 'start'], [-g * .6 - w, g * .6, 'end']], over = (w, h) => [0, -14, 14, -28, 28].flatMap(a => [0, -18, 18].map(b => [b - w / 2, a - h / 2, 'middle']));
    const big = n => n === sel || n === bad, land = z => word(z.n, sx(z.l[0]), sy(z.l[1]), ph ? 13 : 17, 'zn', big(z.n), over), town = t => word(t.n, sx(t.x), sy(t.y), ph ? 12 : 14.5, 'tn', big(t.n), around(big(t.n) ? 22 : 9));
    if (!names) return;
    const inL = z => inside(sx(z.l[0]), sy(z.l[1]));
    D.z.filter(z => big(z.n)).forEach(land); vis.filter(t => big(t.n)).forEach(town);
    D.z.filter(z => !big(z.n) && D.f[z.n] && has(E, z.n) && inL(z)).forEach((z, i, l) => { if (i === 0) vis.filter(t => !big(t.n) && !t.sm && t.e === 2).forEach(town); land(z); });
    vis.filter(t => !big(t.n) && !document.querySelector(`#sna-lab [data-l="${t.n}"]`)).sort((a, b) => !!a.sm - !!b.sm).forEach(town);
    D.z.filter(z => !big(z.n) && !D.f[z.n] && !/ island$/.test(z.n) && shown(E, z) && inL(z)).forEach(land);
  }

  // ---------- cards ----------
  const sayTag = (E, g) => g ? ` <span class="say">${g[0] ? `<span lang="grc">${g[0]}</span> ` : ''}<small>(${E.esc(g[1])})</small></span>` : '';
  // Names inside the facts can be tapped: people, then places with a card on any of the maps. A person's name also gets its Greek the first time.
  let WHO, RX;
  function prepare(E) {
    if (WHO) return; WHO = {}; for (const i in P().bio) for (const a of P().bio[i].al) WHO[a] = i;
    const places = [...new Set(Object.values(E.Y).flatMap(m => Object.keys(m.f)))].filter(n => !/^(Persian Empire|Storm|Fire)/.test(n));
    RX = new RegExp(`(^|[^\\p{L}])(${[...Object.keys(WHO), ...places].sort((a, b) => b.length - a.length).join('|')})(?!\\p{L})`, 'gu');
  }
  function where(E, n) { if (E.D.f[n]) return [E.D, n]; if (n === 'Salamis' && E.D.f['Salamis in Cyprus']) return [E.D, 'Salamis in Cyprus']; const m = Object.values(E.Y).find(m => m.f[n]); return m && [m, n]; }
  function rich(E, t, used, plain) {
    return E.esc(t).replace(RX, (x, pre, a) => {
      if (WHO[a]) { const i = WHO[a]; if (used.has(i)) return x; used.add(i); return `${pre}<button type="button" class="lk" data-who="${i}">${a}</button>${plain ? '' : sayTag(E, P().bio[i].g)}`; }
      const w = where(E, a); if (used.has(w[1])) return x; used.add(w[1]); return `${pre}<button type="button" class="lk" data-at="${E.esc(a)}">${a}</button>`;
    });
  }
  const sources = (E, s) => `<p class="src">Source${s.length > 1 ? 's' : ''}: ${s.map(x => `<a target="_blank" rel="noopener" href="${x[1]}">Wikipedia, “${E.esc(x[0])}”</a>`).join(' · ')}</p>`;
  function facts(E, f, n) {
    const u = new Set([n]); if (/^Fire at/.test(n)) u.add('Sardis');
    return `<p class="hook">${rich(E, f.h, u)}</p>${f.x.length ? `<ul>${f.x.map(x => `<li>${rich(E, x, u)}</li>`).join('')}</ul>` : ''}${f.w ? `<p class="why"><b>Why there?</b> ${rich(E, f.w, u)}</p>` : ''}${sources(E, f.s)}`;
  }
  const card = (E, n) => { const f = E.D.f[n]; return `<h2>${E.esc(n)}${sayTag(E, f.g)}</h2><p class="kind">${E.esc(f.k)}</p>${facts(E, f, n)}`; };

  // ---------- the box a tapped name opens ----------
  let box, back;
  function build(E, root) {
    // On a phone the map's buttons go in a strip under it, so they cover no towns.
    const strip = document.createElement('div'); strip.id = 'per-strip'; E.$('map').after(strip);
    const arrange = () => { if (!root.isConnected) return removeEventListener('resize', arrange); (innerWidth <= 760 ? strip : E.$('map')).append(E.$('vw'), root.querySelector('.zoom')); };
    arrange(); addEventListener('resize', arrange);
    prepare(E); box = document.createElement('div'); box.id = 'per-pop'; box.hidden = true; root.appendChild(box);
    root.addEventListener('click', e => { const b = e.target.closest('.lk'); if (b) b.dataset.who ? person(E, b.dataset.who) : place(E, b.dataset.at); else if (e.target === box) shut(); });
    root.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) shut(); });
  }
  function pop(h) {
    if (box.hidden) back = document.activeElement;
    box.innerHTML = `<div role="dialog" aria-modal="true" aria-labelledby="per-t">${h}<button type="button" class="p" id="per-x">Close</button></div>`; box.hidden = false;
    const x = document.getElementById('per-x'); x.onclick = shut; x.focus({ preventScroll: true });
  }
  function shut() { box.hidden = true; box.innerHTML = ''; if (back && back.isConnected) back.focus({ preventScroll: true }); }
  function person(E, i) {
    const p = P().bio[i], u = new Set([i]), e = E.esc;
    pop(`${p.img ? `<figure><img src="${p.img}" alt="${e(p.cap || p.n)}"><figcaption class="fine">${p.cap ? e(p.cap) + ' ' : ''}<a href="${p.file}" target="_blank" rel="noopener">${p.by === 'unknown' ? 'Image' : 'Image: ' + e(p.by)}, ${e(p.lic)}</a></figcaption></figure>` : ''}<h2 id="per-t">${e(p.n)}${sayTag(E, p.g)}</h2><p class="kind">${e(p.k)}</p><ul>${p.x.map(x => `<li>${rich(E, x, u, 1)}</li>`).join('')}</ul>${sources(E, [p.s])}`);
  }
  function place(E, a) { const [m, n] = where(E, a), f = m.f[n]; pop(`<h2 id="per-t">${E.esc(n)}${sayTag(E, f.g)}</h2><p class="kind">${E.esc(f.k)}${m === E.D ? '' : ` · from the ${m.when} map`}</p>${facts(E, f, n)}`); }

  // ---------- questions of its own ----------
  const isZ = (D, n) => D.z.some(z => z.n === n);
  function stories(E, u) {
    const [, y, n] = u.split(':'), D = E.Y[y], z = D.z.find(z => z.n === n), out = [];
    if (D.w[n]) out.push('why');
    if (D.s.indexOf(n) > 0) out.push('next');
    if (z && n !== 'Persian Empire' && z.p !== 'none') out.push('side');
    return out;
  }
  // Wrong answers come from what has been met on this map, if there is enough of it.
  function mates(E, n, ok) { const l = Object.keys(E.D.f).filter(m => m !== n && ok(m)), a = l.filter(m => E.st().s[`at:${E.yr}:${m}`]); return [...E.sh(a), ...E.sh(l.filter(m => !a.includes(m)))].slice(0, 3); }
  function story(E, kind, n) {
    const D = E.D, z = D.z.find(z => z.n === n), e = E.esc;
    if (kind === 'why') return { ask: e(D.w[n]), a: n, ch: E.sh([n, ...mates(E, n, m => !isZ(D, m))]) };
    if (kind === 'next') { const i = D.s.indexOf(n), b = D.s[i - 1]; return { ask: `What came next after ${e(the(b))}?`, a: n, sel: b, way: D.s.slice(0, i), ch: E.sh([n, ...mates(E, n, m => D.s.includes(m) && m !== b)]) }; }
    const used = new Set(D.z.flatMap(z => [z.p, z.p2])); if (D.f.Argos) used.add('out');
    return { ask: z.p2 ? `What did ${e(n)} do in the end?` : `Which side was ${e(the(n))} on?`, a: D.sides[z.p2 || z.p], sel: n, view: viewOf(E, z), ch: [...new Set(Object.keys(D.sides).filter(s => used.has(s)).map(s => D.sides[s]))] };
  }

  function legend(E) {
    const D = E.D, used = new Set(D.z.flatMap(z => [z.p, z.p2])), seen = new Set(), A = Object.values(D.a).flat(), any = (w, h) => A.some(a => a[0] === w && a[1] === h); if (D.f.Argos) used.add('out');
    const arrow = (c, sea) => `<svg viewBox="0 0 34 12" aria-hidden="true"><path d="M1 6H24" stroke="${c}" stroke-width="3" ${sea ? 'stroke-dasharray="5 4"' : ''}/><path d="M33 6L22 1V11Z" fill="${c}"/></svg>`;
    let o = ''; for (const s in D.sides) if (used.has(s) && !seen.has(D.sides[s])) { seen.add(D.sides[s]); o += `<span><i style="background:${Array.isArray(COL[s]) ? `repeating-linear-gradient(45deg,${COL[s][0]} 0 3px,${COL[s][1]} 3px 6px)` : COL[s]}"></i>${D.sides[s]}</span>`; }
    for (const [w, h, t] of [['p', 'l', 'Persians by land'], ['p', 's', 'Persians by sea'], ['g', 'l', 'Greeks by land'], ['g', 's', 'Greeks by sea']]) if (any(w, h)) o += `<span>${arrow(ARM[w], h === 's')}${t}</span>`;
    return `<p>${E.esc(D.intro)}</p><p>Tap a land, a town or a star to read about it.</p><p class="fine key">${o}<span><i style="background:#f3eddf"></i>Not covered here</span></p><p class="fine">Borders and routes are approximate. Coasts are from Natural Earth; places are where Wikipedia puts them.</p>`;
  }
  // The land of a tap that has no card: its city's, or nothing.
  const fix = (E, h) => { if (!h || h === 'sea' || h === 'land') return h; const n = E.D.f[h.n] ? h.n : owner(E.D, h); return n && E.D.f[n] ? { n } : 'land'; };

  window.Persia = StoryMaps({
    key: 'persia', global: 'PERSIA', file: 'data/persia.js', first: -499, name: 'The Persian Wars', alt: 'Map of Greece and the Aegean', all: 'All five maps',
    blurb: 'Fifty years of war between Persia and the Greek cities, 499–449 BC, on five maps. Each round tells a little more of the story, and older places come back just as you’re about to forget them.',
    col: COL, land: () => ({ land: window.GEOS.grc.f['gr-land'].d, context: '', lakes: '' }),
    build, draw, card, shown, viewOf, stories, story, the, listed, fix,
    path: D => D.c.flatMap(c => c[2]),
    also: (E, n) => (E.D.a[n] || []).map(a => a[2].slice(1).split(/[,C]/).slice(0, 2).map(Number)),
    label: (y, D) => D.when, choice: D => `${D.title}, ${D.when}`, which: 'Which part of the war is this?',
    also2: { 'Persian Empire': ['Persia', 'Achaemenid Empire'], 'Sparta’s land': ['Sparta', 'Laconia', 'Lacedaemon'], 'Salamis in Cyprus': ['Salamis'], 'Isthmus of Corinth': ['Isthmus', 'Corinth'], 'Cithaeron': ['Mount Cithaeron'], 'Mount Parthenion': ['Parthenion', 'Parthenium'], 'Cape Sounion': ['Sounion', 'Sunium'], 'Aegean Sea': ['Aegean'], 'Vale of Tempe': ['Tempe'], 'Corcyra': ['Corfu'], 'Byzantium': ['Byzantion'], 'Eurymedon River': ['Eurymedon'], 'Asopus River': ['Asopus'], 'Kition': ['Citium'], 'Karystos': ['Carystus'] },
    intro: E => `<p class="eyebrow">New map · ${E.D.when}</p><h1>${E.esc(E.D.title)}</h1><p class="hook">${E.esc(E.D.intro)}</p>`,
    yearCard: E => `<h2>${E.esc(E.D.title)}</h2><p class="kind">${E.D.when}</p><p>${E.esc(E.D.intro)}</p>`,
    // Above a new card: where the story has got to, in full when a new part of it begins.
    head: (E, n, old) => { const i = E.D.c.findIndex(c => c[2].includes(n)), c = E.D.c[i]; return `<p class="eyebrow">${old ? 'Back again' : 'New'} · ${E.esc(/\d/.test(c[0]) ? c[0] : `${c[0]}, ${E.D.when}`)}</p>${c[2][0] === n ? `<p class="part">${E.esc(c[1])}</p>` : ''}`; },
    sayAs: (E, n) => sayTag(E, E.D.f[n].g),
    title: a => a.d ? 'What is this land?' : listed(a) ? 'What is at the red ring?' : 'What is this place?',
    like: (E, a) => mates(E, a.n, m => isZ(E.D, m) === !!a.d).map(n => E.by(n)),
    right: (E, got) => { const s = story(E, E.q.k, E.q.n); return `Not ${E.q.k === 'side' ? `“${E.esc(got)}”. Answer: ${E.esc(s.a)}` : `${E.esc(the(got))}. It’s ${E.esc(the(s.a))}`}.`; },
    row: D => `<b class="two">${E0(D.title)}<small>${D.when}</small></b>`, heading: E => `<h1>${E.esc(E.D.title)}</h1><p class="kind">${E.D.when}</p>`, key2: legend,
  });
  function E0(t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
})();
