// History maps: each continent's eras, learned like ordinary geography. An era's map (historical-basemaps borders,
// data/hist/<region>-<date>.js) shows its big states in color; peoples and small states are pale and never asked.
// You meet a few places at a time, then find them ("Find the Ottoman Empire") and name them ("Which empire is this?").
// The eras and places: data/hist-eras.js (made by man-places-factcheck/scripts/generas.py). Cards: data/hist-cards.js.
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const MASTER_DAYS = 3, KEEP = 90 * 864e5;
  let C = null, map = null, group = null, nodes = [], cur = null, round = null;
  const loading = {};
  const ERAS = () => window.HIST_ERAS || {};
  const version = () => (document.querySelector('script[src*="js/app.js"]').src.split('?')[1]) || '';
  function script(src) {
    if (loading[src]) return loading[src];
    return (loading[src] = new Promise((ok, fail) => {
      const s = document.createElement('script');
      s.src = src + (version() ? '?' + version() : '');
      s.onload = ok; s.onerror = () => { delete loading[src]; fail(); };
      document.head.appendChild(s);
    }));
  }
  const REG_NAME = { na: 'North America', sa: 'South America', eu: 'Europe', af: 'Africa', as: 'Asia', oc: 'Oceania', grc: 'Ancient Greece' };
  const erasOf = reg => (ERAS()[reg] || []).filter(e => (e.units || []).length);
  const has = reg => erasOf(reg).length > 0;
  const eraById = id => { for (const r in ERAS()) for (const e of ERAS()[r]) if (e.id === id) return Object.assign(e, { reg: r }); return null; };
  const label = e => e.y < 0 ? `${(-e.y).toLocaleString('en-US')} BCE` : e.y < 1000 ? `${e.y} CE` : String(e.y);
  const eraName = e => `${label(e)}: ${e.title}`;
  const theOf = n => /^The /.test(n) ? '' : /(Empire|Kingdom|Republic|Union|Commonwealth|States|Caliphate|Sultanate|Khanate|Confederacy|Confederation|Shogunate|Horde|Order|Raj|dynasty|Khaganate|Territory|Colony|League|city-states|Etruscans)$|^(Kingdom|Grand|Duchy|Principality|Republic|Holy|Empire|Viceroyalty|Union|Province|Colony)\b/.test(n) && !/^(Japan|Korea)$/.test(n) ? 'the ' : '';
  // The word in "Which ___ is this?"
  const kindOf = (u, e) => /Empire$|Khaganate$/.test(u.n) ? 'empire' : /^Kingdom|Kingdom$/.test(u.n) ? 'kingdom' : /Caliphate$/.test(u.n) ? 'caliphate'
    : /Khanate$|Horde$/.test(u.n) ? 'khanate' : /Sultanate$/.test(u.n) ? 'sultanate' : /dynasty$/.test(u.n) ? 'Chinese dynasty' : /^Viceroyalty/.test(u.n) ? 'viceroyalty'
    : /League$/.test(u.n) ? 'alliance' : e.y >= 1800 ? 'country or colony' : 'state';

  // ---------- progress ----------
  const skillsOf = () => C.kid() ? ['where'] : ['where', 'name'];
  const cardKey = (uid, sk) => uid + '|' + sk;
  const isMastered = c => !!(c && (c.days || []).length >= MASTER_DAYS && c.ok && Date.now() - c.ok < KEEP);
  const unitMastered = (p, uid) => skillsOf().every(sk => isMastered(p.cards[cardKey(uid, sk)]));
  const unitsIn = tid => {
    const m = /^he-(.+)$/.exec(tid || ''); if (!m) return [];
    if (REG_NAME[m[1]]) return erasOf(m[1]).flatMap(e => e.units.map(u => u.id));
    const e = eraById(m[1]); return e ? (e.units || []).map(u => u.id) : [];
  };
  function status(p, tid) {
    const ids = unitsIn(tid), done = ids.filter(id => unitMastered(p, id)).length;
    return { total: ids.length, done, star: ids.length > 0 && done === ids.length };
  }
  function checkStar(p, e) {
    const won = [];
    for (const [tid, name] of [['he-' + e.id, `${REG_NAME[e.reg]}, ${eraName(e)}`], ['he-' + e.reg, `History maps: ${REG_NAME[e.reg]}`]])
      if (status(p, tid).star && !p.stars[tid]) { p.stars[tid] = { at: Date.now() }; won.push(name); }
    return won;
  }
  const isUnit = id => /^(na|sa|eu|af|as|oc)-(bc)?\d+-/.test(id) && !!findUnit(id);
  function findUnit(uid) { for (const r in ERAS()) for (const e of ERAS()[r]) for (const u of e.units || []) if (u.id === uid) return u; return null; }
  function dueCount(p, now = Date.now()) {
    return Object.entries(p.cards).filter(([k, c]) => c.due <= now && isUnit(k.split('|')[0])).length;
  }

  // ---------- the era's map ----------
  // The U.S. eras use the U.S. history map's outlines on their date (data/history.js), named "who:type:name".
  function usShapes(e) {
    return History.regionsAt(e.us).map(r => ({ n: `${r.who}:${r.type || 'claim'}:${r.name}`, d: r.d, b: r.b, c: r.c, a: (r.b[2] - r.b[0]) * (r.b[3] - r.b[1]) * 0.6, k: 0 }));
  }
  const matches = (pat, n) => pat === n || (pat.endsWith('*') && n.startsWith(pat.slice(0, -1)));
  function load(e) {
    if (e.us) return History.load();
    return window.HISTW && window.HISTW[e.reg + '|' + e.snap] ? Promise.resolve() : script(`data/hist/${e.reg}-${e.snap}.js`); }
  function ensureLayer() {
    const id = 'histclip-' + map.region;
    if (group && group.isConnected && group.dataset.clip === id) return;
    const defs = map.svg.querySelector('defs');
    if (!map.svg.querySelector('#' + id)) {
      const clip = document.createElementNS(NS, 'clipPath'); clip.id = id;
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', Object.values(GEO.f).filter(f => f.k === 'country').map(f => f.d).join('') + (GEO.hist || ''));
      clip.appendChild(p); defs.appendChild(clip);
    }
    // Asked places are cut to land, any continent's (their borders are rough and run out to sea).
    const all = 'histall-' + map.region;
    if (!map.svg.querySelector('#' + all)) {
      const clip = document.createElementNS(NS, 'clipPath'); clip.id = all;
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', Object.values(GEO.f).filter(f => f.k === 'country').map(f => f.d).join('') + (GEO.context || '') + (GEO.hist || ''));
      clip.appendChild(p); defs.appendChild(clip);
    }
    if (group) group.remove();
    // The pale background is cut to this continent; the asked places show whole (the Ottomans' Anatolia on Europe's map).
    group = document.createElementNS(NS, 'g');
    group.setAttribute('class', 'layer-hist');
    group.dataset.clip = id;
    group.dataset.all = all;
    map.layers.land.after(group);
  }
  // Paints the era: asked places in color (one color per place), everything else pale.
  function paint(e) {
    cur = e;
    ensureLayer();
    map.setLayerMode('history');
    map.svg.querySelectorAll('g.layer-hist').forEach(g => { g.style.display = g === group ? '' : 'none'; });
    const shapes = e.us ? usShapes(e) : window.HISTW[e.reg + '|' + e.snap] || [];
    const byName = {};
    for (const s of shapes) { const u = e.units.find(u => u.m.some(m => matches(m, s.n))); if (u) byName[s.n] = u; }
    for (const u of e.units) { u._s = []; if (e.us) u._k = e.units.indexOf(u) % 12; }
    group.innerHTML = '';
    const back = document.createElementNS(NS, 'g'); back.setAttribute('clip-path', `url(#${group.dataset.clip})`); group.appendChild(back);
    const front = document.createElementNS(NS, 'g'); front.setAttribute('clip-path', `url(#${group.dataset.all})`); group.appendChild(front);
    const asked = shapes.filter(s => byName[s.n]), rest = shapes.filter(s => !byName[s.n]);
    nodes = [...rest, ...asked].map(s => {
      const u = byName[s.n];
      if (u) { u._s.push(s); if (u._k == null) u._k = s.k || 0; }
      const n = document.createElementNS(NS, 'path');
      n.setAttribute('d', s.d);
      n.setAttribute('class', u ? 'hr anc-state hk' + u._k : 'hr anc-people');
      n._u = u || null;
      (u ? front : back).appendChild(n);
      return n;
    });
    map.layers.hl.innerHTML = '';
  }
  const boxOf = u => { const bs = u._s.map(s => s.b); return [Math.min(...bs.map(b => b[0])), Math.min(...bs.map(b => b[1])), Math.max(...bs.map(b => b[2])), Math.max(...bs.map(b => b[3]))]; };
  const clipBox = b => [Math.max(0, b[0]), Math.max(0, b[1]), Math.min(map.W, b[2]), Math.min(map.H, b[3])];
  const eraBox = e => { const bs = e.units.filter(u => u._s.length).map(u => clipBox(boxOf(u))); return [Math.min(...bs.map(b => b[0])), Math.min(...bs.map(b => b[1])), Math.max(...bs.map(b => b[2])), Math.max(...bs.map(b => b[3]))]; };
  function fitAround(u) {
    const b = clipBox(boxOf(u)), E = eraBox(cur);
    const f = cur.reg === 'grc' ? 0.2 : 0.45;   // Greece's leagues are small beside Persia
    const w = Math.max(b[2] - b[0], (E[2] - E[0]) * f), h = Math.max(b[3] - b[1], (E[3] - E[1]) * f);
    const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
    map.fit([cx - w * 0.75, cy - h * 0.75, cx + w * 0.75, cy + h * 0.75], 30);
  }
  // A label at the middle of a place's biggest piece on this continent.
  function labelFor(u, big) {
    const on = u._s.filter(x => x.c[0] >= 0 && x.c[0] <= map.W && x.c[1] >= 0 && x.c[1] <= map.H);
    let s = on.slice().sort((a, b) => b.a - a.a)[0];
    if (!s) return null;
    // A place in many pieces (the Union's states) is named at their middle when that falls on one of them.
    if (on.length > 2) {
      const A = on.reduce((t, x) => t + x.a, 0), x = on.reduce((t, p) => t + p.c[0] * p.a, 0) / A, y = on.reduce((t, p) => t + p.c[1] * p.a, 0) / A;
      const pt = new DOMPoint(x, y);
      if (nodes.some(n => n._u === u && n.isPointInFill(pt))) s = { c: [x, y], a: A, b: boxOf(u) };
    }
    const w = s.b[2] - s.b[0], h = s.b[3] - s.b[1];
    return { x: s.c[0], y: s.c[1], text: u.n, size: big ? 16 : 13, cls: 'country hist' + (big ? ' answer' : ''), rank: big ? -1e9 : -s.a, fitW: w * 1.5, fitH: h, small: !big, always: big || s.a > 4000 };
  }
  const allLabels = e => e.units.map(u => labelFor(u)).filter(Boolean);
  function mark(u, cls) {
    for (const s of u._s) { const n = document.createElementNS(NS, 'path'); n.setAttribute('d', s.d); n.setAttribute('class', cls); n.setAttribute('clip-path', `url(#histall-${map.region})`); map.layers.hl.appendChild(n); }
  }
  function hitUnit(mx, my) {
    const pt = new DOMPoint(mx, my);
    for (let i = nodes.length - 1; i >= 0; i--) if (nodes[i]._u && nodes[i].isPointInFill(pt)) return nodes[i]._u;
    return null;
  }
  function stage(e) {
    if (map.region !== e.reg) C.useRegion(e.reg); // each continent's era maps are drawn in that continent's frame
    map.clearMarks(); map.setCities([]); map.setFocus(''); map.setLabels([]);
    return Promise.all([load(e), script('data/hist-cards.js')]).then(() => paint(e));
  }

  // ---------- cards ----------
  const wikiUrl = t => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_')).replace(/%2F/g, '/');
  const sources = list => list.length ? `<p class="fine src">Source${list.length > 1 ? 's' : ''}: ${list.map(t => `<a href="${wikiUrl(t)}" target="_blank" rel="noopener">Wikipedia, “${C.esc(t)}”</a>`).join(' · ')} · borders from <a href="https://github.com/aourednik/historical-basemaps" target="_blank" rel="noopener">historical-basemaps</a> (approximate)</p>` : '';
  // The checked history card for this place, when its dates take in the era (cards are keyed by the map's name).
  function histCard(u, e) {
    const c = (window.HIST_CARDS || {})[u.m[0]];
    if (!c || !c.src || !c.src.length) return null;
    const ys = [...(c.sub || '').matchAll(/(\d{1,4})\s*(BCE|BC)?/g)].map(m => m[2] ? -+m[1] : +m[1]).filter(y => y > 30 || y < 0);
    if (ys.length >= 2 && (e.y < Math.min(...ys) - 25 || e.y > Math.max(...ys) + 25)) return null;
    return c;
  }
  function cardHTML(u, e) {
    const c = histCard(u, e), used = new Set(), title = C.sayText(u.n, e.reg, used);
    const src = [...new Set([...(c ? c.src : []), ...u.src])];
    const facts = (u.facts || (c && c.facts) || []).filter(f => f[0] !== 'where' || !C.kid()).slice(0, C.kid() ? 1 : 3).map(f => `<p>${C.sayText(f[1], e.reg, used)}</p>`).join('');
    return `<article class="card"><h2 class="place">${title}</h2><p class="sub">${c && c.sub ? C.esc(c.sub) + ' · ' : ''}Map of ${C.esc(label(e))}</p>${facts}${sources(src)}</article>`;
  }

  // ---------- topic screens ----------
  const bar = (st) => `<span class="tmeta">${st.star ? '<span class="star">★</span>' : ''}<span class="bar"><span style="width:${Math.round(100 * st.done / Math.max(1, st.total))}%"></span></span><span class="count">${st.done}/${st.total}</span></span>`;
  function topic(reg) {
    const p = C.player();
    C.setScreen('topics');
    C.show(`<p class="hint">Loading…</p>`);
    const list = erasOf(reg);
    C.show(`<div class="crumbs"><button class="link" id="he-up">‹ Topics</button></div>
      <h1 class="screen-title">History maps: ${C.esc(REG_NAME[reg])}</h1>
      <p class="fine">Learn who held the land, one era at a time: find each state on that era’s map and learn its name. Pale areas are peoples and small states, shown but not asked.</p>
      <ul class="topics">${list.map(e => `<li><button class="topic" data-era="${e.id}"><span class="tname">${C.esc(eraName(e))}</span>${bar(status(p, 'he-' + e.id))}</button></li>`).join('')}</ul>`);
    document.getElementById('he-up').onclick = C.topics;
    C.panel().querySelectorAll('[data-era]').forEach(b => b.onclick = () => era(b.dataset.era));
    stage(list[0]).then(() => { map.fitAll(true); map.setLabels(allLabels(list[0])); });
  }
  function era(id) {
    const e = eraById(id), p = C.player();
    C.setScreen('topics');
    C.show(`<p class="hint">Loading the map…</p>`);
    stage(e).then(() => {
      const st = status(p, 'he-' + id);
      C.show(`<div class="crumbs"><button class="link" id="he-up">‹ History maps: ${C.esc(REG_NAME[e.reg])}</button></div>
        <h1 class="screen-title">${C.esc(eraName(e))}</h1>
        <p class="fine">${st.done} of ${st.total} mastered.</p>
        <div class="row"><button class="btn primary" id="he-go">Practice this</button></div>
        <ul class="itemlist">${e.units.map(u => `<li class="${unitMastered(p, u.id) ? 'm' : p.cards[cardKey(u.id, 'where')] ? 's' : ''}">${C.esc(u.n)}</li>`).join('')}</ul>`);
      document.getElementById('he-up').onclick = () => topic(e.reg);
      document.getElementById('he-go').onclick = () => start(id);
      map.fit(eraBox(e), 20);
      map.setLabels(allLabels(e));
    });
  }

  // ---------- a round ----------
  function start(id) {
    const e = eraById(id), p = C.player(), now = Date.now();
    stage(e).then(() => {
      const units = e.units.filter(u => u._s.length);
      const keys = units.flatMap(u => skillsOf().map(sk => cardKey(u.id, sk)));
      const size = C.age() < 8 ? 8 : C.age() < 12 ? 12 : 16;
      const due = keys.filter(k => p.cards[k] && p.cards[k].due <= now).sort((a, b) => SRS.R(p.cards[a], now) - SRS.R(p.cards[b], now)).slice(0, size);
      const fresh = units.filter(u => !p.cards[cardKey(u.id, 'where')]);
      // New places: 2 for little kids, else 4; fewer when reviews are piling up, none when they fill the round.
      const nNew = due.length >= size - 2 ? 0 : Math.min(fresh.length, (C.age() < 8 ? 2 : 4) - (due.length > size / 2 ? 2 : 0));
      // New places: each is asked after the next one has been met (meet A, meet B, ask A, meet C, ask B…).
      const news = [];
      let pending = [];
      for (const u of fresh.slice(0, Math.max(0, nNew))) {
        news.push({ t: 'intro', u: u.id }, ...pending);
        pending = skillsOf().map(sk => ({ t: 'q', key: cardKey(u.id, sk), first: true }));
      }
      news.push(...pending);
      // Reviews are mixed in between.
      const steps = [];
      const rev = due.map(k => ({ t: 'q', key: k }));
      while (news.length || rev.length) { if (news.length) steps.push(news.shift()); if (rev.length && (!news.length || steps.length % 2)) steps.push(rev.shift()); }
      // Nothing new and nothing due: review what's known, the weakest first.
      if (!steps.length) C.shuffle(keys.filter(k => p.cards[k])).slice(0, size).forEach(k => steps.push({ t: 'q', key: k }));
      if (!steps.length) return era(id);
      round = { e, steps, i: 0, right: 0, wrong: 0, misses: [] };
      C.setScreen('quiz');
      if (C.kid()) {
        C.show(`${C.mapotaurSays(`This is the world in ${label(e)}. Borders move, like rivers in flood. Let us learn where they stood.`)}<button class="btn primary big" id="begin">Begin</button>`);
        document.getElementById('begin').onclick = step;
      } else step();
    });
  }
  const top = () => `<div class="qtop"><div class="progress"><div style="width:${(100 * round.i / round.steps.length).toFixed(1)}%"></div></div><button class="leave" data-leave type="button" aria-label="Leave this round">✕ Leave</button></div>`;
  const unitOf = id => round.e.units.find(u => u.id === id);
  const asking = () => !!document.getElementById('he-ask');
  function step() {
    if (!round) return;
    if (round.i >= round.steps.length) return end();
    const s = round.steps[round.i];
    map.layers.hl.innerHTML = ''; map.setLabels([]); map.onTap = null;
    if (s.t === 'intro') return intro(unitOf(s.u));
    const [uid, sk] = s.key.split('|');
    const u = unitOf(uid);
    if (!u) { round.i++; return step(); }
    s.t0 = Date.now();
    sk === 'where' ? askWhere(s, u) : askName(s, u);
  }
  function intro(u) {
    const e = round.e;
    mark(u, 'h-sel');
    fitAround(u);
    map.setLabels([labelFor(u, true)].filter(Boolean));
    C.show(`${top()}<p class="eyebrow">${C.esc(REG_NAME[e.reg])} · ${C.esc(eraName(e))}</p><p class="prompt">Meet ${theOf(u.n)}<b>${C.esc(u.n)}</b></p>${cardHTML(u, e)}<button class="btn primary big" id="next">Got it</button>`);
    document.getElementById('next').onclick = () => { round.i++; step(); };
  }
  function askWhere(s, u) {
    const e = round.e;
    map.fit(eraBox(e), 20);
    C.show(`${top()}<p class="eyebrow">${C.esc(eraName(e))}</p><p class="prompt" id="he-ask">Find ${theOf(u.n)}<b>${C.esc(u.n)}</b></p><p class="hint">Tap it on the map of ${C.esc(label(e))}. Pinch to zoom.</p>`);
    map.onTap = (mx, my) => {
      if (!asking()) return;
      const hit = hitUnit(mx, my);
      if (!hit) return; // a pale area or the sea: no penalty
      map.onTap = null;
      const ok = hit === u;
      grade(s, ok, u);
      mark(u, ok ? 'h-ok' : 'h-mark');
      if (!ok) mark(hit, 'h-wrong');
      map.setLabels([labelFor(u, true), ok ? null : labelFor(hit)].filter(Boolean));
      answer(ok, ok ? '' : `That’s ${theOf(hit.n)}${C.esc(hit.n)}. ${C.esc(cap(theOf(u.n)))}${C.esc(u.n)} is outlined.`, u);
    };
  }
  const cap = t => t ? t[0].toUpperCase() + t.slice(1) : t;
  function askName(s, u) {
    const e = round.e;
    mark(u, 'h-mark');
    fitAround(u);
    const d = o => { const a = boxOf(o), b = boxOf(u); return Math.hypot((a[0] + a[2]) / 2 - (b[0] + b[2]) / 2, (a[1] + a[3]) / 2 - (b[1] + b[3]) / 2); };
    const others = e.units.filter(o => o !== u && o.n !== u.n && o._s.length).sort((a, b) => d(a) - d(b)).slice(0, 6);
    const opts = C.shuffle([u, ...C.shuffle(others).slice(0, 3)]);
    C.show(`${top()}<p class="eyebrow">${C.esc(eraName(e))}</p><p class="prompt" id="he-ask">Which ${kindOf(u, e)} is this?</p>
      <div class="choices">${opts.map(o => `<button class="choice" data-v="${C.esc(o.id)}">${C.esc(o.n)}</button>`).join('')}</div>`);
    C.panel().querySelectorAll('.choice').forEach(b => b.onclick = () => {
      C.panel().querySelectorAll('.choice').forEach(x => x.disabled = true);
      const ok = b.dataset.v === u.id;
      b.classList.add(ok ? 'ok' : 'no');
      if (!ok) C.panel().querySelector(`.choice[data-v="${CSS.escape(u.id)}"]`).classList.add('ok');
      grade(s, ok, u);
      setTimeout(() => {
        map.layers.hl.innerHTML = ''; mark(u, ok ? 'h-ok' : 'h-mark');
        map.setLabels([labelFor(u, true)].filter(Boolean));
        answer(ok, ok ? '' : `This is ${theOf(u.n)}<b>${C.esc(u.n)}</b>.`, u, !ok && !C.kid());
      }, ok ? 350 : 900);
    });
  }
  function grade(s, ok, u) {
    const p = C.player();
    const secs = (Date.now() - s.t0) / 1000;
    SRS.practiced(p, map.region);
    p.cards[s.key] = SRS.review(p.cards[s.key] || {}, !ok ? 1 : secs < 8 ? 4 : 3);
    p.history = (p.history || []).concat({ day: SRS.dayKey(), id: s.key, ok }).slice(-400);
    SRS.touch(p);
    ok ? round.right++ : round.wrong++;
    if (!ok) { round.misses.push(u.n); if (!s.retry) round.steps.splice(Math.min(round.steps.length, round.i + 4), 0, { t: 'q', key: s.key, retry: true }); }
  }
  // type: after a wrong name, the right one is typed before moving on, as on the modern maps.
  function answer(ok, note, u, type) {
    const v = ok ? `<p class="verdict ok">${C.pickLine(C.kid() ? ['Yes!', 'That’s it!', 'Right!'] : ['Right.', 'Correct.', 'Yes.'])}</p>` : `<p class="verdict no">${note}</p>`;
    const copy = type ? `<form class="typed copy" autocomplete="off"><label for="copy">Type it to remember it:</label><input id="copy" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="${C.esc(u.n)}"><button class="btn primary">Check</button></form>` : '';
    C.show(`${top()}${v}${copy}${ok ? '' : cardHTML(u, round.e)}<button class="btn primary big" id="next"${type ? ' hidden' : ''}>Next</button>`);
    if (type) {
      const f = C.panel().querySelector('form.copy'), inp = f.querySelector('input'), nx = document.getElementById('next');
      setTimeout(() => inp.isConnected && inp.focus(), 50);
      f.onsubmit = e => { e.preventDefault(); if (C.matchNames(inp.value.trim(), [u.n], []).ok) { f.innerHTML = `<p class="verdict ok">${C.esc(u.n)} ✓</p>`; nx.hidden = false; nx.focus(); } else inp.select(); };
    }
    document.getElementById('next').onclick = () => { round.i++; step(); };
  }
  function end() {
    const r = round, p = C.player();
    const won = checkStar(p, r.e);
    SRS.touch(p);
    map.onTap = null; map.layers.hl.innerHTML = '';
    map.fit(eraBox(r.e), 20); map.setLabels(allLabels(r.e));
    const total = r.right + r.wrong;
    C.show(`${C.kid() ? C.mapotaurSays(r.right / Math.max(1, total) > .8 ? 'You walked that old map like you were born on it.' : 'Old borders are slippery. They will come back, and we will catch them.') : ''}
      <h1 class="screen-title">${C.kid() ? 'Round done' : 'Done'}</h1>
      <p class="score"><b>${r.right}</b> of ${total} right</p>
      ${won.length ? C.starHTML(won) : ''}
      ${r.misses.length ? `<p class="fine">Coming back soon: ${[...new Set(r.misses)].map(C.esc).join(', ')}</p>` : ''}
      <div class="row"><button class="btn primary" id="he-again">Back to ${C.esc(label(r.e))}</button><button class="btn" id="he-home">Home</button></div>`);
    document.getElementById('he-again').onclick = () => era(r.e.id);
    document.getElementById('he-home').onclick = C.home;
    round = null;
  }

  window.HistEras = { init: c => { C = c; map = c.map; }, has, topic, era, status: (p, tid) => status(p, tid), dueCount, regName: r => REG_NAME[r] };
})();
