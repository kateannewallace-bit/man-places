// World history: a time slider over about 50 dates, from 10,000 BCE to 2010, on every map but Antarctica (Explore → History).
// Borders: data/hist/<region>-<date>.js, loaded a date at a time. Stories: data/hist-world.js. When each name appears: data/hist-index.js.
// Hand-written cards (data/ancient.js) show on the four dates they were written for; any other area gets a card from the data.
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  let C = null, map = null, group = null, shapes = [], nodes = [];
  const state = { i: null, sel: null };
  const loading = {};
  const CARD_DATES = { bc1500: 1, bc500: 1, bc323: 1, '100': 1 };
  const START = { na: '1492', sa: '1492', eu: '100', af: '1500', as: '1279', oc: '1800' };

  const has = r => ['na', 'sa', 'eu', 'af', 'as', 'oc'].includes(r);
  const SN = () => window.HIST_SNAPS;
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
  const key = i => map.region + '|' + SN()[i].id;
  function loadSnap(i) {
    const need = [];
    if (!(window.HISTW && window.HISTW[key(i)])) need.push(script(`data/hist/${map.region}-${SN()[i].id}.js`));
    if (map.region === 'na' && !window.HIST) need.push(script('data/history.js')); // the U.S. map's Newberry outlines
    return Promise.all(need);
  }
  // Colonial claims the world maps leave out, borrowed from the U.S. history map (Newberry Library outlines,
  // dates and notes in data/history-events.js). Today only Louisiana: west of the Mississippi, which the
  // world maps cover entirely with Native nations. Both are true: Spain or France claimed it, the nations lived on it.
  const CLAIM_SHAPES = ['nb:73'];
  function claimsAt(snap) {
    if (map.region !== 'na' || !window.HIST || !window.HIST_CLAIMS) return [];
    const date = snap.y * 10000 + 101;
    return window.HIST_CLAIMS.filter(c => CLAIM_SHAPES.includes(c.shape) && c.from <= date && date <= c.to).map(c => {
      const r = window.HIST.recs[c.shape.split(':')[1]];
      return { n: c.name, d: r.d, b: r.b, c: r.c, a: (r.b[2] - r.b[0]) * (r.b[3] - r.b[1]) * 0.6, k: 3, claim: c };
    });
  }
  const isNative = (n, y) => ['na', 'sa', 'oc'].includes(map.region) && y >= 1492 && !/\((UK|GB|France|FR|Portugal|Spain|Italy|IT|Belgium|Netherlands|Dutch|Germany|USA)\)|Viceroyalty|Colon|New |British|French|Spanish|Portuguese|Dutch|Russian|Republic|Kingdom|Empire|Province|Territory|States|Luisiana|Louisiana|Florida|Quebec|Rupert|Canada|Mexico/.test(n);
  const yr = y => y < 1000 ? fmtY(y) : String(y);
  const fmtY = y => y < 0 ? `${(-y).toLocaleString('en-US')} BCE` : `${y} CE`;

  function card(n, snap) {
    if (!CARD_DATES[snap]) return null;
    const e = (window.ANCIENT_STATES || {})[n];
    if (!e || !Array.isArray(e)) return e || null;
    const o = id => Object.keys(CARD_DATES).indexOf(id);
    return e.find(x => !x.from || (o(x.from) <= o(snap) && o(snap) <= o(x.to))) || null;
  }

  function ensureLayer() {
    const id = 'histclip-' + map.region;
    if (group && group.isConnected && group.getAttribute('clip-path') === `url(#${id})`) return;
    const defs = map.svg.querySelector('defs');
    if (!map.svg.querySelector('#' + id)) {
      const clip = document.createElementNS(NS, 'clipPath'); clip.id = id;
      const p = document.createElementNS(NS, 'path');
      // Only this map's own continent is colored; the neighbors stay plain, as in the Political view.
      p.setAttribute('d', Object.values(GEO.f).filter(f => f.k === 'country').map(f => f.d).join('') + (GEO.hist || ''));
      clip.appendChild(p); defs.appendChild(clip);
    }
    if (group) group.remove();
    if (GEO.hist && !map.svg.querySelector('#histland-' + map.region)) {
      // Extra land colored here though it belongs to another map (Siberia on Asia's): kept for the on-continent test.
      const q = document.createElementNS(NS, 'path'); q.id = 'histland-' + map.region; q.setAttribute('d', GEO.hist);
      map.svg.querySelector('defs').appendChild(q);
    }
    group = document.createElementNS(NS, 'g');
    group.setAttribute('class', 'layer-hist');
    group.setAttribute('clip-path', `url(#${id})`);
    map.layers.land.after(group);
  }
  function paint() {
    ensureLayer();
    map.setLayerMode('history');
    // The world and U.S. history views each have a layer; only this one shows.
    map.svg.querySelectorAll('g.layer-hist').forEach(g => { g.style.display = g === group ? '' : 'none'; });
    const snap = SN()[state.i].id;
    const sn = SN()[state.i];
    const claims = claimsAt(sn);
    shapes = (window.HISTW[key(state.i)] || []).filter(s => !(claims.length && /^(Luisiana|Louisiana)$/.test(s.n))).map(s => ({ ...s, o: s, info: card(s.n, snap) }));
    group.innerHTML = '';
    let over = [];
    if (claims.length) {
      // Nations inside the claim are drawn see-through on top of it, so both show.
      const probe = document.createElementNS(NS, 'path'); group.appendChild(probe);
      for (const c of claims) {
        probe.setAttribute('d', c.d);
        for (const s of shapes) if (isNative(s.n, sn.y) && probe.isPointInFill(new DOMPoint(s.c[0], s.c[1]))) { s.over = true; s.inClaim = c.n; }
      }
      group.innerHTML = '';
      over = shapes.filter(s => s.over);
      shapes = [...claims.map(c => ({ ...c, o: c, info: null })), ...shapes];
    }
    const sorted = [...shapes.filter(s => s.p && !s.info && !s.over), ...shapes.filter(s => (!s.p || s.info) && !s.over), ...over];
    nodes = sorted.map(s => {
      const n = document.createElementNS(NS, 'path');
      n.setAttribute('d', s.d);
      n.setAttribute('class', 'hr ' + (s.over ? 'anc-people over' : s.claim ? 'anc-state hk' + s.k + ' claim' : s.p && !s.info ? 'anc-people' : 'anc-state hk' + (s.k || 0)));
      if (s.info) n.style.fill = s.info.c;
      n._s = s;
      group.appendChild(n);
      return n;
    });
  }
  const nameOf = s => s.info ? (s.info.short || s.info.name) : s.n;
  // Is a point on this map's own continent? (Names and taps count only there.)
  function onLand(x, y) {
    const pt = new DOMPoint(x, y);
    const extra = map.svg.querySelector('#histland-' + map.region);
    if (extra && extra.isPointInFill(pt)) return true;
    return Object.keys(GEO.f).some(id => GEO.f[id].k === 'country' && map.nodes[id] && (map.nodes[id].isPointInFill(pt) || (map.parts[id] || []).some(q => q.isPointInFill(pt))));
  }
  function labels() {
    const L = [];
    const z0 = Math.max(map.W, map.H) / 1000; // a bigger frame is drawn smaller at full view, so it needs more zoom
    for (const s of shapes) {
      if (s.o.home === undefined) s.o.home = onLand(s.c[0], s.c[1]); // worked out once per date
      if (!s.o.home) continue;
      const w = s.b[2] - s.b[0], h = s.b[3] - s.b[1];
      // Only the big names show zoomed out; smaller kingdoms, then peoples, appear as you zoom in.
      if (!s.p || s.info) L.push({ x: s.c[0], y: s.c[1], text: nameOf(s), size: 13, cls: 'country hist', rank: -s.a, fitW: w * 1.5, fitH: h, small: true, always: s.a > 8000,
        minZ: z0 * Math.sqrt(900 / s.a) });  // shows once the kingdom is about 30 x 30 screen units at full view scale
      else L.push({ x: s.c[0], y: s.c[1], text: s.n, size: 11, cls: 'phys anc-people', rank: 1e6 - s.a, fitW: w, minZ: z0 * Math.sqrt(5000 / s.a) });
    }
    return L;
  }
  function hit(mx, my) {
    if (!onLand(mx, my)) return null;
    const pt = new DOMPoint(mx, my);
    for (let i = nodes.length - 1; i >= 0; i--) if (nodes[i].isPointInFill(pt)) return nodes[i]._s;
    return null;
  }
  function mark(s) {
    map.layers.hl.innerHTML = '';
    if (!s) return;
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', s.d); p.setAttribute('class', 'h-sel');
    map.layers.hl.appendChild(p);
  }

  function explore() {
    C.setScreen('explore-history');
    map.clearMarks(); map.setCities([]); map.setFocus('');
    if (state.i == null || state.region !== map.region) { state.i = SN().findIndex(s => s.id === START[map.region]); state.region = map.region; }
    state.sel = null;
    C.show(`<div class="crumbs"><button class="link" id="x-home">‹ Home</button></div><p class="hint">Loading old borders…</p>`);
    document.getElementById('x-home').onclick = C.home;
    Promise.all([script('data/hist-index.js'), loadSnap(state.i)]).then(render).catch(() => {
      C.show(`<p>Couldn’t load the history maps. Check the connection and try again.</p><button class="btn" id="x-home">Back</button>`);
      document.getElementById('x-home').onclick = C.home;
    });
  }
  function render() {
    const n = SN().length - 1;
    C.show(`
      <div class="crumbs"><button class="link" id="x-home">‹ Home</button></div>
      <div class="seg"><button id="x-pol">Political</button><button id="x-phy">Physical</button><button class="on">History</button></div>
      ${map.region === 'na' ? '<p class="fine"><button class="link" id="x-us">U.S. history, 1607 to 1959 ›</button></p>' : ''}
      ${hasReg(map.region) ? `<p class="fine"><button class="link" id="x-quiz">Quiz me on the history of ${C.esc(REG_NAME[map.region])} ›</button></p>` : ''}
      <div class="hist-ctl">
        <button class="btn round" id="h-prev" aria-label="Earlier">‹</button>
        <div class="hist-year" id="h-year"></div>
        <button class="btn round" id="h-next" aria-label="Later">›</button>
      </div>
      <input type="range" id="h-slider" min="0" max="${n}" step="1" value="${state.i}" aria-label="Date">
      <div class="hist-ends"><span>10,000 BCE</span><span>2010</span></div>
      <div id="h-info"></div>`);
    document.getElementById('x-home').onclick = C.home;
    document.getElementById('x-pol').onclick = () => C.exploreLayer('political');
    document.getElementById('x-phy').onclick = () => C.exploreLayer('physical');
    if (document.getElementById('x-us')) document.getElementById('x-us').onclick = C.usHistory;
    // History quizzes belong to the map you're on; there is no all-world quiz.
    if (document.getElementById('x-quiz')) document.getElementById('x-quiz').onclick = () => topic('hc-' + map.region);
    const slider = document.getElementById('h-slider');
    slider.oninput = () => go(+slider.value);
    document.getElementById('h-prev').onclick = () => go(state.i - 1);
    document.getElementById('h-next').onclick = () => go(state.i + 1);
    map.onTap = (mx, my) => { state.sel = hit(mx, my); mark(state.sel); infoBox(); };
    draw();
  }
  let want = null;
  function go(i) {
    if (i < 0 || i >= SN().length) return;
    state.i = i; state.sel = null; want = i;
    document.getElementById('h-slider').value = i;
    document.getElementById('h-year').textContent = SN()[i].label;
    loadSnap(i).then(() => { if (want === i) draw(); }).catch(() => {});
  }
  function draw() {
    if (!document.getElementById('h-year')) return;
    document.getElementById('h-year').textContent = SN()[state.i].label;
    paint();
    map.setLabels(labels());
    mark(null);
    infoBox();
    // Fetch the dates on either side, so the arrows feel instant.
    for (const j of [state.i - 1, state.i + 1]) if (j >= 0 && j < SN().length) loadSnap(j).catch(() => {});
  }
  // The ruling house in a year, for the kingdoms in data/hist-rulers.js (the last match wins, so a narrower reign can sit inside a wider one).
  function ruler(n, y) {
    let hit = null;
    for (const r of window.HIST_RULERS || []) if (r.names.includes(n)) for (const g of r.reigns) if (g[0] <= y && y <= g[1]) hit = g;
    if (!hit) return '';
    const [a, b, who, note] = hit, e = C.esc;
    const span = b >= 2100 ? `since ${a}` : `${a}–${b}`;
    return `<p class="capline"><span class="tag">Who ruled</span> ${e(who[0].toUpperCase() + who.slice(1))} (${span}).${note ? ' ' + e(note) : ''}</p>`;
  }
  // The articles a ruler line was checked against.
  const rulerSrc = n => { for (const r of window.HIST_RULERS || []) if (r.names.includes(n)) return r.src || []; return []; };
  // Every card says where its facts come from: English Wikipedia articles, checked by hand.
  const wikiUrl = t => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_')).replace(/%2F/g, '/');
  const sources = list => {
    const u = [...new Set(list.filter(Boolean))];
    return u.length ? `<p class="fine src">Source${u.length > 1 ? 's' : ''}: ${u.map(t => `<a href="${wikiUrl(t)}" target="_blank" rel="noopener">Wikipedia, “${C.esc(t)}”</a>`).join(' · ')}</p>` : '';
  };
  function infoBox(quiz) {
    const snap = SN()[state.i], s = state.sel, e = C.esc;
    const local = (window.HIST_LOCAL[map.region] || {})[snap.id];
    let body;
    if (s && s.info) {
      body = `<article class="card"><h2 class="place">${e(s.info.name)}</h2><p class="sub">${e(s.info.sub)} · ${e(snap.label)}</p>${ruler(s.n, snap.y)}
        <dl class="facts">${s.info.facts.map(([t, x]) => `<div><dt>${e(C.tagName(t))}</dt><dd>${e(x)}</dd></div>`).join('')}</dl>${sources([...(s.info.src || []), ...(ruler(s.n, snap.y) ? rulerSrc(s.n) : [])])}</article>`;
    } else if (s && s.claim) {
      body = `<article class="card"><h2 class="place">${e(s.n)}</h2><p class="sub">Claimed by ${e(s.claim.who === 'spain' ? 'Spain' : s.claim.who === 'france' ? 'France' : s.claim.who)} · ${e(snap.label)}</p>
        <p>${e(s.claim.note)}</p><p>Native nations lived on this land; the map shows them on top. Tap one to see it.</p>
        <p class="fine">Outline: Newberry Library, Atlas of Historical County Boundaries.</p>${sources(['Louisiana (New Spain)'])}</article>`;
    } else if (s) {
      const sp = (window.HIST_SPAN || {})[s.n];
      // From 1800 on, a name that is a country today gets today's card; before that, the history card if there is one.
      const own = (window.HIST_CARDS || {})[s.n];
      const today = snap.y >= 1800 && !(own && own.modern) && C.countryNamed(s.n); // a history card marked modern wins over today's card
      let hc = !today && own;
      // No card of its own: work one out from the name.
      if (!today && !hc) {
        const col = s.n.match(/^(.+?) \((UK|GB|France|FR|Portugal|Spain|Italy|IT|Belgium|Netherlands|Dutch|Germany|Egypt|USA|USSR|Soviet)\)$/);
        const RULER = { UK: 'Britain', GB: 'Britain', FR: 'France', IT: 'Italy', Dutch: 'the Netherlands', USA: 'the United States', USSR: 'the Soviet Union', Soviet: 'the Soviet Union', Netherlands: 'the Netherlands' };
        const was = col && C.countryNamed(col[1]);
        const pre = C.countryNamed(s.n);
        if (col) hc = { sub: `Ruled by ${RULER[col[2]] || col[2]}`, facts: [...(was ? [['where', was.facts[0][1]]] : []), ['belongs', `In ${snap.label}, ${col[1]} was ruled by ${RULER[col[2]] || col[2]}${was ? `. Today it is the country of ${was.name}.` : '.'}`]] };
        else if (pre) hc = { sub: 'An earlier kingdom or state', facts: [['where', pre.facts[0][1]], ['map', `The borders data shows a state called ${s.n} here in ${snap.label}. Today’s country of ${pre.name} has the same name.`]] };
        else if (['na', 'sa', 'oc'].includes(map.region) && snap.y >= 1492 && !/\((UK|GB|France|FR|Portugal|Spain|Italy|IT|Belgium|Netherlands|Dutch|Germany|USA)\)|Viceroyalty|Colon|New |British|French|Spanish|Portuguese|Dutch|Russian|Republic|Kingdom|Empire|Province|Territory|States/.test(s.n))
          hc = { sub: 'An Indigenous nation', facts: [['people', `One of the many nations living here in ${snap.label}, shown under its own name. The map shows its homeland; its edges are approximate.`]] };
      }
      const facts = today ? today.facts.slice(0, 2) : hc ? hc.facts.slice() : [];
      if (s.s) facts.push(['belongs', `Part of, or ruled by: ${s.s}.`]);
      if (s.from1492) facts.push(['map', 'The borders data draws this nation only on its 1492 map; its later maps lump these lands together. The nation still lived here, so its 1492 outline is shown until 1800.']);
      if (s.inClaim) facts.push(['belongs', `Its land was inside ${s.inClaim}, claimed by a European crown, while the ${s.n} went on living on it.`]);
      if (sp) facts.push(['history', sp[0] === sp[1] ? `On these maps only in ${fmtY(sp[0])}.` : `On these maps from ${fmtY(sp[0])} to ${fmtY(sp[1])}.`]);
      const sub = today ? 'Country' : hc ? hc.sub : s.p ? 'A people' : s.s ? `Ruled by ${s.s}` : 'A kingdom or state';
      body = `<article class="card"><h2 class="place">${e(s.n)}</h2><p class="sub">${e(sub)} · ${e(snap.label)}</p>${ruler(s.n, snap.y)}
        ${s.p && !hc ? '<p>A people or culture of this time, with no fixed borders. Its edges on the map are rough guesses.</p>' : ''}
        <dl class="facts">${facts.map(([t, x]) => `<div><dt>${e(C.tagName(t))}</dt><dd>${e(x)}</dd></div>`).join('')}</dl>${sources([...(hc && hc.src || []), ...(ruler(s.n, snap.y) ? rulerSrc(s.n) : [])])}</article>`;
    } else {
      body = `<h2 class="hist-title">${e((local || snap).title)}</h2><p>${e((local || snap).text)}</p>${sources((local || snap).src || [])}`;
    }
    document.getElementById('h-info').innerHTML = `${body}
      ${!s && !quiz ? '<p class="hint">Tap any area to see who lived there. Slide or use ‹ › to move through time.</p>' : ''}
      <p class="fine">Borders are approximate, from historical-basemaps (André Ourednik).</p>`;
  }


  // ---------- the world history quiz ----------
  // Two kinds of question count toward mastery: questions written from the checked year stories (data/hist-quiz.js),
  // and "who ruled?" from the checked ruler lines (data/hist-rulers.js). Every answer shows its sources.
  // Rounds also mix in a few "find it on the old map" taps, for practice; those don't count toward stars.
  const ERAS = [
    { id: 'hw-old', name: 'The ancient world, to 500 CE', lo: -1e9, hi: 499 },
    { id: 'hw-mid', name: 'The Middle Ages, 500–1499', lo: 500, hi: 1499 },
    { id: 'hw-new', name: 'The modern world, 1500–2010', lo: 1500, hi: 1e9 },
  ];
  const ALL_ID = 'hw-all';
  // Each continent's own history quiz (data/hist-quiz-reg.js): topic 'hc-<region>', and one per era, 'hc-<region>-<n>'.
  // It holds that continent's own questions, the world questions about it (HIST_QUIZ_SHARED), and, for Europe, who ruled.
  const REG_NAME = { eu: 'Europe', as: 'Asia', af: 'Africa', oc: 'Australia and Oceania', sa: 'South America', na: 'North America' };
  const REG_ERAS = [
    { n: 0, name: 'The ancient world, to 500 CE', lo: -1e9, hi: 499 },
    { n: 1, name: 'The Middle Ages, 500–1449', lo: 500, hi: 1449 },
    { n: 2, name: '1450–1799', lo: 1450, hi: 1799 },
    { n: 3, name: '1800–1945', lo: 1800, hi: 1945 },
    { n: 4, name: '1946 to today', lo: 1946, hi: 1e9 },
  ];
  const regTopic = tid => { const m = /^hc-([a-z]+)(?:-(\d))?$/.exec(tid || ''); return m && { reg: m[1], era: m[2] == null ? null : REG_ERAS[+m[2]] }; };
  const regQs = reg => (window.HIST_QUIZ_REG || {})[reg] || [];
  // A continent has a quiz if it has its own questions or world questions shared to it (North America has only those).
  const hasReg = reg => regQs(reg).length > 0 || (((window.HIST_QUIZ_SHARED || {})[reg]) || []).length > 0;
  function topicsFor(tid) {
    const t = regTopic(tid);
    if (!t) return { all: { id: ALL_ID, name: 'World history' }, eras: ERAS };
    const name = 'History of ' + REG_NAME[t.reg];
    return { all: { id: 'hc-' + t.reg, name }, eras: REG_ERAS.map(e => ({ id: `hc-${t.reg}-${e.n}`, name: e.name, lo: e.lo, hi: e.hi })), reg: t.reg };
  }
  const MASTER_DAYS = 3, KEEP = 90 * 864e5;
  const cap = t => t[0].toUpperCase() + t.slice(1);
  let QS = null, round = null;
  function questions() {
    if (QS) return QS;
    if (!window.HIST_QUIZ || !window.HIST_SPAN) return {}; // not loaded yet: see ready()
    QS = {};
    for (const q of window.HIST_QUIZ || []) {
      const sn = SN().find(x => x.id === q.snap);
      // It's a geography game: no answer is ever a year. Such questions keep their place in the files (ids are positions).
      if (sn && !/^\d{3,4}( BCE| CE)?$/.test(q.a)) QS[q.id] = { kind: 'story', id: q.id, y: sn.y, snap: q.snap, q: q.q, a: q.a, wrong: q.wrong, kidWrong: (window.HIST_QUIZ_KID_WRONG || {})[q.id] };
    }
    for (const [reg, list] of Object.entries(window.HIST_QUIZ_REG || {}))
      list.forEach((q, k) => { if (q.skip) return; const id = `hc-${reg}-q${k}`; QS[id] = { kind: 'reg', reg, id, y: q.y, when: q.when, q: q.q, a: q.a, wrong: q.wrong, note: q.note, src: q.src, kid: !!q.kid, kidWrong: q.kidWrong, find: q.find, findQ: q.findQ }; });
    // Who ruled: only kingdoms with at least four ruling families, so the wrong answers are the same kingdom's
    // other families, none of which ruled it in the year asked.
    for (const r of window.HIST_RULERS || []) {
      const rs = r.reigns.filter(g => g[2]);
      const houses = [...new Set(rs.map(g => g[2]))];
      if (houses.length < 4) continue;
      for (const g of rs) {
        const [a, b] = g;
        if (Math.min(b, 2010) - a < 15) continue;
        const y = Math.round((a + Math.min(b, 2010)) / 2);
        if (rs.filter(h => h[0] <= y && y <= h[1]).length !== 1) continue;
        const sp = window.HIST_SPAN || {};
        const name = r.names.find(n => sp[n] && sp[n][0] <= y && y <= sp[n][1] + 100) || r.names[0];
        const id = 'hr-' + r.names[0].replace(/\W+/g, '') + '-' + a;
        const mine = stems(g[2]);
        const wrong = houses.filter(h => h !== g[2] && !stems(h).some(x => mine.includes(x)));
        if (wrong.length >= 3) QS[id] = { kind: 'ruler', id, y, name, names: r.names, a: g[2], wrong };
      }
    }
    return QS;
  }
  // The family words in a ruler line ("the Stuarts again" → stuar), so a wrong answer is never the same family renamed.
  const STOP = new Set(['house', 'again', 'branch', 'their', 'then', 'kings', 'king', 'with', 'split', 'rival', 'dukes', 'duke', 'family', 'last', 'under', 'kingdom', 'without', 'chosen', 'elected', 'from']);
  const stems = h => h.toLowerCase().replace(/[^a-zà-ž\s-]/g, ' ').split(/[\s-]+/).filter(w => w.length >= 4 && !STOP.has(w)).map(w => w.slice(0, 5));
  const theOf = n => /(Empire|Kingdom|Republic|Union|Commonwealth|States|Caliphate|Sultanate|Khanate|Confederation|Shogunate)$|^(Kingdom|Grand|Duchy|Principality|Republic|Holy|Empire)/i.test(n) ? 'the ' : '';
  const eraOf = y => ERAS.find(e => e.lo <= y && y <= e.hi);
  function idsIn(tid) {
    const t = regTopic(tid);
    if (!t) return Object.values(questions()).filter(q => q.kind !== 'reg' && (!tid || tid === ALL_ID || eraOf(q.y).id === tid)).map(q => q.id);
    const shared = new Set(((window.HIST_QUIZ_SHARED || {})[t.reg]) || []);
    // Kids get only the easy ones: famous things a six-year-old can picture (marked kid in the quiz files).
    if (C.kid()) {
      const kidShared = new Set(((window.HIST_QUIZ_KID_SHARED || {})[t.reg]) || []);
      return Object.values(questions()).filter(q => (q.kind === 'reg' ? q.reg === t.reg && q.kid : q.kind === 'story' && kidShared.has(q.id))
        && (!t.era || (t.era.lo <= q.y && q.y <= t.era.hi))).map(q => q.id);
    }
    return Object.values(questions()).filter(q => (q.kind === 'reg' ? q.reg === t.reg : q.kind === 'ruler' ? t.reg === 'eu' : shared.has(q.id))
      && (!t.era || (t.era.lo <= q.y && q.y <= t.era.hi))).map(q => q.id);
  }
  const cardKey = id => id + '|q';
  function mastered(p, id, now = Date.now()) {
    const c = p.cards[cardKey(id)];
    return !!(c && (c.days || []).length >= MASTER_DAYS && c.ok && now - c.ok < KEEP);
  }
  function status(p, tid = ALL_ID, now = Date.now()) {
    const ids = idsIn(tid);
    const done = ids.filter(id => mastered(p, id, now)).length;
    return { total: ids.length, done, star: ids.length > 0 && done === ids.length };
  }
  function dueCount(p, now = Date.now()) {
    const q = questions();
    return Object.entries(p.cards).filter(([k, c]) => q[k.split('|')[0]] && c.due <= now).length;
  }
  function checkStar(p) {
    const won = [];
    const regs = Object.keys(window.HIST_QUIZ_REG || {}).map(r => topicsFor('hc-' + r));
    for (const t of [{ id: ALL_ID, name: 'World history' }, ...ERAS, ...regs.flatMap(g => [g.all, ...g.eras])]) {
      if (status(p, t.id).star && !p.stars[t.id]) { p.stars[t.id] = { at: Date.now() }; won.push(t.name); }
    }
    return won;
  }
  // The data files the quiz needs, loaded once.
  const ready = () => Promise.all([script('data/hist-index.js'), script('data/hist-quiz.js'), script('data/hist-quiz-reg.js')]).then(() => { QS = null; questions(); });
  // Show a date's map with no names on it (they would give answers away).
  function stageSnap(i) {
    state.i = i; state.region = map.region; state.sel = null;
    map.clearMarks(); map.setCities([]); map.setFocus(''); // a place find leaves today's map set up
    return loadSnap(i).then(() => { paint(); map.setLabels([]); mark(null); map.fitAll(true); });
  }
  const snapIndexFor = y => { let k = 0; SN().forEach((s, j) => { if (s.y <= y) k = j; }); return k; };

  // ---------- topic screen ----------
  function topic(tid = ALL_ID) {
    const p = C.player();
    C.setScreen('topics');
    map.clearMarks(); map.setCities([]); map.setFocus('');
    C.show(`<p class="hint">Loading…</p>`);
    ready().then(() => {
      const T = topicsFor(tid);
      const era = T.eras.find(e => e.id === tid);
      const row = e => { const st = status(p, e.id); const pct = Math.round(100 * st.done / Math.max(1, st.total));
        return `<li><button class="topic" data-id="${e.id}"><span class="tname">${C.esc(e.name)}</span><span class="tmeta">${st.star ? '<span class="star">★</span>' : ''}<span class="bar"><span style="width:${pct}%"></span></span><span class="count">${st.done}/${st.total}</span></span></button></li>`; };
      const s = status(p, tid);
      C.show(`
        <div class="crumbs"><button class="link" id="w-up">‹ ${era ? C.esc(T.all.name) : 'Topics'}</button></div>
        <h1 class="screen-title">${era ? C.esc(era.name) : C.esc(T.all.name)}</h1>
        <p class="fine">Questions about what happened when${T.reg && T.reg !== 'eu' ? '' : ', and who ruled where'}. Every answer shows the Wikipedia articles it was checked against.</p>
        <div class="row"><button class="btn primary" id="w-practice">Practice this</button><button class="btn" id="w-slider">Time slider</button></div>
        ${era ? `<p class="fine">${s.done} of ${s.total} mastered.</p>` : `<p class="fine">${s.done} of ${s.total} mastered.</p><ul class="topics">${T.eras.filter(e => idsIn(e.id).length).map(row).join('')}</ul>`}`);
      document.getElementById('w-up').onclick = () => era ? topic(T.all.id) : C.topics();
      document.getElementById('w-practice').onclick = () => start(tid);
      document.getElementById('w-slider').onclick = () => { if (era) { state.i = snapIndexFor(Math.max(era.lo, -10000)); state.region = map.region; } explore(); };
      C.panel().querySelectorAll('.topic[data-id]').forEach(b => b.onclick = () => topic(b.dataset.id));
      stageSnap(snapIndexFor(era ? Math.min(Math.max(era.lo, -10000), 2010) : 1500)).then(() => map.setLabels(labels()));
    }).catch(() => { C.show(`<p>Couldn’t load the history questions. Check the connection and try again.</p><button class="btn" id="w-back">Back</button>`); document.getElementById('w-back').onclick = C.home; });
  }

  // ---------- a round ----------
  function start(tid) {
    ready().then(() => {
      const p = C.player(), now = Date.now(), ids = idsIn(tid);
      const size = C.age() < 8 ? 6 : C.age() < 12 ? 8 : 10;
      const due = ids.filter(id => p.cards[cardKey(id)] && p.cards[cardKey(id)].due <= now).sort((a, b) => SRS.R(p.cards[cardKey(a)], now) - SRS.R(p.cards[cardKey(b)], now));
      const fresh = C.shuffle(ids.filter(id => !p.cards[cardKey(id)])).slice(0, Math.max(2, size - due.length));
      let picks = due.slice(0, size).concat(fresh).slice(0, size);
      if (picks.length < size) picks = picks.concat(C.shuffle(ids.filter(id => !picks.includes(id))).slice(0, size - picks.length));
      const steps = C.shuffle(picks).map(id => ({ t: 'q', id }));
      // A few map taps, spread through the round.
      const era = topicsFor(tid).eras.find(e => e.id === tid);
      const dates = SN().map((s, j) => j).filter(j => { const y = SN()[j].y; return y >= -1500 && (!era || (era.lo <= y && y <= era.hi)); });
      // Kids: mostly map finds, filling the round when there are few easy questions.
      const nFind = C.kid() ? Math.max(3, size - picks.length) : C.age() < 8 ? 1 : 3;
      C.shuffle(dates).slice(0, nFind).forEach((j, k) => steps.splice(Math.min(steps.length, 2 + k * 3), 0, { t: 'find', snapI: j }));
      round = { tid, steps, i: 0, right: 0, wrong: 0, misses: [] };
      C.setScreen('quiz');
      if (C.kid()) {
        C.show(`${C.mapotaurSays('Today we travel through time. I have read every page of it, twice.')}<button class="btn primary big" id="begin">Begin</button>`);
        document.getElementById('begin').onclick = step;
      } else step();
    });
  }
  const bar = () => `<div class="qtop"><div class="progress"><div style="width:${(100 * round.i / round.steps.length).toFixed(1)}%"></div></div><button class="leave" data-leave type="button" aria-label="Leave this round">✕ Leave</button></div>`;
  function step() {
    if (!round) return;
    if (round.i >= round.steps.length) return end();
    const s = round.steps[round.i];
    map.layers.hl.innerHTML = '';
    if (s.t === 'find') return askFind(s);
    // Grown-ups answer some questions on the map: the answer is a place on today's map (find, findQ).
    const q = questions()[s.id];
    if (!C.kid() && q.findQ && placeFor(q.find)) return askPlace(s, q);
    askChoice(s);
  }
  function askChoice(s) {
    const q = questions()[s.id];
    s.t0 = Date.now();
    map.onTap = null;
    const i = q.kind === 'story' ? SN().findIndex(x => x.id === q.snap) : snapIndexFor(Math.min(q.y, 2010));
    const the = theOf(q.name || '');
    const text = q.kind === 'story' || q.kind === 'reg' ? q.q : `In ${q.y < 0 ? (-q.y) + ' BCE' : q.y}, who ruled ${the}${q.name}?`;
    // Kids choose between two, and the other one is plainly silly (kidWrong, else the first wrong answer).
    const opts = C.shuffle([q.a, ...(C.kid() ? [q.kidWrong || q.wrong[0]] : C.shuffle(q.wrong).slice(0, 3))]);
    C.show(`${bar()}<p class="eyebrow">${q.kind === 'story' ? C.esc(SN()[i].label) : q.kind === 'reg' ? C.esc(q.when || yr(q.y)) : 'Map of ' + C.esc(SN()[i].label)}</p><p class="prompt">${C.esc(text)}</p>
      <div class="choices">${opts.map(o => `<button class="choice" data-v="${C.esc(o)}">${C.esc(cap(o))}</button>`).join('')}</div>`);
    stageSnap(i);
    C.panel().querySelectorAll('.choice').forEach(b => b.onclick = () => {
      C.panel().querySelectorAll('.choice').forEach(x => x.disabled = true);
      const ok = b.dataset.v === q.a;
      b.classList.add(ok ? 'ok' : 'no');
      if (!ok) C.panel().querySelector(`.choice[data-v="${CSS.escape(q.a)}"]`).classList.add('ok');
      setTimeout(() => answerChoice(s, q, i, ok), ok ? 350 : 900);
    });
  }
  function grade(s, key, ok, label) {
    const p = C.player();
    const secs = (Date.now() - s.t0) / 1000;
    SRS.practiced(p, map.region);
    p.cards[key] = SRS.review(p.cards[key] || {}, !ok ? 1 : secs < 8 ? 4 : 3);
    p.history = (p.history || []).concat({ day: SRS.dayKey(), id: key, ok }).slice(-400);
    SRS.touch(p);
    ok ? round.right++ : round.wrong++;
    if (!ok) { round.misses.push(label); if (!s.retry) round.steps.splice(Math.min(round.steps.length, round.i + 4), 0, { ...s, retry: true }); }
  }
  const verdict = (ok, note) => ok ? `<p class="verdict ok">${C.pickLine(C.kid() ? ['Yes!', 'That’s it!', 'Right!'] : ['Right.', 'Correct.', 'Yes.'])}</p>` : `<p class="verdict no">${note}</p>`;
  function answerChoice(s, q, i, ok) {
    grade(s, cardKey(q.id), ok, q.kind === 'story' ? SN()[i].label : q.kind === 'reg' ? q.q : q.name);
    map.setLabels(labels());
    let body;
    if (q.kind === 'story') {
      state.sel = null;
      body = '<div id="h-info"></div>';
    } else if (q.kind === 'reg') {
      body = `<article class="card"><p class="sub">${C.esc(q.when || yr(q.y))}</p><p>${C.sayText(q.note, q.reg, new Set())}</p>${sources(q.src || [])}</article>`;
    } else {
      const src = (window.HIST_RULERS.find(r => r.names === q.names) || {}).src || [];
      body = `<article class="card"><h2 class="place">${C.esc(q.name)}</h2><p class="sub">Map of ${C.esc(SN()[i].label)}</p>${ruler(q.names[0], q.y) || ruler(q.name, q.y)}${sources(src)}</article>`;
      const sh = shapes.find(x => q.names.includes(x.n));
      if (sh) mark(sh);
    }
    C.show(`${bar()}${verdict(ok, q.kind === 'reg' ? `The answer: ${C.esc(q.a)}.` : `It was ${C.esc(q.a)}.`)}${body}<button class="btn primary big" id="next">Next</button>`);
    if (q.kind === 'story') infoBox(true);
    document.getElementById('next').onclick = () => { round.i++; step(); };
  }

  // ---------- find a place on today's map ----------
  // The places, from app.js (window.__places), on the continent in view.
  const places = () => (window.__places || {}).ITEMS || {};
  const placeFor = id => { const it = id && places()[id]; return it && it.region === map.region ? it : null; };
  function boxAround(it) {
    // The same framing as an ordinary "Find" question: the place's own topic, with a little room.
    const t = ((window.__places || {}).TOPIC || {})[it.topic];
    const bs = (t ? t.items : [it.id]).map(id => places()[id]).filter(Boolean).map(p => p.geo.b);
    bs.push(it.geo.b);
    const x0 = Math.min(...bs.map(b => b[0])), y0 = Math.min(...bs.map(b => b[1])), x1 = Math.max(...bs.map(b => b[2])), y1 = Math.max(...bs.map(b => b[3]));
    const px = Math.max((x1 - x0) * 0.08, (40 - (x1 - x0)) / 2), py = Math.max((y1 - y0) * 0.08, (40 - (y1 - y0)) / 2);
    return [x0 - px, y0 - py, x1 + px, y1 + py];
  }
  function askPlace(s, q) {
    const it = placeFor(q.find);
    const same = Object.values(places()).filter(o => o.kind === it.kind && o.region === it.region);
    // Cities: the fourteen nearest the answer get dots, as in an ordinary city question.
    const near = it.kind !== 'city' ? same : same.map(o => [o, Math.hypot(o.geo.pt[0] - it.geo.pt[0], o.geo.pt[1] - it.geo.pt[1])]).sort((a, b) => a[1] - b[1]).slice(0, 15).map(x => x[0]);
    const ids = near.map(o => o.id);
    s.t0 = Date.now();
    state.sel = null;
    map.clearMarks(); map.setLabels([]);
    map.svg.querySelectorAll('g.layer-hist').forEach(g => { g.style.display = 'none'; });
    map.setLayerMode(['country', 'state', 'city'].includes(it.kind) ? 'political' : 'physical');
    map.setFocus(it.kind);
    map.setCities(it.kind === 'city' ? near.map(o => ({ id: o.id, pt: o.geo.pt, cap: o.capRank })) : []);
    C.show(`${bar()}<p class="eyebrow">${C.esc(q.when || yr(q.y))}</p><p class="prompt" id="hq-ask">${C.esc(q.findQ)}</p><p class="hint">${it.kind === 'city' ? 'Tap its dot on today’s map.' : 'Tap it on today’s map.'} Pinch to zoom.</p>`);
    map.fit(boxAround(it), 30);
    map.onTap = (mx, my) => {
      if (!asking()) return;
      const hitId = map.hit(mx, my, ids);
      if (!hitId) return; // not one of the candidates: no penalty
      map.onTap = null;
      // A smaller place can sit inside the one asked for: a tap inside it still counts.
      const ok = hitId === it.id || (it.kind !== 'city' && map.hit(mx, my, [it.id]) === it.id);
      grade(s, cardKey(q.id), ok, q.q);
      map.mark(it.id, ok ? 'mark-ok' : 'mark');
      if (!ok) map.mark(hitId, 'mark-wrong');
      const nameIt = o => `${theOf(o.name)}${o.name}`;
      C.show(`${bar()}${verdict(ok, `That’s ${C.esc(nameIt(places()[hitId]))}. The answer, ${C.esc(it.name)}, is marked.`)}<article class="card"><h2 class="place">${C.esc(it.name)}</h2><p class="sub">${C.esc(q.when || yr(q.y))}</p><p>${C.sayText(q.note, q.reg, new Set())}</p>${sources(q.src || [])}</article><button class="btn primary big" id="next">Next</button>`);
      document.getElementById('next').onclick = () => { round.i++; step(); };
    };
  }

  // Find it: a kingdom or empire with a checked card, big enough to tap, shown once on that date's map.
  function findTarget() {
    const snap = SN()[state.i];
    const seen = {};
    for (const s of shapes) seen[nameOf(s)] = (seen[nameOf(s)] || 0) + 1;
    const own = s => (window.HIST_CARDS || {})[s.n];
    const ok = s => {
      if (s.claim || s.over || s.p) return false; // kingdoms and empires only: peoples' edges are guesses
      if (s.o.home === undefined) s.o.home = onLand(s.c[0], s.c[1]);
      if (!s.o.home || seen[nameOf(s)] !== 1 || /\(/.test(nameOf(s))) return false;
      const w = (s.b[2] - s.b[0]) * map.k, h = (s.b[3] - s.b[1]) * map.k;
      if (Math.min(w, h) < 28) return false;
      if (s.info) return !!(s.info.src && s.info.src.length);
      const c = own(s);
      if (c && /people|culture|tribe|nomad|horde/i.test(c.sub || '')) return false;
      return !!(c && c.src && c.src.length && !(snap.y >= 1800 && !c.modern && C.countryNamed(s.n)));
    };
    const ok2 = shapes.filter(ok);
    // Kids get one of the three biggest, easiest to find and to tap.
    if (C.kid()) { const area = s => (s.b[2] - s.b[0]) * (s.b[3] - s.b[1]); return C.shuffle(ok2.sort((a, b) => area(b) - area(a)).slice(0, 3))[0] || null; }
    return C.shuffle(ok2)[0] || null;
  }
  // Is a find still on screen? Leaving a round doesn't clear the map's tap handler, so a later tap must do nothing.
  const asking = () => !!document.getElementById('hq-ask');
  function askFind(s) {
    C.show(`${bar()}<p class="hint">Loading the map…</p>`);
    stageSnap(s.snapI).then(() => {
      const target = s.target ? shapes.find(x => x.n === s.target) : findTarget();
      if (!target) { round.steps.splice(round.i, 1); return step(); }
      s.target = target.n; s.t0 = Date.now();
      const snap = SN()[state.i];
      C.show(`${bar()}<p class="eyebrow">${C.esc(snap.label)}</p><p class="prompt" id="hq-ask">Find ${theOf(nameOf(target))}<b>${C.esc(nameOf(target))}</b></p><p class="hint">The map shows ${C.esc(snap.label)}, with no names. Tap it.</p>`);
      map.onTap = (mx, my) => {
        if (!asking()) return;
        const hitS = hit(mx, my);
        if (!hitS) return;
        map.onTap = null;
        const ok = hitS === target || nameOf(hitS) === nameOf(target);
        ok ? round.right++ : round.wrong++;
        if (!ok) round.misses.push(nameOf(target));
        state.sel = target; mark(target);
        if (!ok) { const w = document.createElementNS(NS, 'path'); w.setAttribute('d', hitS.d); w.setAttribute('class', 'h-wrong'); map.layers.hl.appendChild(w); }
        map.setLabels(labels());
        C.show(`${bar()}${verdict(ok, `That’s ${C.esc(nameOf(hitS))}. ${C.esc(nameOf(target))} is outlined.`)}<div id="h-info"></div><button class="btn primary big" id="next">Next</button>`);
        infoBox(true);
        document.getElementById('next').onclick = () => { round.i++; step(); };
      };
    });
  }
  function end() {
    const r = round, p = C.player();
    const won = checkStar(p);
    SRS.touch(p);
    map.onTap = null; map.layers.hl.innerHTML = '';
    if (state.i != null) stageSnap(state.i).then(() => map.setLabels(labels())); // back to the old map, in case the last find was on today's
    const total = r.right + r.wrong;
    C.show(`${C.kid() ? C.mapotaurSays(r.right / Math.max(1, total) > .8 ? 'You know your centuries. The ages are pleased.' : 'History is long. We will walk it together, a little each day.') : ''}
      <h1 class="screen-title">${C.kid() ? 'Round done' : 'Done'}</h1>
      <p class="score"><b>${r.right}</b> of ${total} right</p>
      ${won.length ? C.starHTML(won) : ''}
      ${window.Artifacts ? Artifacts.wonHTML(Artifacts.check(p)) : ''}
      ${r.misses.length ? `<p class="fine">Coming back soon: ${[...new Set(r.misses)].map(C.esc).join(', ')}</p>` : ''}
      <div class="row"><button class="btn primary" id="w-again">Back to ${C.esc(topicsFor(r.tid).all.name.replace(/^World/, 'world'))}</button><button class="btn" id="w-home">Home</button></div>`);
    document.getElementById('w-again').onclick = () => topic(r.tid);
    document.getElementById('w-home').onclick = C.home;
    round = null;
  }

  window.HistWorld = { init: c => { C = c; map = c.map; }, has, mastered: (p, id) => mastered(p, id), hasReg, explore, topic, status: (p, tid) => status(p, tid), ready, dueCount };
})();
