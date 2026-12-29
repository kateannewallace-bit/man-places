// History: a year slider over "How the U.S. grew", and questions about it.
// Claims outside the U.S. are painted first; the U.S. (Newberry Library boundaries) is painted on top,
// so no polygon arithmetic is needed. data/history.js is loaded the first time history is opened.
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const WHO = window.HIST_WHO, CLAIMS = window.HIST_CLAIMS, STOPS = window.HIST_STOPS, OTHER = window.HIST_OTHER;
  const ITEMS = window.HIST_ITEMS, PATH = window.HIST_PATH;
  const FIRST = 1607, LAST = 1959;
  const TOPIC_ID = 'hist-us';
  let C = null;          // the app's helpers, from init()
  let map = null, group = null, regions = [], nodes = [];
  let state = { year: 1803, sel: null };
  let round = null;

  // ---------- data ----------
  let loading = null;
  function load() {
    if (window.HIST) return Promise.resolve();
    if (loading) return loading;
    const v = (document.querySelector('script[src*="js/app.js"]').src.split('?')[1]) || '';
    loading = new Promise((ok, fail) => {
      const s = document.createElement('script');
      s.src = 'data/history.js' + (v ? '?' + v : '');
      s.onload = ok; s.onerror = fail;
      document.head.appendChild(s);
    });
    return loading;
  }
  const shapes = spec => [].concat(spec);
  function shapeD(spec) {
    return shapes(spec).map(s => {
      const [kind, id] = s.split(':');
      if (kind === 'nb') return HIST.recs[id].d;
      if (kind === 'geo') return GEO.f[id].d;
      return HIST.boxes[id].d;
    }).join('');
  }
  function shapeInfo(spec) {
    const parts = shapes(spec).map(s => {
      const [kind, id] = s.split(':');
      return kind === 'nb' ? HIST.recs[id] : kind === 'geo' ? GEO.f[id] : HIST.boxes[id];
    });
    const b = [Math.min(...parts.map(p => p.b[0])), Math.min(...parts.map(p => p.b[1])), Math.max(...parts.map(p => p.b[2])), Math.max(...parts.map(p => p.b[3]))];
    return { b, c: parts[0].c };
  }
  const NICE = { 'Unorg. Fed. Terr.': 'Unorganized territory', 'Dist. of Louisiana': 'District of Louisiana', 'Mississippi Terr.': 'Mississippi Territory',
    'Florida Unorg. FT': 'Florida', 'Oregon Unorg. FT': 'Oregon', 'Erie Tri. Unorg. FT': 'Erie Triangle', 'Uncert. Bound. Area': 'Disputed border',
    'Wisc. Terr. De Facto': 'Former Wisconsin Territory', 'Hawaii Annexation': 'Hawaii' };
  const nice = n => NICE[n] || n;
  const TYPE = { state: 'State', terr: 'Territory', unorg: 'Unorganized territory', dc: 'Federal district', other: '' };

  // Everything on the map on a date, bottom to top.
  function regionsAt(date) {
    const out = [];
    for (const c of CLAIMS) if (c.from <= date && date <= c.to)
      out.push({ spec: c.shape, d: shapeD(c.shape), who: c.who, name: c.name, note: c.note, from: c.from, to: c.to, colony: !!c.colony, ...shapeInfo(c.shape) });
    for (const id in HIST.recs) {
      const r = HIST.recs[id];
      if (r.s > date || date > r.e) continue;
      let who = 'us';
      // Confederate states, from the day each seceded to the spring of 1865.
      const csa = (window.HIST_CSA || {})[r.n];
      if (r.t === 'state' && csa && csa <= date && date <= window.HIST_CSA_END) who = 'csa';
      if (r.t === 'other') {
        if (!(id in OTHER) || !OTHER[id]) continue;
        who = OTHER[id](date);
      }
      out.push({ spec: 'nb:' + id, rec: +id, d: r.d, who, type: r.t, name: nice(r.n), note: r.ch, from: r.s, to: r.e, b: r.b, c: r.c });
    }
    return out;
  }
  const yearOf = d => Math.floor(d / 10000);
  const fmtDate = d => {
    if (d >= 99990000) return 'today';
    const y = yearOf(d), m = Math.floor(d / 100) % 100, day = d % 100;
    const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return m && day ? `${M[m - 1]} ${day}, ${y}` : String(y);
  };
  const span = r => r.to >= 99990000 ? `since ${yearOf(r.from)}` : `${yearOf(r.from)}–${yearOf(r.to)}`;

  // ---------- painting ----------
  function ensureLayer() {
    if (group && group.isConnected) return;
    const svg = map.svg;
    const defs = svg.querySelector('defs');
    if (svg.querySelector('#landclip')) {
      // The map was redrawn (back from another continent): only the layer needs making again.
      group = document.createElementNS(NS, 'g');
      group.setAttribute('class', 'layer-hist');
      group.setAttribute('clip-path', 'url(#landclip)');
      map.layers.land.after(group);
      return;
    }
    const clip = document.createElementNS(NS, 'clipPath'); clip.id = 'landclip';
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', GEO.context + Object.values(GEO.f).filter(f => f.k === 'country').map(f => f.d).join(''));
    clip.appendChild(p); defs.appendChild(clip);
    // Stripes for land two countries shared, hatching for land in dispute.
    defs.insertAdjacentHTML('beforeend', `
      <pattern id="pat-shared" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" class="h-sh-a"/><rect width="3" height="6" class="h-sh-b"/></pattern>
      <pattern id="pat-contested" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="5" height="5" class="h-ct-a"/><rect width="1.2" height="5" class="h-ct-b"/></pattern>`);
    group = document.createElementNS(NS, 'g');
    group.setAttribute('class', 'layer-hist');
    group.setAttribute('clip-path', 'url(#landclip)');
    map.layers.land.after(group);
  }
  function paint(date) {
    ensureLayer();
    map.setLayerMode('history');
    regions = regionsAt(date);
    // The world and U.S. history views each have a layer; only this one shows.
    map.svg.querySelectorAll('g.layer-hist').forEach(g => { g.style.display = g === group ? '' : 'none'; });
    group.innerHTML = '';
    nodes = regions.map((r, i) => {
      const n = document.createElementNS(NS, 'path');
      n.setAttribute('d', r.d);
      n.setAttribute('class', `hr h-${r.who}${r.type ? ' h-t-' + r.type : ''}`);
      n.dataset.i = i;
      group.appendChild(n);
      return n;
    });
  }
  function labels(opt = {}) {
    const L = [];
    // One label per country, on its biggest area; named areas (Oregon Country, Texas) keep their own.
    const biggest = {};
    for (const r of regions) { const a = (r.b[2] - r.b[0]) * (r.b[3] - r.b[1]); if (!biggest[r.who] || biggest[r.who].a < a) biggest[r.who] = { r, a }; }
    for (const r of regions) {
      if (!r.colony && r.who !== 'us' && r.who !== 'csa' && ['britain', 'canada', 'spain', 'france', 'mexico', 'russia', 'england', 'netherlands', 'sweden'].includes(r.who) && biggest[r.who].r !== r) continue;
      const w = r.b[2] - r.b[0], a = w * (r.b[3] - r.b[1]);
      if (r.who === 'us' || r.who === 'csa' || r.colony) {
        if (opt.claimsOnly) continue;
        L.push({ x: r.c[0], y: r.c[1], text: r.name, size: 11.5, cls: 'state hist', rank: 1e6 - a, fitW: w, minZ: a > 3000 ? 0 : 1.4 });
      } else L.push({ x: r.c[0], y: r.c[1], text: WHO[r.who] && r.who !== 'contested' && r.who !== 'disputed' && r.who !== 'shared' && r.who !== 'indep' ? WHO[r.who] : r.name, size: 13, cls: 'country hist', rank: -a, fitW: w * 1.6, always: a > 2500 });
    }
    return L;
  }
  function hit(mx, my) {
    const pt = new DOMPoint(mx, my);
    for (let i = nodes.length - 1; i >= 0; i--) if (nodes[i].isPointInFill(pt)) return i;
    return -1;
  }
  function markSpec(spec, cls = 'h-mark') {
    map.layers.hl.innerHTML = '';
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', shapeD(spec));
    p.setAttribute('class', cls);
    map.layers.hl.appendChild(p);
  }
  // A dot for a spot (Jamestown), the same size on screen at any zoom (CSS sizes it from --k).
  function markPt(pt, cls) {
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', pt[0]); c.setAttribute('cy', pt[1]); c.setAttribute('r', 5 / map.k);
    c.setAttribute('class', cls);
    map.layers.hl.appendChild(c);
  }
  // A landmark's spots: usually one (named as in its question), sometimes two (Lexington and Concord).
  const spotsOf = it => it.pts || (it.pt ? [[it.pt[0], it.pt[1], ((it.whereQ || '').match(/<b>(.*?)<\/b>/) || [])[1] || it.name]] : []);
  const markSpots = it => spotsOf(it).forEach(p => markPt(p, 'h-pt'));
  // Their names, as map labels beside the dots: placed first, kept clear of each other, the same size at any zoom.
  // Spots closer than about 40 px on screen share one label (the landmark's name) until zoomed in enough to split.
  const spotLabels = it => {
    const sp = spotsOf(it), L = p => ({ x: p[0], y: p[1], text: p[2].replace(/<[^>]+>/g, ''), size: 13, cls: 'city h-pt-lbl', dot: true, rank: -1e12, always: true });
    if (sp.length < 2) return sp.map(L);
    let near = Infinity;
    for (let i = 0; i < sp.length; i++) for (let j = i + 1; j < sp.length; j++) near = Math.min(near, Math.hypot(sp[i][0] - sp[j][0], sp[i][1] - sp[j][1]));
    const k0 = Math.min(map.vw / map.W, map.vh / map.H), split = 40 / near / k0; // the zoom (z) where they're 40 px apart
    const mx = sp.reduce((a, p) => a + p[0], 0) / sp.length, my = sp.reduce((a, p) => a + p[1], 0) / sp.length;
    return [{ ...L([mx, my, it.name]), maxZ: split }, ...sp.map(p => ({ ...L(p), minZ: split }))];
  };
  // The lower 48 with a little room: where most history happens.
  function mainBox() {
    const bs = Object.values(HIST.recs).filter(r => r.b[0] > 300).map(r => r.b);
    return [Math.min(...bs.map(b => b[0])) - 20, Math.min(...bs.map(b => b[1])) - 40, Math.max(...bs.map(b => b[2])) + 20, Math.max(...bs.map(b => b[3])) + 30];
  }
  function boxAround(b, f = 0.9, min = 120) {
    const w = b[2] - b[0], h = b[3] - b[1], s = Math.max(w, h, min) * (1 + f);
    const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
    return [cx - s / 2, cy - s / 2, cx + s / 2, cy + s / 2];
  }

  // ---------- explore: the slider ----------
  const stopAt = y => STOPS.find(s => yearOf(s.date) === y);
  const lastStop = y => STOPS.filter(s => yearOf(s.date) <= y).pop();
  const dateFor = y => { const s = stopAt(y); return s ? s.date : y * 10000 + 701; };

  function explore() {
    C.setScreen('explore-history');
    map.clearMarks(); map.setCities([]); map.setFocus('');
    C.show(`<div class="crumbs"><button class="link" id="x-home">‹ Home</button></div><p class="hint">Loading old borders…</p>`);
    load().then(renderExplore).catch(() => C.show(`<p>Couldn’t load the history maps. Check the connection and try again.</p><button class="btn" id="x-home">Back</button>`));
    const h = document.getElementById('x-home'); if (h) h.onclick = C.home;
  }
  function renderExplore() {
    const y = state.year;
    C.show(`
      <div class="crumbs"><button class="link" id="x-home">‹ Home</button></div>
      <div class="seg"><button id="x-pol">Political</button><button id="x-phy">Physical</button><button class="on">History</button></div>
      <p class="fine"><button class="link" id="x-world">‹ All of history, 10,000 BCE to today</button></p>
      <div class="hist-ctl">
        <button class="btn round" id="h-prev" aria-label="Previous change">‹</button>
        <div class="hist-year" id="h-year">${y}</div>
        <button class="btn round" id="h-next" aria-label="Next change">›</button>
      </div>
      <input type="range" id="h-slider" min="${FIRST}" max="${LAST}" step="1" value="${y}" list="h-stops" aria-label="Year">
      <datalist id="h-stops">${STOPS.map(s => `<option value="${yearOf(s.date)}"></option>`).join('')}</datalist>
      <div class="hist-ticks">${STOPS.map(s => `<span style="left:${(100 * (yearOf(s.date) - FIRST) / (LAST - FIRST)).toFixed(2)}%"></span>`).join('')}</div>
      <div id="h-info"></div>`);
    document.getElementById('x-home').onclick = C.home;
    document.getElementById('x-pol').onclick = () => C.exploreLayer('political');
    document.getElementById('x-phy').onclick = () => C.exploreLayer('physical');
    document.getElementById('x-world').onclick = C.worldHistory;
    const slider = document.getElementById('h-slider');
    let pending = 0;
    slider.oninput = () => {
      state.year = +slider.value; state.sel = null;
      document.getElementById('h-year').textContent = state.year;
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(drawExplore);
    };
    const jump = dir => {
      const ys = STOPS.map(s => yearOf(s.date));
      const t = dir > 0 ? ys.find(v => v > state.year) : ys.filter(v => v < state.year).pop();
      if (t == null) return;
      state.year = t; state.sel = null;
      slider.value = t; document.getElementById('h-year').textContent = t;
      drawExplore();
    };
    document.getElementById('h-prev').onclick = () => jump(-1);
    document.getElementById('h-next').onclick = () => jump(1);
    map.onTap = (mx, my) => {
      const i = hit(mx, my);
      state.sel = i >= 0 ? regions[i] : null;
      if (state.sel) markSpec(state.sel.spec, 'h-sel'); else map.layers.hl.innerHTML = '';
      info();
    };
    drawExplore();
    if (!map._histFitted) { map.fit(mainBox(), 10); map._histFitted = true; }
  }
  function drawExplore() {
    paint(dateFor(state.year));
    map.setLabels(labels());
    map.layers.hl.innerHTML = '';
    info();
  }
  function info() {
    const y = state.year, s = stopAt(y), last = lastStop(y), r = state.sel;
    const who = [...new Set(regions.map(x => x.who))];
    const legend = `<div class="legend">${who.map(w => `<span class="chip"><i class="sw h-${w}"></i>${C.esc(WHO[w])}</span>`).join('')}</div>`;
    let body;
    if (r) {
      body = `<article class="card">
        <h2 class="place">${C.esc(r.name)}</h2>
        <p class="sub">${r.colony ? (r.who === 'us' ? 'State · ' : 'Colony of ' + C.esc(WHO[r.who]) + ' · ') : r.who === 'us' ? C.esc(TYPE[r.type] || 'United States') + ' · ' : r.who === 'csa' ? 'Confederate state · ' : C.esc(WHO[r.who]) + ' · '}${r.who === 'csa' ? '1861–1865' : span(r)}</p>
        ${r.note ? `<p>${C.esc(r.note)}</p>` : ''}
        ${r.colony ? '<p class="fine">Drawn with the state’s later border (Newberry Library). The colony’s real border moved over time, and most of it was Native land.</p>'
          : r.who === 'us' || r.who === 'csa' ? `<p class="fine">This shape from ${fmtDate(r.from)} to ${fmtDate(r.to)}. Source: Newberry Library.</p>` : ''}
        ${r.note ? C.sources(((CLAIMS.find(c => c.name === r.name && c.note === r.note) || {}).src) || []) : ''}
      </article>`;
    } else if (s) {
      body = `<h2 class="hist-title">${C.esc(s.title)}</h2><p>${C.esc(s.text)}</p>${s.people && !C.small() ? `<p class="people"><span class="tag">Who lived here</span> ${C.esc(s.people)}</p>` : ''}${C.sources(s.src || [])}`;
    } else if (last) {
      body = `<p class="fine">Last big change: <b>${C.esc(last.title)}</b> (${yearOf(last.date)}). Slide or use ‹ › to jump between changes.</p>`;
    } else body = '';
    document.getElementById('h-info').innerHTML = `${body}${legend}${!r ? '<p class="hint">Tap any area to see who held it.</p>' : ''}`;
  }

  // ---------- mastery ----------
  // Kids only find places on the map; the year and who-claimed-it questions are for grown-ups.
  // It's a geography game: the answer is never a year (the year still shows in the question and the card).
  // Kids only find places on the map.
  const skillsOf = id => ITEMS[id].skills.filter(sk => C.kid() ? sk === 'where' : sk !== 'year');
  const cardKey = (id, sk) => id + '|' + sk;
  const MASTER_DAYS = 3, KEEP = 90 * 864e5;
  function itemMastered(p, id, now = Date.now()) {
    return skillsOf(id).every(sk => { const c = p.cards[cardKey(id, sk)]; return c && (c.days || []).length >= MASTER_DAYS && c.ok && now - c.ok < KEEP; });
  }
  // Sub-topics, broad to narrow: the whole story, then three eras.
  const ERAS = [
    { id: 'hist-us-colonies', name: 'Colonies and revolution, 1607–1782', test: it => it.year < 1783 },
    { id: 'hist-us-early', name: 'A new country, 1783–1819', test: it => it.year >= 1783 && it.year < 1820 },
    { id: 'hist-us-west', name: 'Westward, 1820–1853', test: it => it.year >= 1820 && it.year <= 1853 },
    { id: 'hist-us-last', name: 'Civil War to fifty states, 1854–1959', test: it => it.year > 1853 },
  ];
  const itemsIn = tid => {
    const era = ERAS.find(e => e.id === tid);
    return PATH.filter(id => (!era || era.test(ITEMS[id])) && skillsOf(id).length);
  };
  function status(p, tid = TOPIC_ID, now = Date.now()) {
    const ids = itemsIn(tid);
    const done = ids.filter(id => itemMastered(p, id, now)).length;
    return { total: ids.length, done, star: done === ids.length && ids.length > 0 };
  }
  function checkStar(p) {
    const won = [];
    for (const t of [{ id: TOPIC_ID, name: 'U.S. history' }, ...ERAS]) {
      const s = status(p, t.id);
      if (s.star && !p.stars[t.id]) { p.stars[t.id] = { at: Date.now() }; won.push(t.name); }
    }
    return won;
  }

  // ---------- topic screen ----------
  function topic(tid = TOPIC_ID) {
    const p = C.player();
    C.setScreen('topics');
    map.clearMarks(); map.setCities([]);
    load().then(() => {
      paint(tid === 'hist-us-last' ? 18981210 : tid === 'hist-us-early' ? 18031220 : tid === 'hist-us-colonies' ? 17400701 : 18531230);
      map.setLabels(labels({ claimsOnly: true }));
      map.onTap = null;
      map.fit(tid === 'hist-us-last' ? [0, 0, GEO.w, GEO.h] : mainBox(), 10);
    });
    const era = ERAS.find(e => e.id === tid);
    const s = status(p, tid);
    const row = e => { const st = status(p, e.id); const pct = Math.round(100 * st.done / Math.max(1, st.total));
      return `<li><button class="topic" data-id="${e.id}"><span class="tname">${C.esc(e.name)}</span><span class="tmeta">${st.star ? '<span class="star">★</span>' : ''}<span class="bar"><span style="width:${pct}%"></span></span><span class="count">${st.done}/${st.total}</span></span></button></li>`; };
    C.show(`
      <div class="crumbs"><button class="link" id="t-up">‹ ${era ? 'U.S. history' : 'History'}</button></div>
      <h1 class="screen-title">${era ? C.esc(era.name) : 'U.S. history'}</h1>
      <div class="row"><button class="btn primary" id="t-practice">Practice this</button><button class="btn" id="t-slider">Time slider</button></div>
      ${era ? `<ul class="itemlist">${itemsIn(tid).map(id => `<li class="${itemMastered(p, id) ? 'm' : p.seen[id] ? 's' : ''}">${C.esc(ITEMS[id].name)}</li>`).join('')}</ul>`
        : `<p class="fine">${s.done} of ${s.total} mastered.</p><ul class="topics">${ERAS.map(row).join('')}</ul>`}`);
    document.getElementById('t-up').onclick = () => era ? topic(TOPIC_ID) : C.topics('history');
    document.getElementById('t-practice').onclick = () => start(tid);
    document.getElementById('t-slider').onclick = () => { state.year = era ? yearOf(({ 'hist-us-colonies': 16070514, 'hist-us-early': 18031220, 'hist-us-west': 18480704, 'hist-us-last': 18610302 })[era.id]) : 1607; explore(); };
    C.panel().querySelectorAll('.topic').forEach(b => b.onclick = () => topic(b.dataset.id));
  }

  // ---------- practice round ----------
  function start(tid) {
    load().then(() => {
      const p = C.player(), now = Date.now();
      const ids = itemsIn(tid);
      const size = C.age() < 8 ? 8 : C.age() < 12 ? 10 : 14;
      const cards = Object.entries(p.cards).filter(([k]) => ITEMS[k.split('|')[0]] && ids.includes(k.split('|')[0]) && skillsOf(k.split('|')[0]).includes(k.split('|')[1]));
      const due = cards.filter(([, c]) => c.due <= now).sort((a, b) => SRS.R(a[1], now) - SRS.R(b[1], now)).map(([k]) => k);
      const fresh = ids.filter(id => !p.seen[id]).slice(0, C.age() < 8 ? 2 : C.age() < 12 ? 3 : 5);
      let picks = due.slice(0, size);
      const freshQ = fresh.reduce((n, id) => n + skillsOf(id).length, 0);
      if (picks.length + freshQ < size) {
        const extra = cards.filter(([k]) => !picks.includes(k)).sort((a, b) => SRS.R(a[1], now) - SRS.R(b[1], now)).map(([k]) => k);
        picks = picks.concat(extra.slice(0, size - picks.length - freshQ));
      }
      const ev = [];
      fresh.forEach((id, i) => {
        ev.push({ pos: i * 3, s: { t: 'intro', id } });
        skillsOf(id).forEach((sk, j) => ev.push({ pos: i * 3 + 2.5 + j * 3, s: { t: 'q', card: cardKey(id, sk), first: true } }));
      });
      const spanN = Math.max(fresh.length * 3 + 8, picks.length);
      C.shuffle(picks).forEach((k, j) => ev.push({ pos: (j + 0.5) * spanN / Math.max(1, picks.length) + 0.01, s: { t: 'q', card: k } }));
      const steps = ev.sort((a, b) => a.pos - b.pos).map(e => e.s);
      if (!steps.length) { C.show(`<p>All caught up here.</p><button class="btn" id="back">Back</button>`); document.getElementById('back').onclick = () => topic(tid); return; }
      round = { tid, steps, i: 0, right: 0, wrong: 0, misses: [] };
      C.setScreen('quiz');
      if (C.kid()) {
        C.show(`${C.mapotaurSays(fresh.length ? 'Today we travel back in time. Watch how the borders move.' : 'Back to the old maps. Let us see what you remember.')}<button class="btn primary big" id="begin">Begin</button>`);
        document.getElementById('begin').onclick = step;
      } else step();
    });
  }
  const bar = () => `<div class="qtop"><div class="progress"><div style="width:${(100 * round.i / round.steps.length).toFixed(1)}%"></div></div><button class="leave" data-leave type="button" aria-label="Leave this round">✕ Leave</button></div>`;
  function step() {
    if (round.i >= round.steps.length) return end();
    const s = round.steps[round.i];
    map.clearMarks(); map.layers.hl.innerHTML = ''; map.setLabels([]);
    if (s.t === 'intro') return intro(s.id);
    const [id, sk] = s.card.split('|');
    ask(id, sk, s);
  }
  const specOf = it => it.shape || 'nb:' + it.rec;
  function stageItem(it, fit) {
    paint(it.date);
    const b = shapeInfo(specOf(it)).b;
    map.fit(fit === 'wide' ? (b[0] < 300 ? [0, 0, GEO.w, GEO.h] : mainBox()) : boxAround(b), 20);
  }
  function intro(id) {
    const it = ITEMS[id], p = C.player();
    p.seen[id] = SRS.dayKey(); SRS.touch(p);
    stageItem(it, 'near');
    markSpec(specOf(it));
    map.setLabels(labels());
    C.show(`${bar()}<p class="eyebrow">${C.kid() ? 'A piece of history' : 'New'}</p>${card(it, { intro: true })}<button class="btn primary big" id="next">Got it</button>`);
    document.getElementById('next').onclick = () => { round.i++; step(); };
  }
  // Wrong answers come from the claimants of that time.
  const claimantsAt = d => d < 17830903 ? ['england', 'britain', 'france', 'spain', 'netherlands'] : d >= 18601220 && d <= 18650509 ? ['us', 'csa', 'mexico', 'britain'] : ['us', 'britain', 'spain', 'france', 'mexico', 'russia'];
  function ask(id, sk, s) {
    const it = ITEMS[id];
    s.t0 = Date.now();
    if (sk === 'where' && it.pt) {
      // A spot, not a whole state: tap near the place itself (Jamestown, not Virginia).
      // The view shows the region around it (a few states wide), so there's something to find.
      paint(it.date);
      // Off-center a little, so the middle of the screen isn't the answer.
      const ox = (it.pt[0] * 7) % 80 - 40, oy = (it.pt[1] * 5) % 50 - 25;
      map.fit([it.pt[0] + ox - 110, it.pt[1] + oy - 75, it.pt[0] + ox + 110, it.pt[1] + oy + 75], 20);
      map.setLabels([{ x: 0, y: 0, text: '', size: 1 }]);
      C.show(`${bar()}<p class="prompt">${it.whereQ || `Find <b>${C.esc(it.name)}</b>`}</p><p class="hint">The map shows ${yearOf(it.date)}. Tap the spot. Pinch to zoom.</p>`);
      map.onTap = (mx, my) => {
        map.onTap = null;
        // Near the spot counts (about 150 km, or two fingertips when zoomed far in). So does anywhere in a small
        // state that holds it (Lexington: anywhere in Massachusetts), but not a big one (Jamestown: not all of Virginia).
        const d = Math.min(...spotsOf(it).map(p => Math.hypot(mx - p[0], my - p[1])));
        const i = hit(mx, my), r = i >= 0 ? regions[i] : null;
        const inSmallState = !!(r && r.b && (r.spec === specOf(it) || (it.rec && r.rec === it.rec)) && Math.max(r.b[2] - r.b[0], r.b[3] - r.b[1]) < 30);
        const ok = d <= 15 || d * map.k <= 40 || inSmallState;
        answer(it, sk, ok, ok ? '' : 'Not quite. The dot shows where it is.');
      };
      return;
    }
    if (sk === 'where') {
      stageItem(it, 'wide');
      map.setLabels([{ x: 0, y: 0, text: '', size: 1 }]);
      C.show(`${bar()}<p class="prompt">Find <b>${C.esc(it.name)}</b></p><p class="hint">The map shows ${yearOf(it.date)}. Tap it.</p>`);
      map.onTap = (mx, my) => {
        const i = hit(mx, my);
        if (i < 0) return;
        map.onTap = null;
        const ok = regions[i].spec === specOf(it) || (it.rec && regions[i].rec === it.rec);
        if (!ok) markSpec(regions[i].spec, 'h-wrong');
        answer(it, sk, ok, ok ? '' : `That’s ${regions[i].who === 'us' ? regions[i].name : WHO[regions[i].who] === regions[i].name ? regions[i].name : regions[i].name + ' (' + WHO[regions[i].who] + ')'}.`);
      };
      return;
    }
    stageItem(it, 'near');
    markSpec(specOf(it));
    map.onTap = null;
    let q, right, opts;
    if (sk === 'from') {
      right = it.from;
      q = it.fromQ || `Who did the United States get the <b>${C.esc(it.name)}</b> from?`;
      opts = it.from.startsWith('Hawaii') ? [right, 'Spain', 'Britain', 'Japan'] : [right, ...C.shuffle(['France', 'Spain', 'Britain', 'Mexico', 'Russia'].filter(x => x !== right)).slice(0, 3)];
    } else if (sk === 'shared') {
      right = 'The U.S. and Britain';
      q = `Which two countries shared the <b>${C.esc(it.name)}</b>?`;
      opts = [right, 'The U.S. and Spain', 'Britain and Russia', 'Spain and Mexico'];
    } else if (sk === 'year') {
      right = String(it.year);
      q = `<b>${C.esc(it.name)}</b>: which year?`;
      const ys = [...new Set(Object.values(ITEMS).map(o => o.year))].filter(y => y !== it.year).sort((a, b) => Math.abs(a - it.year) - Math.abs(b - it.year));
      opts = [right, ...C.shuffle(ys.slice(0, 5)).slice(0, 3).map(String)].sort();
    } else { // who
      right = WHO[it.who];
      q = `In <b>${yearOf(it.date)}</b>, who claimed the land outlined in black?`;
      opts = [right, ...C.shuffle(claimantsAt(it.date).filter(w => w !== it.who && !(it.date < 17070501 && w === 'britain') && !(it.date >= 17070501 && w === 'england'))).slice(0, 3).map(w => WHO[w])];
    }
    if (sk !== 'year') opts = C.shuffle(opts);
    C.show(`${bar()}<p class="prompt">${q}</p><div class="choices">${opts.map(o => `<button class="choice" data-v="${C.esc(o)}">${C.esc(o)}</button>`).join('')}</div>`);
    C.panel().querySelectorAll('.choice').forEach(b => b.onclick = () => {
      C.panel().querySelectorAll('.choice').forEach(x => x.disabled = true);
      const ok = b.dataset.v === right;
      b.classList.add(ok ? 'ok' : 'no');
      if (!ok) C.panel().querySelector(`.choice[data-v="${CSS.escape(right)}"]`).classList.add('ok');
      setTimeout(() => answer(it, sk, ok, ok ? '' : `It was ${/^(Dutch|Confederate|United)/.test(right) ? 'the ' : ''}${C.esc(right)}.`), ok ? 350 : 900);
    });
  }
  function answer(it, sk, ok, note) {
    const p = C.player(), s = round.steps[round.i], key = cardKey(Object.keys(ITEMS).find(k => ITEMS[k] === it), sk);
    const secs = (Date.now() - s.t0) / 1000;
    const grade = !ok ? 1 : secs < 6 && !s.first ? 4 : 3;
    SRS.practiced(p, 'na');
    p.cards[key] = SRS.review(p.cards[key] || {}, grade);
    ok ? round.right++ : round.wrong++;
    if (!ok) { round.misses.push(it.name); if (!s.retry) round.steps.splice(Math.min(round.steps.length, round.i + 5), 0, { t: 'q', card: key, retry: true }); }
    p.history = (p.history || []).concat({ day: SRS.dayKey(), id: key, ok }).slice(-400);
    SRS.touch(p);
    if (sk === 'where') { stageItem(it, 'near'); }
    markSpec(specOf(it), ok ? 'h-ok' : 'h-mark');
    if (it.pt) markSpots(it); // every landmark gets its dot once answered, whatever the question
    map.setLabels(it.pt ? spotLabels(it).concat(labels()) : labels());
    const head = ok ? `<p class="verdict ok">${C.pickLine(C.kid() ? ['Yes!', 'That’s it!', 'Right!'] : ['Right.', 'Correct.', 'Yes.'])}</p>` : `<p class="verdict no">${note}</p>`;
    C.show(`${bar()}${head}${card(it, { brief: !ok })}<button class="btn primary big" id="next">Next</button>`);
    document.getElementById('next').onclick = () => { round.i++; step(); };
  }
  const TAG = { history: 'What happened', law: 'The law', now: 'Today', people: 'Who lived here', price: 'Price', border: 'Border', name: 'Name', fact: 'Did you know?' };
  function card(it, opt = {}) {
    let facts = it.facts || [];
    if (!facts.length && it.who) {
      // "Who claimed it?" items: describe the claim from the map itself.
      const r = regionsAt(it.date).find(x => x.spec === specOf(it) || (x.rec && 'nb:' + x.rec === specOf(it)));
      const claim = CLAIMS.find(c => c.who === it.who && c.from <= it.date && it.date <= c.to && [].concat(c.shape).join() === [].concat(specOf(it)).join());
      facts = [['history', (claim && claim.note) || (r && r.note) || '']].filter(f => f[1]);
    }
    const limit = opt.brief ? 1 : C.small() ? 2 : 5;
    facts = facts.slice(0, limit);
    return `<article class="card"><h2 class="place">${C.esc(it.name)}</h2>${it.sub ? `<p class="sub">${C.esc(it.sub)}</p>` : it.who ? `<p class="sub">${C.esc(WHO[it.who])} in ${yearOf(it.date)}</p>` : ''}
      <dl class="facts">${facts.map(([t, x]) => `<div><dt>${C.esc(TAG[t] || t)}</dt><dd>${C.esc(x)}</dd></div>`).join('')}</dl>${C.sources(it.src || (it.who ? ((CLAIMS.find(c => c.who === it.who && c.from <= it.date && it.date <= c.to && [].concat(c.shape).join() === [].concat(specOf(it)).join()) || {}).src) : null) || [])}</article>`;
  }
  function end() {
    const r = round, p = C.player();
    const won = checkStar(p);
    SRS.touch(p);
    map.layers.hl.innerHTML = '';
    paint(19590821); map.setLabels(labels({ claimsOnly: true })); map.fit(mainBox(), 10);
    const total = r.right + r.wrong;
    C.show(`${C.kid() ? C.mapotaurSays(r.right / Math.max(1, total) > .8 ? 'You read the old maps like a scholar.' : 'History is tangled. We will untangle it together, a little each day.') : ''}
      <h1 class="screen-title">${C.kid() ? 'Round done' : 'Done'}</h1>
      <p class="score"><b>${r.right}</b> of ${total} right</p>
      ${won.length ? C.starHTML(won) : ''}
      ${window.Artifacts ? Artifacts.wonHTML(Artifacts.check(p)) : ''}
      ${r.misses.length ? `<p class="fine">Coming back soon: ${[...new Set(r.misses)].map(C.esc).join(', ')}</p>` : ''}
      <div class="row"><button class="btn primary" id="again">Back to history</button><button class="btn" id="home">Home</button></div>`);
    document.getElementById('again').onclick = () => topic(r.tid);
    document.getElementById('home').onclick = C.home;
    round = null;
  }

  window.History = {
    init(ctx) { C = ctx; map = ctx.map; },
    explore, topic, status: p => status(p), dueCount(p, now = Date.now()) {
      return Object.entries(p.cards).filter(([k, c]) => ITEMS[k.split('|')[0]] && skillsOf(k.split('|')[0]).includes(k.split('|')[1]) && c.due <= now).length;
    },
    hasAnyMastered: p => checkStar,
    // For the history maps (js/hist-eras.js): the U.S. map's outlines on a date (yyyymmdd), once data/history.js is loaded.
    load, regionsAt: date => regionsAt(date),
  };
})();
