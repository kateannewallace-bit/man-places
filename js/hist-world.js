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
      ${map.region === 'na' ? '<p class="fine"><button class="link" id="x-us">How the U.S. grew, year by year ›</button></p>' : ''}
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
  function infoBox() {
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
      ${!s ? '<p class="hint">Tap any area to see who lived there. Slide or use ‹ › to move through time.</p>' : ''}
      <p class="fine">Borders are approximate, from historical-basemaps (André Ourednik).</p>`;
  }

  window.HistWorld = { init: c => { C = c; map = c.map; }, has, explore };
})();
