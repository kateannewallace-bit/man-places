// The ancient world: four moments on the Europe and Africa maps (Explore → History).
// Borders come from data/ancient-<region>.js, loaded the first time; the cards and stories from data/ancient.js.
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  let C = null, map = null, group = null, shapes = [], nodes = [];
  let state = { snap: 'bc500', sel: null };
  const loading = {};

  const has = r => r === 'eu' || r === 'af';
  function load(r) {
    if (window.ANCIENT_GEO && window.ANCIENT_GEO[r]) return Promise.resolve();
    if (loading[r]) return loading[r];
    const v = (document.querySelector('script[src*="js/app.js"]').src.split('?')[1]) || '';
    return (loading[r] = new Promise((ok, fail) => {
      const s = document.createElement('script');
      s.src = `data/ancient-${r}.js` + (v ? '?' + v : '');
      s.onload = ok; s.onerror = () => { delete loading[r]; fail(); };
      document.head.appendChild(s);
    }));
  }
  // The card for a name on a date: one entry, or a list with from/to (Greece in 1500 BCE is Mycenaean).
  const order = id => window.ANCIENT_SNAPS.findIndex(s => s.id === id);
  function info(n, snap) {
    const e = window.ANCIENT_STATES[n];
    if (!e) return null;
    if (!Array.isArray(e)) return e;
    const o = order(snap);
    return e.find(x => !x.from || (order(x.from) <= o && o <= order(x.to))) || null;
  }

  function ensureLayer() {
    const id = 'ancclip-' + map.region;
    if (group && group.isConnected && group.getAttribute('clip-path') === `url(#${id})`) return;
    const defs = map.svg.querySelector('defs');
    if (!map.svg.querySelector('#' + id)) {
      const clip = document.createElementNS(NS, 'clipPath'); clip.id = id;
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', GEO.context + Object.values(GEO.f).filter(f => f.k === 'country').map(f => f.d).join(''));
      clip.appendChild(p); defs.appendChild(clip);
    }
    if (group) group.remove();
    group = document.createElementNS(NS, 'g');
    group.setAttribute('class', 'layer-hist');
    group.setAttribute('clip-path', `url(#${id})`);
    map.layers.land.after(group);
  }
  function paint() {
    ensureLayer();
    map.setLayerMode('history');
    shapes = window.ANCIENT_GEO[map.region][state.snap].map(s => ({ ...s, info: info(s.n, state.snap) }));
    group.innerHTML = '';
    // Peoples first, then kingdoms and empires on top, biggest first.
    const sorted = [...shapes.filter(s => !s.info), ...shapes.filter(s => s.info)];
    nodes = sorted.map(s => {
      const n = document.createElementNS(NS, 'path');
      n.setAttribute('d', s.d);
      n.setAttribute('class', 'hr ' + (s.info ? 'anc-state' : 'anc-people'));
      if (s.info) n.style.fill = s.info.c;
      n._s = s;
      group.appendChild(n);
      return n;
    });
  }
  function labels() {
    const L = [];
    for (const s of shapes) {
      const w = s.b[2] - s.b[0], h = s.b[3] - s.b[1];
      if (s.info) L.push({ x: s.c[0], y: s.c[1], text: s.info.short || s.info.name, size: 13, cls: 'country hist', rank: -s.a, fitW: w * 1.5, fitH: h, small: true, always: s.a > 4000 });
      else L.push({ x: s.c[0], y: s.c[1], text: s.n, size: 11, cls: 'phys anc-people', rank: 1e6 - s.a, fitW: w, minZ: s.a > 2500 ? 0 : s.a > 600 ? 1.4 : 2.2 });
    }
    return L;
  }
  function hit(mx, my) {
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
    C.show(`<div class="crumbs"><button class="link" id="x-home">‹ Home</button></div><p class="hint">Loading old borders…</p>`);
    document.getElementById('x-home').onclick = C.home;
    load(map.region).then(render).catch(() => {
      C.show(`<p>Couldn’t load the history maps. Check the connection and try again.</p><button class="btn" id="x-home">Back</button>`);
      document.getElementById('x-home').onclick = C.home;
    });
  }
  function render() {
    const snaps = window.ANCIENT_SNAPS;
    C.show(`
      <div class="crumbs"><button class="link" id="x-home">‹ Home</button></div>
      <div class="seg"><button id="x-pol">Political</button><button id="x-phy">Physical</button><button class="on">History</button></div>
      <div class="seg anc-snaps">${snaps.map(s => `<button data-snap="${s.id}" class="${s.id === state.snap ? 'on' : ''}">${s.label}</button>`).join('')}</div>
      <div id="h-info"></div>`);
    document.getElementById('x-home').onclick = C.home;
    document.getElementById('x-pol').onclick = () => C.exploreLayer('political');
    document.getElementById('x-phy').onclick = () => C.exploreLayer('physical');
    document.querySelectorAll('[data-snap]').forEach(b => b.onclick = () => {
      state.snap = b.dataset.snap; state.sel = null;
      document.querySelectorAll('[data-snap]').forEach(x => x.classList.toggle('on', x === b));
      draw();
    });
    map.onTap = (mx, my) => { state.sel = hit(mx, my); mark(state.sel); infoBox(); };
    draw();
  }
  function draw() {
    paint();
    map.setLabels(labels());
    mark(null);
    infoBox();
  }
  function infoBox() {
    const snap = window.ANCIENT_SNAPS.find(s => s.id === state.snap), s = state.sel, e = C.esc;
    let body;
    if (s && s.info) {
      body = `<article class="card"><h2 class="place">${e(s.info.name)}</h2><p class="sub">${e(s.info.sub)} · ${e(snap.label)}</p>
        <dl class="facts">${s.info.facts.map(([t, x]) => `<div><dt>${e(C.tagName(t))}</dt><dd>${e(x)}</dd></div>`).join('')}</dl></article>`;
    } else if (s) {
      body = `<article class="card"><h2 class="place">${e(s.n)}</h2><p class="sub">A people of ${e(snap.label)}</p>
        <p>One of the peoples living here at the time, with no kingdom or fixed borders. Its edges on the map are rough guesses.</p></article>`;
    } else {
      body = `<h2 class="hist-title">${e(snap.title)}</h2><p>${e(snap.text)}</p>`;
    }
    const kingdoms = [...new Map(shapes.filter(x => x.info).map(x => [x.info.name, x.info])).values()];
    const legend = `<div class="legend">${kingdoms.map(k => `<span class="chip"><i class="sw" style="background:${k.c}"></i>${e(k.short || k.name)}</span>`).join('')}<span class="chip"><i class="sw anc-people"></i>Other peoples</span></div>`;
    document.getElementById('h-info').innerHTML = `${body}${legend}
      ${!s ? '<p class="hint">Tap any area to learn who lived there.</p>' : ''}
      <p class="fine">Borders are approximate, from historical-basemaps (André Ourednik).</p>`;
  }

  window.Ancient = { init: c => { C = c; map = c.map; }, has, explore };
})();
