// The map: an SVG drawn from data/geo.js, with pinch zoom, pan, highlights and labels.
// Map units come from tools/build_geo.py (already projected). Screen pixels are CSS pixels.
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };

  // Which layer each kind of feature sits in, bottom to top.
  const LAYER = { sea: 'sea', lake: 'lake', country: 'land', state: 'state', range: 'phys', desert: 'phys', plain: 'phys',
    peninsula: 'phys', island: 'phys', river: 'river', peak: 'point', city: 'point',
    road: 'river', spot: 'point', region: 'phys', route: 'river', battle: 'point' };  // (road, spot, region, route, battle: the Spotlight maps)

  // A piece of land smaller than this on screen is dust: it stays hidden until you zoom in far enough.
  const FINE_PX = 4;
  // Zoomed in this far (times the whole-map view), outlines swap to the detailed copy; back below HD_OFF.
  const HD_ON = 3, HD_OFF = 2;
  const VER = ((document.currentScript && document.currentScript.src.match(/[?&]v=(\d+)/)) || [])[1] || '';
  const hdLoading = {};
  function loadHD(key, done) {
    if (hdLoading[key]) return hdLoading[key].push(done);
    hdLoading[key] = [done];
    const s = document.createElement('script');
    s.src = `data/hd/geo-${key}.js?v=${VER}`;
    s.onload = () => { const cbs = hdLoading[key]; hdLoading[key] = []; cbs.forEach(f => f()); };
    s.onerror = () => { /* offline or missing: the simpler outlines stay */ };
    document.head.appendChild(s);
  }
  function pieces(d) {
    return d.split(/(?=M)/).filter(Boolean).map(sp => {
      const n = sp.match(/-?[\d.]+/g).map(Number);
      let a = 0;
      for (let i = 0; i < n.length; i += 2) {
        const j = (i + 2) % n.length;
        a += n[i] * n[j + 1] - n[j] * n[i + 1];
      }
      return { d: sp, a: Math.abs(a) / 2 };
    });
  }

  class MapView {
    constructor(host) {
      this.host = host;
      this.svg = el('svg', { class: 'map', 'aria-label': 'Map' }, host);
      const defs = el('defs', {}, this.svg);
      // Gentle textures so mountains and deserts read as land, not as borders.
      const hatch = el('pattern', { id: 'pat-range', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(35)' }, defs);
      el('line', { x1: 0, y1: 0, x2: 0, y2: 6, class: 'pat-range-line' }, hatch);
      const dots = el('pattern', { id: 'pat-desert', width: 5, height: 5, patternUnits: 'userSpaceOnUse' }, defs);
      el('circle', { cx: 1.5, cy: 1.5, r: 0.55, class: 'pat-desert-dot' }, dots);
      // Engraved water lines, for the old-atlas look.
      const waves = el('pattern', { id: 'pat-wave', width: 14, height: 5, patternUnits: 'userSpaceOnUse' }, defs);
      el('rect', { width: 14, height: 5, class: 'pat-wave-bg' }, waves);
      el('path', { d: 'M0,2.5Q3.5,1.3 7,2.5T14,2.5', class: 'pat-wave-line' }, waves);

      this.world = el('g', { class: 'world' }, this.svg);
      this.labelLayer = el('g', { class: 'labels' }, this.svg);
      this.load(window.GEO);
      this.k = 1; this.tx = 0; this.ty = 0;
      this.mode = 'explore';
      this.onTap = null;
      this.onTrace = null; // (what, mx, my) while one finger draws a line: 'start', 'move', 'end', or 'drop' when a second finger lands
      if (document.fonts) document.fonts.ready.then(() => { this._tw = {}; if (this.labels.length) this.drawLabels(); });
      this.labels = [];
      this._pointers = new Map();
      this._bind();
      this.resize();
      new ResizeObserver(() => this.resize()).observe(host);
    }

    // Draws a region's map data (each continent has its own, in its own projection).
    load(G) {
      this.world.innerHTML = '';
      this.W = G.w; this.H = G.h;
      el('rect', { x: -400, y: -400, width: G.w + 800, height: G.h + 800, class: 'ocean' }, this.world);
      this.layers = {};
      for (const name of ['sea', 'ctx', 'land', 'state', 'lake', 'phys', 'river', 'hl', 'flow', 'point', 'hit'])
        this.layers[name] = el('g', { class: 'layer-' + name }, this.world);
      this.fine = []; this.parts = {};
      this.G = G; this.hdOn = false; this._hdData = null; clearTimeout(this._hdT);
      this.split(G.context, { class: 'ctx' }, this.layers.ctx);
      el('path', { d: G.lakes, class: 'lake-all' }, this.layers.lake);
      this.nodes = {};
      // Each country gets one of six pale tints, never the same as a neighbor's (neighbors: boxes that touch).
      const tint = {}, cs = Object.keys(G.f).filter(id => G.f[id].k === 'country').sort((a, b) => G.f[b].a - G.f[a].a);
      const near = (a, b) => a[0] - 0.5 < b[2] && b[0] - 0.5 < a[2] && a[1] - 0.5 < b[3] && b[1] - 0.5 < a[3];
      for (const id of cs) {
        const used = new Set(cs.filter(o => tint[o] != null && near(G.f[id].b, G.f[o].b)).map(o => tint[o]));
        let t = [0, 1, 2, 3, 4, 5].find(i => !used.has(i));
        if (t == null) t = cs.indexOf(id) % 6;
        tint[id] = t;
      }
      for (const id in G.f) {
        const f = G.f[id];
        const layer = this.layers[LAYER[f.k] || 'phys'];
        let n;
        if (f.d && (f.k === 'country' || f.k === 'state')) {
          const r = this.split(f.d, { class: 'f k-' + f.k + (tint[id] != null ? ' t' + tint[id] : ''), 'data-id': id }, layer);
          n = r.main; this.parts[id] = r.parts;
        } else if (f.d) n = el('path', { d: f.d, class: 'f k-' + f.k, 'data-id': id }, layer);
        else n = el('circle', { cx: f.pt[0], cy: f.pt[1], r: f.r, class: 'f k-' + f.k + ' pt', 'data-id': id }, layer);
        this.nodes[id] = n;
      }
      this._flow(G);
      // Country outlines drawn again on top of the state lines, so national borders stay crisp.
      this.borders = el('g', { class: 'layer-borders' }, this.world);
      for (const id in G.f) if (G.f[id].k === 'country') this.split(G.f[id].d, { class: 'border' }, this.borders);
      this.layers.point.parentNode.appendChild(this.layers.point);
      this.cityNodes = {}; this._cityF = {};
      this.labels = []; if (this.labelLayer) this.labelLayer.innerHTML = '';
      this._lastFit = null;
    }
    // Small arrows that show which way the rivers run (data/river-arrows.js); more of them come in as you zoom.
    _flow(G) {
      const reg = Object.keys(window.GEOS || {}).find(k => GEOS[k] === G);
      this.svg.dataset.region = reg || '';
      const steps = {};
      for (const [e, x, y, a] of (window.RIVER_ARROWS || {})[reg] || []) {
        const g = steps[e] || (steps[e] = el('g', {}, this.layers.flow));
        el('path', { d: 'M-2.6,-2.3L3,0L-2.6,2.3L-1.3,0Z', class: 'flow' }, el('g', { transform: `translate(${x},${y}) rotate(${a})` }, g));
      }
      for (const e in steps) {
        const minK = +e ? Math.pow(2, +e) : 0;
        this.fine.push({ g: steps[e], minK }); steps[e].style.visibility = this.k >= minK ? '' : 'hidden';
      }
    }
    setGeo(G) { this.load(G); this.fitAll(false); }
    // Draws a shape's big pieces in one path and its tiny pieces (islets, slivers) in groups
    // that only show once the piece would be at least FINE_PX across on screen.
    split(d, attrs, layer) {
      const { big, byZoom } = this._pieceGroups(d), parts = [];
      const main = el('path', Object.assign({}, attrs, { d: big.join('') }), layer);
      for (const e in byZoom) parts.push(el('path', Object.assign({}, attrs, { d: byZoom[e].join('') }), this._fineGroup(layer, e)));
      return { main, parts };
    }
    _fineGroup(layer, e) {
      const key = '_fine' + e;
      let g = layer[key];
      if (!g) {
        g = layer[key] = el('g', { class: 'fine' }, layer); this.fine.push({ g, minK: Math.pow(2, +e) });
        g.style.visibility = this.k >= Math.pow(2, +e) ? '' : 'hidden';
      }
      return g;
    }
    _pieceGroups(d) {
      const big = [], byZoom = {};
      const all = pieces(d || '');
      // A place made only of tiny islands (Tonga, Kiribati) still shows its biggest one at every zoom.
      const keep = all.every(p => FINE_PX / Math.sqrt(Math.max(p.a, 1e-6)) > 0.25) ? all.reduce((m, p) => (!m || p.a > m.a ? p : m), null) : null;
      for (const p of all) {
        if (p === keep) { big.push(p.d); continue; }
        const minK = FINE_PX / Math.sqrt(Math.max(p.a, 1e-6));
        if (minK <= 0.25) { big.push(p.d); continue; }
        const e = Math.ceil(Math.log2(minK));
        (byZoom[e] = byZoom[e] || []).push(p.d);
      }
      return { big, byZoom };
    }

    // ---------- detail when zoomed in ----------
    // Each continent has a detailed copy of its land, state, lake and island outlines (tools/build_geo.py --hd).
    // It loads the first time you zoom in past HD_ON and swaps in once zooming settles; zoomed back out, the light outlines return.
    _checkHD() {
      clearTimeout(this._hdT);
      this._hdT = setTimeout(() => {
        if (!this.G || !this.vw) return;
        // Swapping thousands of outlines takes a moment; never while a finger or animation is moving the map.
        if (this._live || this._pointers.size) return this._checkHD();
        const z = this.k / Math.min(this.vw / this.W, this.vh / this.H);
        const want = this.hdOn ? z >= HD_OFF : z >= HD_ON;
        if (want === this.hdOn) return;
        const key = Object.keys(window.GEOS || {}).find(k => GEOS[k] === this.G);
        if (!key) return;
        const H = (window.GEOHD || {})[key];
        if (want && !H) return loadHD(key, () => this._checkHD());
        this._swapHD(want ? H : null);
      }, 180);
    }
    _swapHD(H) {
      const G = this.G, data = H || this._hdData;
      if (!data) return;
      // A detailed shape can be built from others ("join": Canada from its provinces).
      const hd = id => { const h = H && H.f[id]; return h && (h.join ? h.join.map(j => (H.f[j] || {}).d || '').join('') : h.d); };
      const dOf = id => (H ? hd(id) : G.f[id].d);
      const clear = layer => { for (const c of [...layer.children]) { if (c.classList.contains('fine')) c.innerHTML = ''; else c.remove(); } };
      for (const id in data.f) {
        const f = G.f[id], n = this.nodes[id];
        if (!f || !n || !f.d) continue;
        if (f.k === 'country' || f.k === 'state') {
          for (const q of this.parts[id] || []) q.remove();
          const { big, byZoom } = this._pieceGroups(dOf(id));
          n.setAttribute('d', big.join(''));
          const attrs = { class: n.getAttribute('class'), 'data-id': id };
          this.parts[id] = Object.keys(byZoom).map(e => el('path', Object.assign({}, attrs, { d: byZoom[e].join('') }), this._fineGroup(n.parentNode, e)));
        } else n.setAttribute('d', dOf(id));
        // An "open" lake: the detailed land already shows its shore, so its own outline is drawn only when highlighted.
        n.classList.toggle('hd-open', !!(H && H.f[id].open));
      }
      clear(this.borders);
      for (const id in G.f) {
        if (G.f[id].k !== 'country') continue;
        // A separate border line ("bd") when the shape's own outline would also trace inner borders (Canada's provinces).
        if (H && H.f[id] && H.f[id].bd) el('path', { d: H.f[id].bd, class: 'border' }, this.borders);
        else this.split(H && H.f[id] ? hd(id) : G.f[id].d, { class: 'border' }, this.borders);
      }
      clear(this.layers.ctx);
      this.split(H ? H.context : G.context, { class: 'ctx' }, this.layers.ctx);
      // A shape drawn underneath in a neighbor's color (Mexico), so two sources' borders don't leave a strip of water.
      for (const u of this.layers.land.querySelectorAll('.hd-under')) u.remove();
      if (H && H.under && this.nodes[H.under.as]) {
        const as = this.nodes[H.under.as];
        const cls = (as.getAttribute('class') || '').split(' ').filter(c => !/^mark/.test(c)).join(' ') + ' hd-under';
        this.layers.land.insertBefore(el('path', { d: H.under.d, class: cls }), this.layers.land.firstChild);
        const [a, b] = H.under.below || [], na = this.nodes[a], nb = this.nodes[b];
        if (na && nb && na.parentNode === nb.parentNode) nb.parentNode.insertBefore(na, nb);
      }
      const lakes = this.layers.lake.querySelector('.lake-all');
      if (lakes) lakes.setAttribute('d', H ? H.lakes : G.lakes);
      this.hdOn = !!H; if (H) this._hdData = H;
    }

    // ---------- view ----------
    resize() {
      const r = this.host.getBoundingClientRect();
      const changed = r.width !== this.vw || r.height !== this.vh;
      this.vw = r.width; this.vh = r.height;
      this.svg.setAttribute('viewBox', `0 0 ${this.vw} ${this.vh}`);
      if (changed && this._lastFit) this.fit(this._lastFit.box, this._lastFit.pad, false);
      else this.apply();
    }
    // Room the bottom or side panel takes; fit() keeps places out from under it.
    setInsets(ins) { this.insets = ins; }
    fit(box, pad = 40, animate = true) {
      if (this.fixed) { box = [0, 0, this.W, this.H]; pad = 10; animate = false; }
      this._lastFit = { box, pad };
      const ins = Object.assign({ top: 0, right: 0, bottom: 0, left: 0 }, this.insets || {});
      pad = Math.min(pad, Math.max(8, Math.min(this.vw - ins.left - ins.right, this.vh - ins.top - ins.bottom) * 0.08)); // thin margins when a phone leaves little room
      const aw = Math.max(80, this.vw - ins.left - ins.right - pad * 2);
      const ah = Math.max(80, this.vh - ins.top - ins.bottom - pad * 2);
      const bw = Math.max(box[2] - box[0], 1), bh = Math.max(box[3] - box[1], 1);
      const k = Math.min(aw / bw, ah / bh, this.maxK());
      const cx = (box[0] + box[2]) / 2, cy = (box[1] + box[3]) / 2;
      const tx = ins.left + pad + aw / 2 - cx * k;
      const ty = ins.top + pad + ah / 2 - cy * k;
      this.animateTo(k, tx, ty, animate ? 450 : 0);
    }
    fitAll(animate) { this.fit([0, 0, this.W, this.H], 10, animate); }
    minK() { return Math.min(this.vw / this.W, this.vh / this.H) * 0.7; }
    maxK() { return Math.min(this.vw / this.W, this.vh / this.H) * 60; }
    animateTo(k, tx, ty, ms) {
      cancelAnimationFrame(this._anim);
      if (!ms || document.hidden) { this._animating = this._live = false; this.k = k; this.tx = tx; this.ty = ty; return this.apply(); }
      const k0 = this.k, x0 = this.tx, y0 = this.ty, t0 = performance.now();
      this._animating = true; this._goLive();
      // Zoom in log space so it feels even.
      const step = now => {
        const t = Math.min(1, (now - t0) / ms), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const kk = Math.exp(Math.log(k0) + (Math.log(k) - Math.log(k0)) * e);
        // keep the path straight on screen: interpolate the map point at the view center
        const cxs = this.vw / 2, cys = this.vh / 2;
        const m0 = [(cxs - x0) / k0, (cys - y0) / k0], m1 = [(cxs - tx) / k, (cys - ty) / k];
        const mx = m0[0] + (m1[0] - m0[0]) * e, my = m0[1] + (m1[1] - m0[1]) * e;
        this.k = kk; this.tx = cxs - mx * kk; this.ty = cys - my * kk;
        this.apply();
        if (t < 1) this._anim = requestAnimationFrame(step);
        else { this._animating = false; this._endLive(); }
      };
      this._anim = requestAnimationFrame(step);
    }
    apply() {
      // Locked to the continent: the middle of the part you can see (not what's under the panel) never leaves this map's frame, so you can't drag off into the stretched edges.
      const ins = this.insets || {};
      const mx = ((ins.left || 0) + this.vw - (ins.right || 0)) / 2, my = ((ins.top || 0) + this.vh - (ins.bottom || 0)) / 2;
      const cx = (mx - this.tx) / this.k, cy = (my - this.ty) / this.k;
      const qx = Math.max(0, Math.min(this.W, cx)), qy = Math.max(0, Math.min(this.H, cy));
      if (qx !== cx) this.tx = mx - qx * this.k;
      if (qy !== cy) this.ty = my - qy * this.k;
      // While a finger, wheel or animation is moving the map, the picture already drawn is slid and scaled
      // (the graphics chip does that almost for free); the map is redrawn sharp once it pauses or ends,
      // or sooner if the view has moved far from the last sharp picture.
      if (!this._live || this._ck == null) return this._commit();
      const sc = this.k / this._ck, dx = this.tx - this._ctx * sc, dy = this.ty - this._cty * sc;
      const far = sc < 0.5 || sc > 3 || Math.abs(dx) > this.vw * 0.6 || Math.abs(dy) > this.vh * 0.6;
      if (far && performance.now() - this._lastCommit > 500) return this._commit(true);
      this.svg.style.transform = `translate(${dx}px,${dy}px) scale(${sc})`;
      clearTimeout(this._idleT);
      // A pause with fingers still down keeps the slid picture: a sharp redraw then would stall the next move.
      this._idleT = setTimeout(() => { if (this._pointers.size || this._animating) return; this._live = false; this._commit(); }, 180);
    }
    // Draws the map sharp at the current view.
    _commit(keepLive) {
      clearTimeout(this._idleT);
      if (!keepLive && !this._pointers.size && !this._animating) this._live = false;
      this.svg.style.transform = '';
      this.world.setAttribute('transform', `translate(${this.tx},${this.ty}) scale(${this.k})`);
      this.svg.style.setProperty('--k', this.k);
      for (const b of this.fine || []) b.g.style.visibility = this.k >= b.minK ? '' : 'hidden';
      this.drawLabels();
      this._checkHD();
      this._ck = this.k; this._ctx = this.tx; this._cty = this.ty; this._lastCommit = performance.now();
    }
    // A gesture is under way: cheap moves until it ends.
    _goLive() { this._live = true; }
    _endLive() { this._live = false; this._commit(); }
    toMap(sx, sy) { return [(sx - this.tx) / this.k, (sy - this.ty) / this.k]; }
    toScreen(mx, my) { return [mx * this.k + this.tx, my * this.k + this.ty]; }
    zoomAt(sx, sy, factor) {
      if (this.fixed) return;
      const k = Math.max(this.minK(), Math.min(this.maxK(), this.k * factor));
      const [mx, my] = this.toMap(sx, sy);
      this.k = k; this.tx = sx - mx * k; this.ty = sy - my * k;
      this._lastFit = null;
      this.apply();
    }

    // ---------- gestures ----------
    _bind() {
      const s = this.svg;
      // Measured against the map's frame, which never moves (the picture itself slides during a gesture).
      const pos = e => { const r = this.host.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      s.addEventListener('pointerdown', e => {
        s.setPointerCapture(e.pointerId);
        this._pointers.set(e.pointerId, pos(e));
        if (this._pointers.size === 1) this._tap = { p: pos(e), t: Date.now(), moved: false };
        else this._tap = null;
        cancelAnimationFrame(this._anim); this._animating = false;
        if (this.onTrace) { if (this._pointers.size === 1) { this._tracing = true; this.onTrace('start', ...this.toMap(...pos(e))); } else if (this._tracing) { this._tracing = false; this.onTrace('drop'); } }
      });
      s.addEventListener('pointermove', e => {
        if (!this._pointers.has(e.pointerId)) return;
        const prev = [...this._pointers.values()];
        const p = pos(e);
        const old = this._pointers.get(e.pointerId);
        this._pointers.set(e.pointerId, p);
        if (this._tap && Math.hypot(p[0] - this._tap.p[0], p[1] - this._tap.p[1]) > 8) this._tap.moved = true;
        if (this.fixed) return;
        if (this.onTrace && this._pointers.size === 1) { if (this._tracing) this.onTrace('move', ...this.toMap(...p)); return; }
        if (this._pointers.size === 1) {
          if (this._tap && !this._tap.moved) return;
          this._goLive();
          this.tx += p[0] - old[0]; this.ty += p[1] - old[1]; this._lastFit = null; this.apply();
        } else if (this._pointers.size === 2) {
          const now = [...this._pointers.values()];
          const d0 = Math.hypot(prev[0][0] - prev[1][0], prev[0][1] - prev[1][1]);
          const d1 = Math.hypot(now[0][0] - now[1][0], now[0][1] - now[1][1]);
          const c0 = [(prev[0][0] + prev[1][0]) / 2, (prev[0][1] + prev[1][1]) / 2];
          const c1 = [(now[0][0] + now[1][0]) / 2, (now[0][1] + now[1][1]) / 2];
          this._goLive();
          this.tx += c1[0] - c0[0]; this.ty += c1[1] - c0[1];
          if (d0 > 0) this.zoomAt(c1[0], c1[1], d1 / d0); else this.apply();
        }
      });
      const end = e => {
        if (!this._pointers.has(e.pointerId)) return;
        this._pointers.delete(e.pointerId);
        if (this._tracing) { this._tracing = false; if (this.onTrace) this.onTrace('end'); }
        if (this._tap && !this._tap.moved && Date.now() - this._tap.t < 600 && this.onTap) {
          const [mx, my] = this.toMap(...this._tap.p);
          this.onTap(mx, my, this._tap.p);
        }
        this._tap = null;
        if (!this._pointers.size && this._live) this._endLive();
      };
      s.addEventListener('pointerup', end);
      s.addEventListener('pointercancel', e => { this._pointers.delete(e.pointerId); if (this._tracing) { this._tracing = false; if (this.onTrace) this.onTrace('drop'); } this._tap = null; if (!this._pointers.size && this._live) this._endLive(); });
      s.addEventListener('wheel', e => {
        e.preventDefault();
        const [sx, sy] = pos(e);
        this._goLive();
        this.zoomAt(sx, sy, Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0025)));
      }, { passive: false });
      s.addEventListener('dblclick', e => { const [sx, sy] = pos(e); this.zoomAt(sx, sy, 2); });
    }

    // ---------- hit testing ----------
    // Which of the candidate features is at this map point? Small places get a finger-sized margin.
    hit(mx, my, ids, slopPx = 16) {
      const slop = slopPx / this.k; // about a fingertip, in map units (wider when checking only the place asked for)
      const pt = new DOMPoint(mx, my);
      let best = null, bestD = Infinity, tinyBest = null, tinyD = Infinity;
      const tiny = 32 / this.k; // a generous fingertip circle for very small places (Gibraltar, Monaco)
      for (const id of ids) {
        const f = GEO.f[id] || this.cityFeature(id);
        if (!f) continue;
        if (this.cityNodes[id] && this.cityNodes[id].style.visibility === 'hidden') continue; // a town too small to show yet can't be tapped
        const b = f.b;
        if (mx < b[0] - slop || mx > b[2] + slop || my < b[1] - slop || my > b[3] + slop) continue;
        let d;
        // Dots: the nearest one wins, so two close towns (Grass Valley, Nevada City) never tie.
        if (f.pt) d = Math.hypot(mx - f.pt[0], my - f.pt[1]) - f.r;
        else if (f.k === 'river' || f.k === 'road' || f.k === 'route') { d = this._strokeDist(id, pt, slop); }
        else {
          const n = this.nodes[id];
          if (n.isPointInFill(pt) || (this.parts[id] || []).some(q => q.isPointInFill(pt))) d = 0;
          else {
            // Only small shapes get the margin, so a near-miss on Texas is still a miss.
            const w = (b[2] - b[0]) * this.k, h = (b[3] - b[1]) * this.k;
            if (Math.max(w, h) > 60) {
              // Long, thin shapes (the Blue Ridge) still get a fingertip margin, measured from their edge.
              // Thin means narrow on screen: area over length, so a diagonal range (the Cascades) counts even though its box is big.
              const len = Math.hypot(b[2] - b[0], b[3] - b[1]);
              const wide = f.a ? (f.a / len) * this.k > 60 : Math.min(w, h) > 60;
              if (wide) continue;
              d = this._strokeDist(id, pt, slop);
              if (d === Infinity) continue;
            } else {
            const cx = Math.max(b[0], Math.min(b[2], mx)), cy = Math.max(b[1], Math.min(b[3], my));
            d = Math.hypot(mx - cx, my - cy) + 0.001;
            }
          }
        }
        // A place too small to aim at (Gibraltar, Monaco) owns a fingertip circle around it,
        // even where that circle lies inside a bigger country.
        const tw = (b[2] - b[0]) * this.k, th = (b[3] - b[1]) * this.k;
        // It stays until the place itself is drawn big enough to aim at (30 px), so zooming in never makes it harder.
        if (slopPx >= 8 && !f.pt && f.k !== 'river' && f.k !== 'road' && f.k !== 'route' && Math.max(tw, th) < 30) { // a near-exact check (slopPx under 8) skips it
          const dc = Math.hypot(mx - (b[0] + b[2]) / 2, my - (b[1] + b[3]) / 2);
          if (dc <= tiny && dc < tinyD) { tinyD = dc; tinyBest = id; }
        }
        if (d <= slop && d < bestD) { bestD = d; best = id; }
        else if (d === 0 && bestD === 0) {
          // Overlapping shapes (an island inside a group): the smaller one wins.
          if ((f.a || 0) < ((GEO.f[best] || {}).a || Infinity)) best = id;
        }
      }
      // Regions share borders: a tap right inside one is that one, however small its neighbor is.
      if (best && bestD === 0 && (GEO.f[best] || {}).k === 'region') return best;
      return tinyBest || best;
    }
    _strokeDist(id, pt, slop) {
      const n = this.nodes[id];
      const w = n.style.strokeWidth;
      n.style.strokeWidth = (slop * 2) + 'px';
      n.style.vectorEffect = 'none';
      const inside = n.isPointInStroke(pt);
      n.style.strokeWidth = (slop) + 'px';
      const close = inside && n.isPointInStroke(pt);
      n.style.strokeWidth = w; n.style.vectorEffect = '';
      return close ? slop * 0.25 : inside ? slop * 0.75 : Infinity;
    }

    // ---------- cities ----------
    cityFeature(id) { return this._cityF && this._cityF[id]; }
    setCities(list) {
      // list: [{id, pt, cap}] — dots for the cities in play.
      this._cityF = {};
      for (const id in this.cityNodes) this.cityNodes[id].remove();
      this.cityNodes = {};
      for (const c of list) {
        this._cityF[c.id] = { k: 'city', pt: c.pt, r: 1.2, c: c.pt, b: [c.pt[0] - 1.2, c.pt[1] - 1.2, c.pt[0] + 1.2, c.pt[1] + 1.2], a: 0 };
        const g = el('g', { class: 'city' + (c.cap === 2 ? ' cap' : ''), 'data-id': c.id }, this.layers.point);
        el('circle', { cx: c.pt[0], cy: c.pt[1], r: 1, class: 'city-dot' }, g);
        g._minZ = c.minZ || 0;
        if (g._minZ) g.style.visibility = 'hidden';
        this.cityNodes[c.id] = g;
      }
      if (this.labels && this.labels.length) this.drawLabels();
    }

    // ---------- highlights ----------
    clearMarks() {
      for (const n of this.svg.querySelectorAll('.mark, .mark-wrong, .mark-pick, .mark-dim, .mark-ok'))
        n.classList.remove('mark', 'mark-wrong', 'mark-pick', 'mark-dim', 'mark-ok');
      this.layers.hl.innerHTML = '';
    }
    mark(id, cls = 'mark') {
      const n = this.nodes[id] || this.cityNodes[id];
      if (!n) return;
      n.classList.add(cls);
      for (const q of (this.parts && this.parts[id]) || []) q.classList.add(cls);
      const f = GEO.f[id] || this.cityFeature(id);
      // Tiny places also get a ring so they can be seen at any zoom.
      if (f && cls !== 'mark-dim' && (f.pt || f.k === 'river' || f.k === 'road' || f.k === 'route' || Math.max(f.b[2] - f.b[0], f.b[3] - f.b[1]) * this.k < 26)) {
        const cx = f.pt ? f.pt[0] : (f.b[0] + f.b[2]) / 2, cy = f.pt ? f.pt[1] : (f.b[1] + f.b[3]) / 2;
        if (f.k !== 'river' && f.k !== 'road' && f.k !== 'route') el('circle', { cx, cy, r: 1, class: 'ring ' + cls }, this.layers.hl);
      }
      // Draw the marked river / shape again on top so it isn't hidden under other layers.
      if (f && f.d && f.k !== 'country' && f.k !== 'state') {
        const copy = n.cloneNode(); copy.classList.add('hl-copy'); this.layers.hl.appendChild(copy);
      }
    }
    // Shows only one kind of layer clearly (quiz on seas: land is calm, seas are tappable).
    setFocus(kind) { this.svg.dataset.focus = kind || ''; }
    // Another look for the same map (see "Map looks" in styles.css): '' is the usual one.
    // 'satellite' is a picture from space (img/sat, made by tools/build_sat.py) that shows the whole region and cannot be zoomed or moved.
    // 'oldmap' is a printed map from about 1900 with its lettering taken off (img/old, made by man-places-factcheck/oldmaps/tool); it works the same way.
    // pic says which one: f, its file, and m, how far it runs past the map on every side.
    setSkin(name, pic) {
      this.host.dataset.skin = name || '';
      this.fixed = name === 'satellite' || name === 'oldmap';
      if (this._sat) { this._sat.remove(); this._sat = null; }
      if (this._frame) { this._frame.remove(); this._frame = null; }
      if (!this.fixed) return;
      const m = pic ? pic.m : 400;
      this._sat = el('image', { href: pic ? `img/old/${pic.f}.jpg` : `img/sat/${this.svg.dataset.region}.jpg`, x: -m, y: -m, width: this.W + 2 * m, height: this.H + 2 * m, preserveAspectRatio: 'none' });
      this.world.insertBefore(this._sat, this.layers.sea);
      if (pic) { // paper past the picture's edge, with a printed rule around it, over anything drawn out there
        const g = this._frame = el('g', { class: 'oldframe' }, this.world), w = this.W + 2 * m, h = this.H + 2 * m, far = 9000;
        el('path', { class: 'paper', 'fill-rule': 'evenodd', d: `M${-far},${-far}h${2 * far}v${2 * far}h${-2 * far}zM${-m},${-m}h${w}v${h}h${-w}z` }, g);
        el('rect', { x: -m, y: -m, width: w, height: h, class: 'rule' }, g);
      }
      this.fitAll(false);
    }
    setLayerMode(m) { this.svg.dataset.layers = m; } // 'political' | 'physical'

    // ---------- labels ----------
    // Text grows a little when you zoom in, but never balloons: size ∝ k^0.25, capped.
    setLabels(list) { this.labels = list || []; this.drawLabels(); }
    // The real width of a label, measured once per name and style (small capitals are wider than a guess).
    textWidth(text, cls, size) {
      const key = (cls || '') + '|' + text;
      this._tw = this._tw || {};
      if (this._tw[key] == null) {
        const t = el('text', { x: -9999, y: -9999, class: 'lbl ' + (cls || ''), 'font-size': 100 }, this.labelLayer);
        t.textContent = text;
        const len = t.getComputedTextLength();
        t.remove();
        if (!len) return text.length * size * 0.62; // not laid out yet: a generous guess, not cached
        if (document.fonts && document.fonts.status !== 'loaded') return len / 100 * size; // fonts still loading: don't keep it
        this._tw[key] = len / 100;
      }
      return this._tw[key] * size;
    }
    drawLabels() {
      const g = this.labelLayer;
      g.innerHTML = '';
      const k0 = Math.min(this.vw / this.W, this.vh / this.H);
      const z = this.k / k0; // 1 = whole map on screen
      for (const id in this.cityNodes) this.cityNodes[id].style.visibility = z >= this.cityNodes[id]._minZ ? '' : 'hidden';
      if (!this.labels.length) return;
      const grow = Math.min(1.45, Math.pow(Math.max(z, 1), 0.18));
      // City dots are obstacles too, so names never sit on top of them.
      const placed = [], dots = [];
      for (const id in this.cityNodes) {
        const f = this._cityF[id]; if (!f) continue;
        if (z < this.cityNodes[id]._minZ) continue;
        const [dx, dy] = this.toScreen(f.pt[0], f.pt[1]);
        dots.push([dx - 4, dy - 4, dx + 4, dy + 4, dx, dy]);
      }
      const sorted = this.labels.slice().sort((a, b) => (a.rank || 0) - (b.rank || 0));
      for (const L of sorted) {
        if (L.minZ && z < L.minZ) continue;
        if (L.maxZ && z >= L.maxZ) continue;
        const [sx, sy] = this.toScreen(L.x, L.y);
        if (sx < -50 || sy < -20 || sx > this.vw + 50 || sy > this.vh + 20) continue;
        const size = (L.size || 14) * grow;
        // A label only shows if its shape is big enough on screen to hold it.
        const w = this.textWidth(L.text, L.cls, size) + 6, h = size * 1.4;
        // Each spot is [dx, dy] from the anchor. A city name goes above its dot, then below, then right, then left.
        let spots = L.dot ? [[0, -size * 0.6], [0, size * 0.75], [w / 2 + 5, 0], [-w / 2 - 5, 0]] : [[0, 0], [0, -h], [0, h]];
        if (L.fitW && L.fitW * this.k < w * 0.7 && !L.always) {
          // A small island or state gets its name just below it (or above, if below is taken), once the shape itself is visible.
          if (!L.small || (!L.speck && Math.max(L.fitW, L.fitH || 0) * this.k < 6)) continue; // a named speck (Easter Island) is labeled from the start
          const off = (L.fitH || 0) * this.k / 2 + size * 0.75;
          spots = [[0, off], [0, -off]];
        }
        let box = null, dx = 0, dy = 0;
        for (const [ex, ey] of spots) {
          const bx = [sx + ex - w / 2 - 3, sy + ey - h / 2, sx + ex + w / 2 + 3, sy + ey + h / 2];
          const hits = p => bx[0] < p[2] && bx[2] > p[0] && bx[1] < p[3] && bx[3] > p[1];
          const ownDot = p => p.length > 4 && Math.abs(p[4] - sx) < 1 && Math.abs(p[5] - sy) < 1;
          if (!placed.some(hits) && !dots.some(p => !ownDot(p) && hits(p))) { box = bx; dx = ex; dy = ey; break; }
        }
        if (!box) continue;
        placed.push(box);
        const t = el('text', { x: sx + dx, y: sy + dy, class: 'lbl ' + (L.cls || ''), 'font-size': size.toFixed(1) }, g);
        t.textContent = L.text;
      }
    }
  }
  window.MapView = MapView;
})();
