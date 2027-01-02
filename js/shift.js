// Spotlight: Shifting North America. Eleven maps, 1607 to 1867: who held what, towns as they appear, and stars for memorable events.
// A full-screen page of its own, kept apart from the modern maps. Its data (data/shift-na.js, written by man-places-factcheck/colonial/togame.py)
// loads the first time it is opened. Taught a few things a round with spaced repetition; progress is player.shift.
// The same page, camera, rounds and reviews also run The Persian Wars (js/persia.js). StoryMaps makes one such Spotlight: K says what is its own
// (its data, words, cards, drawing and extra questions); whatever K leaves out works as it does for Shifting North America.
const STORY_V = (document.currentScript.src.match(/\?.*$/) || [''])[0];
window.StoryMaps = function (K) {
  let C = null, Y, ART, CH, COL, D, S, root = null, yr = K.first, view = 0, k = 1, q = null, sel = null, ring = null, bad = null, cam = null, cam0 = null, aim = null, anim = 0, lit = '', loading = null;
  const V = STORY_V, NS = 'http://www.w3.org/2000/svg', $ = i => document.getElementById('sna-' + i);
  const esc = s => C.esc(s);
  const load = () => window[K.global] ? Promise.resolve() : loading = loading || new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = K.file + V; s.onload = ok; s.onerror = () => { loading = null; s.remove(); no(); }; document.head.appendChild(s);
  });
  function build() {
    const N = window[K.global], g = K.land ? K.land() : window.GEOS.na, land = g.land || Object.values(g.f).filter(f => f.k === 'country').map(f => f.d).join('');
    if (!Y) { Y = N.years; for (const y in Y) for (const z of Y[y].z) z.d = z.d.map(i => N.shapes[i]); ART = N.art; CH = N.ch || []; COL = N.col || K.col; }
    root = document.createElement('div'); root.id = 'shift';
    root.innerHTML = `<div id="sna-map"><svg id="sna-s" role="img" aria-label="${K.alt}"><defs><g id="sna-pats"></g><clipPath id="sna-c"><path d="${land}"/></clipPath></defs>
<path id="sna-l1" d="${g.context}${land}" fill="#f3eddf" stroke="#a89b84"/><path id="sna-l2" d="${g.context}${land}" fill="#f3eddf" stroke="#f3eddf"/><g id="sna-zones" clip-path="url(#sna-c)"></g><path id="sna-lk" d="${g.lakes}" fill="#c3d6e2" stroke="#8fa9b8" style="pointer-events:none"/><g id="sna-hl" clip-path="url(#sna-c)" style="pointer-events:none"></g><g id="sna-way" fill="none" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none"></g><g id="sna-fx" style="pointer-events:none"></g><g id="sna-towns"></g><g id="sna-lab"></g></svg>
<div class="views" id="sna-vw"></div><div class="zoom"><button id="sna-in" aria-label="Zoom in">+</button><button id="sna-out" aria-label="Zoom out">−</button></div></div><div id="sna-side" aria-live="polite"></div>`;
    document.body.appendChild(root); S = $('s'); S.onclick = tap; gestures(); if (K.build) K.build(E, root);
    for(const p in COL)if(Array.isArray(COL[p])){const e=el('pattern',{id:'sna-p-'+p,width:4,height:4,patternUnits:'userSpaceOnUse'},$('pats'));COL[p].forEach((c,i,a)=>el('rect',{x:i*4/a.length,width:4/a.length,height:4,fill:c},e))}
  }
  // Opens on the map the player last looked at; shelf = true opens the objects instead.
  function open(toShelf) {
    return load().then(() => {
      if (root) return;
      C.setScreen('shift'); build(); setY(Y[C.player()[K.key + 'Year']] ? C.player()[K.key + 'Year'] : K.first); window.addEventListener('resize', draw);
      toShelf ? shelf() : home();
    }, () => alert('The history maps couldn’t load. Connect to the internet and try again.'));
  }
  function close() { if (!root) return; window.removeEventListener('resize', draw); cancelAnimationFrame(anim); root.remove(); root = null; q = null; cam = null; pic = null; lit = ''; C.home(); }

  const setY=y=>{yr=+y;D=Y[y];view=0;sel=null;ring=null;bad=null;aim=null};
  const Zs=()=>D.z.filter(z=>!z.x),by=n=>[...Zs(),...D.t].find(a=>a.n===n),el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const i in a)e.setAttribute(i,a[i]);p&&p.appendChild(e);return e};
  // Land claimed by more than one power has a list of colors, and is drawn in stripes.
  const fillOf=p=>Array.isArray(COL[p])?`url(#sna-p-${p})`:COL[p];
  const the=n=>/^(Haudenosaunee|Cherokee|Creek|Comanche|Choctaw|Lakota|Thirteen Colonies|Ohio Country|New Hampshire Grants|Indian Reserve|United States|Old Northwest|Natchez Strip|Louisiana Purchase|Pacific Northwest|First .*|Oregon Country|Seminole|Republic of Texas|Mexican Cession|Dominican Republic|Province of Canada|Unorganized Territory|.* Territory)$/.test(n)?'the ':'';
  // ---------- the camera ----------
  // cam: what the map shows now. aim: a spot to close in on, or wherever the player has moved the map to; without one, the chosen view.
  // cam0: where a glide is heading.
  // fit: a box widened to the screen's shape, no wider than the whole map and never outside it.
  const MAXZOOM = 12, still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fit(b, whole) {
    const r = rect(), a = r.width / r.height || 1, w = Math.max(b[2], b[3] * a), f = (W, x = b[0] + b[2] / 2, y = b[1] + b[3] / 2) => [x - W / 2, y - W / a / 2, W, W / a];
    if (whole) return f(w);
    const o = fit(D.v[0][1], 1), c = f(Math.min(o[2], Math.max(o[2] / MAXZOOM, w)));
    for (const i of [0, 1]) c[i] = Math.min(Math.max(c[i], o[i]), o[i] + o[i + 2] - c[i + 2]);
    return c;
  }
  // Redrawing the coasts on every frame is rough on an iPad. So while the map moves, the picture already drawn is slid and scaled as one piece,
  // and it is drawn afresh only at rest, or when the move runs off its edge or blows it up too far. The drawing is EXTRA times the size of the window on it.
  const EXTRA = 1.5, rect = () => $('map').getBoundingClientRect();
  let pic = null, hands = 0;
  const spotAt = e => { const r = rect(); return { x: cam[0] + (e.clientX - r.left) / r.width * cam[2], y: cam[1] + (e.clientY - r.top) / r.height * cam[3] }; };
  function look(b, moving) {
    const out = cam && b[2] > cam[2], grow = (b, f) => [b[0] - b[2] * (f - 1) / 2, b[1] - b[3] * (f - 1) / 2, b[2] * f, b[3] * f];
    cam = b;
    const big = pic && grow(pic, EXTRA), fits = big && b[0] >= big[0] && b[1] >= big[1] && b[0] + b[2] <= big[0] + big[2] && b[1] + b[3] <= big[1] + big[3];
    if (!moving || !fits || pic[2] / b[2] > 2.6) { pic = moving && out ? grow(b, 1.6) : b; S.setAttribute('viewBox', grow(pic, EXTRA).map(x => x.toFixed(2)).join(' ')); }
    root.classList.toggle('moving', !!moving);
    const u = rect().width / b[2];
    S.style.transform = moving ? `translate(${((pic[0] + pic[2] / 2 - b[0] - b[2] / 2) * u).toFixed(2)}px,${((pic[1] + pic[3] / 2 - b[1] - b[3] / 2) * u).toFixed(2)}px) scale(${(pic[2] / b[2]).toFixed(4)})` : '';
  }
  function glide(to) {
    cancelAnimationFrame(anim); root.classList.remove('go');
    if (!cam || still() || cam.every((x, i) => Math.abs(x - to[i]) < to[2] / 200)) return look(to);
    const from = cam, t0 = performance.now(), mid = b => [b[0] + b[2] / 2, b[1] + b[3] / 2], A = mid(from), B = mid(to), g = Math.log(to[2] / from[2]);
    root.classList.add('go'); // names fade out on the way and come back on arrival
    const f = now => {
      const t = Math.min(1, Math.max(0, (now - t0) / GLIDE)), e = t * t * (3 - 2 * t), w = from[2] * Math.exp(g * e), m = Math.abs(g) < .01 ? e : (w - from[2]) / (to[2] - from[2]);
      if (!root) return;
      look(t === 1 ? to : [A[0] + (B[0] - A[0]) * m - w / 2, A[1] + (B[1] - A[1]) * m - w * to[3] / to[2] / 2, w, w * to[3] / to[2]], t < 1);
      t < 1 ? anim = requestAnimationFrame(f) : root.classList.remove('go');
    };
    anim = requestAnimationFrame(f);
  }
  const GLIDE = 800;
  // Close in on places, but keep enough of the view around them to see where they are. A big land is shown whole.
  function near(...names) {
    const v = D.v[view][1], bs = names.map(n => near.box(typeof n === 'string' ? by(n) : { x: n[0], y: n[1] })), b = bs.reduce((o, b) => [Math.min(o[0], b[0]), Math.min(o[1], b[1]), Math.max(o[2], b[2]), Math.max(o[3], b[3])]);
    const w = Math.max((b[2] - b[0]) * 1.7, v[2] * .55), h = Math.max((b[3] - b[1]) * 1.7, v[3] * .55);
    return names.length < 2 && w >= v[2] && h >= v[3] ? null : [(b[0] + b[2] - w) / 2, (b[1] + b[3] - h) / 2, w, h];
  }
  // The corners of a place: for a land, its main parts without far islands.
  near.box = a => {
    if (!a.d) return [a.x, a.y, a.x, a.y];
    const g = [...$('zones').children].filter((e, i) => D.z.flatMap(z => z.d.map(() => z))[i] === a).map(e => e.getBBox()).sort((x, y) => y.width * y.height - x.width * x.height), big = g[0].width * g[0].height;
    return g.filter(b => b.width * b.height > big / 6).reduce((o, b) => [Math.min(o[0], b.x), Math.min(o[1], b.y), Math.max(o[2], b.x + b.width), Math.max(o[3], b.y + b.height)], [1e9, 1e9, -1e9, -1e9]);
  };
  // Zoom by f around a point of the map, or move by dx, dy.
  function move(f, x, y, dx = 0, dy = 0) {
    cancelAnimationFrame(anim); root.classList.remove('go');
    const o = fit(D.v[0][1], 1)[2], w = Math.min(o, Math.max(o / MAXZOOM, cam[2] / f)), z = w / cam[2];
    aim = fit([x - (x - cam[0]) * z - dx, y - (y - cam[1]) * z - dy, w, cam[3] * z]); cam0 = aim; look(aim, true);
    const size = rect().width / cam[2] / k; root.classList.toggle('go', size > 1.35 || size < .74); // names far from their right size fade until the map rests
    rest();
  }
  // Once the hand is off the map, it is drawn sharp again, with names and dots at their usual sizes.
  function rest() { clearTimeout(rest.t); rest.t = setTimeout(() => { if (root) hands ? rest() : draw(); }, 140); }
  let dragged = false;
  function gestures() {
    const P = new Map(), lift = e => { P.delete(e.pointerId); hands = P.size; };
    hands = 0;
    const sum = () => { const p = [...P.values()], x = p.reduce((a, b) => a + b.x, 0) / p.length, y = p.reduce((a, b) => a + b.y, 0) / p.length; return { x, y, d: p.length > 1 ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 0 }; };
    S.addEventListener('pointerdown', e => { if (!P.size) dragged = false; P.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY }); hands = P.size; if (P.size > 1) dragged = true; });
    S.addEventListener('pointermove', e => {
      const p = P.get(e.pointerId); if (!p) return;
      if (!dragged && Math.hypot(e.clientX - p.x0, e.clientY - p.y0) < 8) return;
      if (!dragged) { dragged = true; p.x = e.clientX; p.y = e.clientY; }
      if (!S.hasPointerCapture(e.pointerId)) try { S.setPointerCapture(e.pointerId); } catch (x) {}
      const a = sum(); p.x = e.clientX; p.y = e.clientY; const b = sum(), c = spotAt({ clientX: a.x, clientY: a.y }), u = cam[2] / rect().width;
      move(a.d && b.d ? b.d / a.d : 1, c.x, c.y, (b.x - a.x) * u, (b.y - a.y) * u);
    });
    for (const t of ['pointerup', 'pointercancel']) S.addEventListener(t, lift);
    S.addEventListener('pointerleave', e => { if (!S.hasPointerCapture(e.pointerId)) lift(e); });
    S.addEventListener('wheel', e => { e.preventDefault(); const c = spotAt(e); move(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * (e.ctrlKey ? .012 : .004)), c.x, c.y); }, { passive: false });
    const step = f => { const b = cam0, w = b[2] / f, h = b[3] / f; aim = fit([b[0] + (b[2] - w) / 2, b[1] + (b[3] - h) / 2, w, h]); draw(); };
    $('in').onclick = () => step(1.7); $('out').onclick = () => step(1 / 1.7);
  }

  const shown=a=>K.shown?K.shown(E,a):a.v.some(i=>fit(D.v[i][1],1)[2]>=cam0[2]*.98);
  function draw(){const r=rect();cam0=fit(aim||D.v[view][1]);glide(cam0);k=r.width/cam0[2]||1;
   const ph=r.width<560;$('vw').innerHTML='';D.v.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x[0];b.setAttribute('aria-pressed',view===i&&!aim);b.onclick=()=>{view=i;aim=null;draw()};$('vw').appendChild(b)});S.querySelectorAll('pattern').forEach(p=>p.setAttribute('patternTransform','rotate(45) scale('+3/k+')'));
   $('l1').setAttribute('stroke-width',1.6/k);$('l2').setAttribute('stroke-width',.5/k);$('lk').setAttribute('stroke-width',.4/k);
   for(const g of['zones','towns','lab','hl','way','fx'])$(g).innerHTML='';
   // One spot at a time: everything else fades, and a ring closes in on a town or star (a land's outline swells) the first time it is shown.
   const focus=sel||ring,now=focus?[yr,sel,ring,bad].join():'',fresh=now&&now!==lit?' fresh':'',dim=n=>focus&&n!==sel&&n!==bad?.35:1;lit=now;
   if(K.draw)return K.draw(E,{focus,fresh,dim,ph,W:r.width,H:r.height});
   for(const z of D.z)for(const d of z.d)el('path',{d,fill:z.x&&!z.b?'#f3eddf':fillOf(z.p),stroke:z.x&&!z.b?'none':z.ns?COL[z.p]:'#7c6a55','stroke-width':1.1/k,'stroke-dasharray':z.p==='native'?4/k+' '+3/k:'none',opacity:focus&&z.n!==sel&&z.n!==bad?.4:1},$('zones'));
   const names=!q||(q.done&&q.t!=='yr')||q.t==='who',show=shown;
   const spot=(x,y,c,f)=>el('circle',{class:'spot'+f,cx:x,cy:y,r:17/k,fill:'none',stroke:c,'stroke-width':2.5/k},$('fx'));
   for(const n of[bad,sel])if(n){const a=by(n),c=n===bad?'#6b3f86':q&&!q.done&&q.t==='name'?'#8e3b26':'#3c6b3a',f=n===sel?fresh:'';if(a.d)for(const d of a.d)el('path',{class:'edge'+f,d,fill:c,'fill-opacity':.12,stroke:c,style:`--w:${4/k}px`},$('hl'));else spot(a.x,a.y,n===bad?c:'#8e3b26',f)}
   if(ring)spot(ring[0],ring[1],'#8e3b26',fresh);
   for(const t of D.t){const on=sel===t.n||bad===t.n,opacity=dim(t.n);if(!show(t)&&!on)continue;const fill=on?t.n===bad?'#6b3f86':'#8e3b26':t.e?'#1f5f7a':t.w?'#f2b632':'#2c2620';if(t.e){const R=(on?11:8)/k,pt=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?R*.45:R;pt.push((t.x+q*Math.cos(a)).toFixed(2)+','+(t.y+q*Math.sin(a)).toFixed(2))}el('polygon',{points:pt.join(' '),fill,opacity,stroke:'#faf5ea','stroke-width':1.3/k},$('towns'))}else el('circle',{cx:t.x,cy:t.y,r:(on?7:t.w?5.5:4.2)/k,fill,opacity,stroke:t.w&&!on?'#2c2620':'#faf5ea','stroke-width':1.5/k},$('towns'));
    if(names){const e=el('text',{class:'tn',x:t.x+(t.left?-1:1)*(on?22:t.e?11:8)/k,y:t.y+(4+(t.dy||0))/k,'font-size':(ph?11:12.5)/k,'stroke-width':3/k,'text-anchor':t.left?'end':'start',opacity},$('lab'));e.textContent=t.s||t.n}}
   if(names)for(const z of Zs())if(show(z)||sel===z.n||bad===z.n){const f=(z.s?ph?9.5:13:ph?13:18)/k,L=(z.s||z.n).split('|'),e=el('text',{class:'zn',x:z.l[0],y:z.l[1],'font-size':f,'stroke-width':3.5/k,opacity:dim(z.n)},$('lab'));L.forEach((t,i)=>{el('tspan',{x:z.l[0],dy:i?f:0},e).textContent=t})}
   const kept=[],lb=n=>n?(by(n).s||n).replace('|',''):0,top=e=>(e.textContent===lb(sel))*2+(e.textContent===lb(bad));for(const e of [...$('lab').querySelectorAll('text')].sort((a,b)=>top(b)-top(a)||(b.classList.contains('zn')-a.classList.contains('zn')))){const b=e.getBBox(),p=1/k;if(kept.some(c=>b.x+p<c.x+c.width&&c.x+p<b.x+b.width&&b.y+p*2<c.y+c.height&&c.y+p*2<b.y+b.height))e.remove();else kept.push(b)}}
  function hit(e,kind,ev){const at=spotAt(e),p=new DOMPoint(at.x,at.y);let b=null,bd=22/k;
   if(kind!=='zone')for(const t of D.t){if(!shown(t)||(kind==='town'&&!t.e!==!ev))continue;const d=Math.hypot(t.x-p.x,t.y-p.y);if(d<bd){bd=d;b=t}}if(b||kind==='town')return b;
   const ps=[...$('zones').children];let i=0;const own=D.z.flatMap(z=>z.d.map(()=>z));for(i=ps.length-1;i>=0;i--)if(ps[i].isPointInFill(p))return own[i].b&&!q?own[i]:own[i].x?'land':own[i];
   if(!$('l1').isPointInFill(p))return 'sea';return 'land'}
  function card(n){if(K.card)return K.card(E,n);const f=D.f[n];return`<h2>${esc(n)}</h2><p class="kind">${f.k}${(by(n)||{}).w?` · new since ${Object.keys(Y).filter(y=>y<yr).pop()}`:''}</p><p class="hook">${f.h}</p><ul>${f.x.map(x=>`<li>${x}</li>`).join('')}</ul><p class="src">Sources: ${f.s.map(s=>`<a target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/${encodeURIComponent(s.replace(/ /g,'_'))}">Wikipedia, “${esc(s)}”</a>`).join(' · ')}</p>`}
  const T={spain:'Spain',france:'France',england:'Britain',netherlands:'Dutch Republic',sweden:'Sweden',native:'Native nations',disputed:'Claimed by France and Britain',claimfs:'Claimed by France and Spain',disputed2:'Claimed by two colonies',usa:'United States',usanew:'New U.S. states and land',oldnw:'U.S. land, not yet states',vermont:'Vermont, on its own',usspain:'Claimed by the United States and Spain',several:'Claimed by several countries',usuk:'Shared by the United States and Britain',russia:'Russia',haiti:'Haiti',mexico:'Mexico',centralam:'Central America',texas:'Republic of Texas',indianterr:'Indian Territory',domrep:'Dominican Republic',canada:'Canada'};

  // ---------- what there is to learn ----------
  // Taught like Ancient Greece: a few new things a round, then spaced repetition. Places are taught once, on the first map they appear on,
  // and reviewed on any map the player has reached, so the same name comes back as the borders move.
  // Kept with the player, so it syncs and backs up: player.shift = { c: a card for each 'thing|skill', s: the day each thing was met, w: objects won }.
  // A thing is a place's name, 'yr:1650' (a whole map) or 'chg:1754-1763:Canada' (who held it before and after).
  const NEED = 3, NEW_ROUND = 5, NEW_DAY = 10, ROUND = 20;
  const today = () => SRS.dayKey();
  function st() {
    const p = C.player(), g = p[K.key] = p[K.key] || {};
    g.w = g.w || {};
    if (!g.c) {
      // Version 194 kept only the days each place was right on: turn those into cards, so nothing learned is lost.
      g.c = {}; g.s = g.s || {};
      for (const k in g.d || {}) {
        const [y, n] = k.split('|');
        if (!(g.d[k].find || []).length && !(g.d[k].name || []).length) continue;
        g.s['yr:' + y] = g.s['yr:' + y] || g.d[k].find.concat(g.d[k].name).sort()[0]; g.s[n] = g.s[n] || g.s['yr:' + y];
        for (const t of ['find', 'name']) for (const d of g.d[k][t]) {
          const at = new Date(d + 'T12:00:00').getTime(), c = g.c[n + '|' + t];
          if (!c || at > c.last) g.c[n + '|' + t] = SRS.review(c || {}, 3, at);
        }
      }
    }
    g.s = g.s || {};
    return g;
  }
  const save = () => { SRS.practiced(C.player(), K.key); SRS.touch(C.player()); };
  const years = () => Object.keys(Y).map(Number);
  const places = y => K.card ? Object.keys(Y[y].f) : [...Y[y].z.filter(z => !z.x), ...Y[y].t].map(a => a.n);
  const met = u => !!st().s[u], reached = y => met('yr:' + y);
  const daysOf = n => new Set(['find', 'name'].flatMap(t => (st().c[n + '|' + t] || {}).days || [])).size;
  const rightOnce = (n, t) => ((st().c[n + '|' + t] || {}).days || []).length > 0;
  const learned = n => daysOf(n) >= NEED && rightOnce(n, 'find') && rightOnce(n, 'name');
  // A place can be asked about on a map once it has been met there. Where each map tells its own story of a place, that is a thing of its own: 'at:-479:Athens'.
  const on = (y, n) => places(y).includes(n) && (!K.path || met(`at:${y}:${n}`)), atOf = u => u.startsWith('at:') ? u.split(':')[2] : u;
  const yearDone = y => places(y).filter(n => learned(n) && on(y, n)).length;
  const chgId = c => `chg:${c.f}-${c.t}:${c.n}`, chgOf = u => CH.find(c => chgId(c) === u);
  // One map's things in teaching order: the map itself, then big areas first, with towns, events and changes mixed in.
  function path(y) {
    if (K.path) return ['yr:' + y, ...K.path(Y[y]).map(n => `at:${y}:${n}`)];
    const near = (a, b) => a.v[0] - b.v[0], z = Y[y].z.filter(a => !a.x).sort(near), t = Y[y].t.filter(a => !a.e).sort(near), e = Y[y].t.filter(a => a.e).sort(near), c = CH.filter(c => c.t === y);
    const out = ['yr:' + y], take = [[z, 0], [t, .1], [e, .2], [c, .3]].map(([l, o]) => ({ l, at: i => (i + .5 + o) / l.length }));
    take.flatMap(q => q.l.map((a, i) => [q.at(i), a])).sort((a, b) => a[0] - b[0]).forEach(([, a]) => out.push(a.f && a.o ? chgId(a) : a.n));
    return out;
  }
  const skills = u => u.startsWith('yr:') ? ['year'] : u.startsWith('chg:') ? ['who'] : ['find', 'name'];
  // What is asked right after a thing is met: [thing, skill]. A place already known from an earlier map gets a question about its new story instead.
  const asks = u => { if (!u.startsWith('at:')) return skills(u).map(k => [u, k]); const n = atOf(u), l = K.stories(E, u); return !st().c[n + '|name'] ? [[n, 'find'], [n, 'name']] : l.length ? [[u, l[0]]] : [[n, 'find']]; };
  const unitOf = k => k.slice(0, k.lastIndexOf('|')), skillOf = k => k.slice(k.lastIndexOf('|') + 1);
  // The map a question is asked on: the one being practiced, or any map reached that has the place.
  function yearFor(u, focus) {
    if (u.startsWith('yr:')) return +u.slice(3);
    if (u.startsWith('chg:')) return chgOf(u).t;
    if (u.startsWith('at:')) return +u.split(':')[1];
    const l = years().filter(y => on(y, u)), r = l.filter(reached);
    if (focus && l.includes(focus)) return focus;
    return sh(r.length ? r : l)[0];
  }
  const inMap = (u, y) => u.startsWith('yr:') ? u === 'yr:' + y : u.startsWith('chg:') ? (chgOf(u) || {}).t === y : u.startsWith('at:') ? u.startsWith(`at:${y}:`) : on(y, u);
  const known = u => u.startsWith('yr:') ? !!Y[u.slice(3)] : u.startsWith('chg:') ? !!chgOf(u) : u.startsWith('at:') ? !!(Y[u.split(':')[1]] || { f: {} }).f[atOf(u)] : years().some(y => places(y).includes(u));
  const dueKeys = (y, now = Date.now()) => Object.keys(st().c).filter(k => st().c[k].due <= now && known(unitOf(k)) && (!y || inMap(unitOf(k), y)));
  const fresh = (y, n) => { const out = []; for (const v of y ? [y] : years()) for (const u of path(v)) { if (out.filter(x => !x[0].startsWith('yr:')).length >= n) return out; if (!met(u) && !out.some(x => x[0] === u)) out.push([u, v]); } return out; };

  // ---------- a round ----------
  const sh = a => C.shuffle(a);
  function buildRound(y) {
    const now = Date.now(), c = st().c, size = Math.min(ROUND, C.roundSize()), byR = (a, b) => SRS.R(c[a], now) - SRS.R(c[b], now);
    const due = dueKeys(y, now).sort(byR);
    const shaky = Object.keys(c).filter(k => !due.includes(k) && known(unitOf(k)) && (!y || inMap(unitOf(k), y)) && c[k].last && (c[k].right || 0) < 3 && !(c[k].ok && SRS.dayKey(c[k].ok) === today())).sort(byR);
    const newToday = Object.entries(st().s).filter(([u, d]) => d === today() && !u.startsWith('yr:')).length;
    let slots = Math.min(NEW_ROUND, Math.max(0, NEW_DAY - newToday));
    if (due.length > size * .8) slots = Math.min(slots, 2);
    if (!due.length && !shaky.length) slots = NEW_ROUND; // nothing to review: the player may go on
    const nu = fresh(y, slots), room = Math.max(0, size - nu.reduce((n, [u]) => n + asks(u).length, 0));
    let picks = due.slice(0, room); picks = picks.concat(shaky.slice(0, room - picks.length));
    if (!nu.length && !picks.length) picks = sh(Object.keys(c).filter(k => known(unitOf(k)) && (!y || inMap(unitOf(k), y)))).slice(0, 10);
    // Meet a thing, find it a couple of steps later, name it later still; reviews go evenly in between.
    const ev = [];
    nu.forEach(([u, v], i) => {
      ev.push([i * 3, { t: 'intro', u, y: v }]);
      asks(u).forEach(([w, k], j) => ev.push([i * 3 + (j ? 6.5 : u.startsWith('yr:') ? 9.5 : 2.5), { t: 'q', u: w, k, y: v, first: true }]));
    });
    const span = Math.max(nu.length * 3 + 7, picks.length);
    sh(picks).forEach((k, j) => ev.push([(j + .5) * span / picks.length + .01, { t: 'q', u: unitOf(k), k: skillOf(k), y: yearFor(unitOf(k), y) }]));
    const l = ev.sort((a, b) => a[0] - b[0]).map(e => e[1]);
    for (let i = 1; i + 1 < l.length; i++) if (l[i - 1].u === l[i].u && l[i - 1].t === 'q') [l[i], l[i + 1]] = [l[i + 1], l[i]];
    return { l, i: 0, ok: 0, n: 0, miss: [], nu: nu.filter(([u]) => !u.startsWith('yr:')).length, focus: y || 0 };
  }
  let R = null;
  function start(y) { R = buildRound(y); R.l.length ? ask() : y ? map(y) : home(); }
  const last = a => K.viewOf ? K.viewOf(E, a) : a.v[a.v.length - 1];
  const bar = () => `<div class="bar"><i style="width:${(100 * R.i / R.l.length).toFixed(1)}%"></i></div>`;
  const side = h => { $('side').innerHTML = h; $('side').scrollTop = 0; };
  const next = (label, hide) => `<div class="row"><button class="p big" id="sna-nx"${hide ? ' hidden' : ''}>${label}</button><button id="sna-bk">Stop</button></div>`;
  const wire = () => { if ($('nx')) $('nx').onclick = () => { R.i++; ask(); }; $('bk').onclick = () => R.focus ? map(R.focus) : home(); };
  const label = y => K.label ? K.label(y, Y[y]) : y, choice = y => K.choice ? K.choice(Y[y]) : y, say = n => K.the ? esc(K.the(n)) : the(n) + esc(n);
  const nameOf = u => u.startsWith('at:') ? atOf(u) : u.startsWith('yr:') ? 'the ' + label(+u.slice(3)) + ' map' : u.startsWith('chg:') ? `${chgOf(u).n} in ${chgOf(u).t}` : u;
  const about = d => d.i.replace('Tap a colored area, a town or a star to read about it. ', '');
  const chgHTML = c => `<h2>${esc(c.n)}</h2><p class="kind">${c.f} to ${c.t}</p><p class="hook">By ${c.t}: ${esc(c.a)}</p><p>${c.w}</p>`;

  // Places are read off the map as it is drawn, so the year has to be on screen first.
  const show1 = (u, full) => { view = last(by(u)); sel = null; draw(); sel = u; aim = near(u, ...(full && K.also ? K.also(E, u) : [])); };

  function ask() {
    if (R.i >= R.l.length) return done();
    const s = R.l[R.i], u = s.u;
    setY(s.y); q = null;
    if (s.t === 'intro') {
      st().s[u] = st().s[u] || today(); C.player()[K.key + 'Year'] = s.y; save();
      if (u.startsWith('yr:')) { draw(); side(bar() + (K.intro ? K.intro(E) : `<p class="eyebrow">New map</p><h1>${s.y}</h1><p class="hook">${D.w}</p><p>${about(D)}</p>`) + next('Got it')); }
      else if (u.startsWith('chg:')) { const c = chgOf(u); ring = c.p; view = c.v; aim = near(c.p); draw(); side(bar() + '<p class="eyebrow">What changed</p>' + chgHTML(c) + next('Got it')); }
      else if (u.startsWith('at:')) {
        // Its other questions come due over the next days.
        const n = atOf(u), old = !!st().c[n + '|name'], l = K.stories(E, u); l.forEach((k, j) => { const key = u + '|' + k; if (!st().c[key] && !(old && !j)) st().c[key] = { due: Date.now() + (j + .6) * 864e5 }; }); save();
        show1(n, 1); draw(); side(bar() + K.head(E, n, old) + card(n) + next('Got it'));
      }
      else { show1(u); draw(); side(bar() + `<p class="eyebrow">New · ${s.y}</p>` + card(u) + next('Got it')); }
      return wire();
    }
    s.t0 = Date.now();
    const head = bar() + (s.retry ? '<p class="eyebrow">Once more</p>' : '');
    if (s.k === 'year') {
      q = { t: 'yr', done: 0 }; draw(); side(head + `<h1>${K.which || 'Which year is this map?'}</h1><div class="ch"></div>` + next('', 1)); wire();
      return opts([s.y, ...sh(years().filter(y => y !== s.y)).slice(0, 3)].sort((a, b) => a - b), x => end(x === s.y, String(choice(x))), choice);
    }
    if (s.k === 'who') {
      const c = chgOf(u); setY(c.f); q = { t: 'who', done: 0 }; ring = c.p; view = c.v; aim = near(c.p); draw();
      side(head + `<h1>This is ${esc(c.n)} in ${c.f}.</h1><p class="hook">Who had it in ${c.t}?</p><div class="ch"></div>` + next('', 1)); wire();
      return opts(c.o, x => end(x === c.a, x));
    }
    const when = `<p class="fine">The map shows ${label(yr)}.</p>`;
    if (u.startsWith('at:')) { const Q = K.story(E, s.k, atOf(u)); q = { t: 'story', k: s.k, n: atOf(u), way: Q.way, done: 0 }; view = Q.view || 0; sel = Q.sel || null; draw(); side(head + when + `<h1>${Q.ask}</h1><div class="ch"></div>` + next('', 1)); wire(); return opts(Q.ch, x => end(x === Q.a, x)); }
    const a = by(u);
    q = { t: s.k, n: u, done: 0 }; if (s.k === 'name') show1(u); else view = last(a); draw();
    if (s.k === 'find') { side(head + when + (a.e && !K.the ? `<h1>Where did it happen?</h1><p class="hook">${D.f[u].q}</p><p>Tap the star.</p>` : `<h1>Find ${say(u)}${K.sayAs ? K.sayAs(E, u) : ''}</h1><p>${a.d ? 'Tap it on the map.' : a.e ? 'Tap its star.' : 'Tap its dot.'}</p>`) + next('', 1)); return wire(); }
    const title = K.title ? K.title(a) : a.d ? 'Who held this land?' : a.e ? 'What happened here?' : 'Which town is this?', like = K.like ? K.like(E, a) : (a.d ? Zs() : D.t.filter(x => !x.e === !a.e)).filter(x => x !== a);
    // Events are always picked from a list. Lands and towns are typed once they are known a little, as on the other maps.
    if (!listed(a) && !s.first && C.askMode('name', st().c[u + '|name']) === 'type') {
      side(head + when + `<h1>${title}</h1><form class="typed" autocomplete="off"><input id="sna-ans" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="Type the name" aria-label="Type the name"><button class="p">Check</button></form><p class="fine"><button class="link" id="sna-idk">I don’t know</button></p>` + next('', 1)); wire();
      const inp = $('ans'); setTimeout(() => inp.isConnected && inp.focus(), 50);
      $('side').querySelector('form').onsubmit = e => { e.preventDefault(); const v = inp.value.trim(); if (v) { const m = C.matchNames(v, names(u), like.filter(x => !x.d === !a.d).map(x => x.n)); end(m.ok, v, m); } };
      $('idk').onclick = () => end(false, '');
      return;
    }
    const o = sh([a, ...sh(like).sort((x, y) => (last(y) === last(a)) - (last(x) === last(a))).slice(0, C.kid() ? 1 : 3)]);
    side(head + when + `<h1>${title}</h1><div class="ch"></div>` + next('', 1)); wire();
    opts(o.map(x => x.n), x => end(x === u, x));
  }
  // Other names a typed answer may use.
  const ALSO = { 'Haudenosaunee': ['Iroquois', 'Iroquois Confederacy'], 'Wendat': ['Huron'], 'Quebec (province)': ['Quebec', 'Province of Quebec'], 'Creek': ['Muscogee'], 'Lakota': ['Sioux'], 'Republic of Texas': ['Texas'] };
  const names = u => [u, ...((K.also2 || ALSO)[u] || [])];
  // Always picked from a list, never typed: events, which have long names.
  const listed = a => K.listed ? K.listed(a) : a.e;
  function opts(o, f, show = String) {
    $('side').querySelector('.ch').innerHTML = o.map((x, i) => `<button data-i="${i}">${esc(String(show(x)))}</button>`).join('');
    $('side').querySelectorAll('[data-i]').forEach(b => b.onclick = () => f(o[b.dataset.i]));
  }
  // got: what was tapped, picked or typed. m: how a typed answer matched.
  function end(ok, got, m) {
    const s = R.l[R.i], u = s.u, key = u + '|' + s.k, secs = (Date.now() - s.t0) / 1000;
    let grade = !ok ? 1 : m && !m.exact ? 2 : (s.k !== 'find' && !m) || secs > 12 || s.first ? 3 : 4;
    st().c[key] = SRS.review(st().c[key] || {}, grade); st().s[u] = st().s[u] || today();
    const won = ok ? prizes() : []; save();
    R.n++; if (ok) R.ok++; else { R.miss.push(nameOf(u)); if (!s.retry) R.l.splice(Math.min(R.l.length, R.i + 5), 0, { t: 'q', u, k: s.k, y: s.y, retry: true }); }
    if (s.k === 'who') { const v = view, r = ring, a = aim; setY(s.y); view = v; ring = r; aim = a; }
    q.done = 1; if (s.k === 'find') { sel = u; bad = ok ? null : got; aim = ok ? near(u) : near(u, got); } if (q.t === 'story') { sel = q.n; aim = near(q.n); } draw();
    const body = s.k === 'year' ? K.yearCard ? K.yearCard(E) : `<h2>${s.y}</h2><p>${D.w}</p>` : s.k === 'who' ? chgHTML(chgOf(u)) + `<p class="fine">The map now shows ${s.y}.</p>` : card(atOf(u));
    const not = s.k === 'find' ? `That’s ${say(got)}. ${by(u).d ? 'The right place is outlined in green.' : 'The right place has the red ring.'}` : !got ? `This is ${say(u)}.` : q.t === 'story' && K.right ? K.right(E, got) : `Not ${say(got)}.`;
    // A land or town whose name was wrong, or not known, is typed once before moving on.
    s.idk = !ok && s.k === 'name' && !listed(by(u)) && (!got || !C.kid());
    const copy = s.idk ? `<form class="typed"><label for="sna-ans">Type it to remember it:</label><input id="sna-ans" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${esc(u)}"><button>Check</button></form>` : '';
    side(bar() + `<p class="${ok ? 'ok' : 'no'}">${ok ? 'Right.' + (m && !m.exact ? ` <span class="fine">(spelled ${esc(u)})</span>` : '') : not}</p>` + copy
      + (won.length ? duke() : '') + won.map(a => `<p class="ok">${a.place ? 'You won an object!' : 'You finished the whole map!'}</p>` + artCard(a)).join('') + body + (won.length || skills(u).length < 2 || q.t === 'story' ? '' : prog(u)) + next('Next', s.idk));
    wire();
    if (s.idk) { const f = $('side').querySelector('form'); f.onsubmit = e => { e.preventDefault(); const r = C.matchNames($('ans').value.trim(), names(u), []); if (r.ok) { f.innerHTML = `<p class="ok">${esc(u)} ✓</p>`; $('nx').hidden = false; $('nx').focus(); } else $('ans').select(); }; }
  }
  function done() {
    const m = [...new Set(R.miss)], r = R;
    const msg = `<b>${r.ok} of ${r.n} right${r.nu ? ` · ${r.nu} new` : ''}.</b>${m.length ? ' Coming back soon: ' + m.map(esc).join(', ') + '.' : ''}`;
    r.focus ? map(r.focus, msg) : home(msg);
  }

  // ---------- the list of maps, and one map ----------
  const clear = () => { q = null; sel = null; ring = null; R = null; };
  const roundNote = y => { const d = dueKeys(y).length, f = fresh(y, NEW_ROUND).some(([u]) => !u.startsWith('yr:')); return [d ? d + ' due for review' : '', f ? 'a few new things' : ''].filter(Boolean).join(' · ') || 'extra practice'; };
  // The Duke, dressed for this Spotlight (js/wardrobe.js). Grown-ups only.
  const duke = () => C.kid() ? '' : `<div class="duke-at">${CAST.dukeIn(K.key)}</div>`;
  function home(msg) {
    clear(); const on = years().filter(reached).pop() || years()[0]; setY(on); draw();
    side(`<button class="link" id="sna-home">‹ Home</button>${duke()}<h1>${K.name}</h1><p>${msg || K.blurb}</p>
      <button class="p big" id="sna-go">${msg ? 'Another round' : 'Today’s round'}<small>${roundNote()}</small></button>
      <ul class="yl">${years().map(y => { const n = yearDone(y), t = places(y).length, d = dueKeys(y).length; return `<li><button data-y="${y}">${K.row ? K.row(Y[y]) : `<b>${y}</b>`}<span>${reached(y) ? d ? d + ' due' : '' : 'not started'}</span><i></i><em>${n === t ? '★ ' : ''}${n}/${t}</em></button></li>`; }).join('')}</ul>
      <p class="fine">The numbers show places learned. A place counts as learned when you’ve been right on it on ${NEED} different days.</p>
      ${C.kid() ? '' : `<button id="sna-arts">Artifacts: ${ART.filter(a => st().w[a.id]).length} of ${ART.length}</button>`}`);
    $('home').onclick = close; $('go').onclick = () => start(0);
    if ($('arts')) $('arts').onclick = shelf;
    $('side').querySelectorAll('[data-y]').forEach(b => b.onclick = () => map(+b.dataset.y));
  }
  const key = () => { const ks = [...new Set(Zs().map(z => z.p))], before = Object.keys(Y).filter(y => y < yr).pop();
    return `<p class="fine key">${ks.map(c => `<span><i style="background:${Array.isArray(COL[c]) ? `linear-gradient(135deg,${COL[c].map((x, i, a) => `${x} ${i * 100 / a.length}% ${(i + 1) * 100 / a.length}%`).join(',')})` : COL[c]}"></i>${c === 'england' && yr < 1707 ? 'England' : T[c]}</span>`).join('')}<span><i style="background:#f3eddf"></i>Other Native lands</span>${D.t.some(t => t.w) ? `<span><i style="background:#f2b632;border-radius:9px;width:12px"></i>New town since ${before}</span>` : ''}</p>`; };
  function map(y, msg, stay) {
    const a = aim, v = view; clear(); setY(y); if (stay) { aim = a; view = v; } C.player()[K.key + 'Year'] = y; draw();
    side(`<button class="link" id="sna-bk">‹ ${K.all}</button>${K.heading ? K.heading(E) : `<h1>${y}</h1>`}<p class="fine">${yearDone(y)} of ${places(y).length} places learned</p>${msg ? `<p>${msg}</p>` : ''}
      <button class="p big" id="sna-go">${reached(y) ? 'Practice' : 'Start'} ${K.heading ? 'this map' : y}<small>${roundNote(y)}</small></button>
      ${K.key2 ? K.key2(E) : `<p>${D.i}</p>${key()}<p class="fine">${D.e}</p>`}`);
    $('bk').onclick = () => home(); $('go').onclick = () => start(y);
  }
  function pick(n) { sel = n; draw(); side(card(n) + prog(n) + '<div class="row"><button id="sna-bk">Back</button></div>'); $('bk').onclick = () => map(yr, '', 1); }

  // ---------- objects ----------
  // A place's object is won when the place is learned; a map's prize, when everything on it is.
  function prizes() {
    if (C.kid()) return [];
    const g = st(), won = [];
    for (const a of ART) if (!g.w[a.id] && (a.place ? a.years.some(v => reached(v) && learned(a.place[v])) : reached(a.years[0]) && yearDone(a.years[0]) === places(a.years[0]).length)) {
      g.w[a.id] = today(); won.push(a);
      if ((window.ARTIFACTS || []).some(x => x.id === a.id)) { const p = C.player(); p.arts = p.arts || {}; p.arts[a.id] = p.arts[a.id] || { at: Date.now() }; }
    }
    return won;
  }
  const artCard=a=>`<div class="art"><img src="${a.img}" alt="${esc(a.name)}" loading="lazy"><h2>${esc(a.name)}</h2><p class="kind">${esc(a.when)} · ${esc(a.where)}</p><p>${esc(a.note)}</p>${a.museum?`<p class="fine">${esc(a.museum)}</p>`:''}<p class="fine">Photo: ${esc(a.by)} · ${esc(a.lic)} · <a href="${a.file}" target="_blank" rel="noopener">Wikimedia Commons</a></p><p class="fine">Source: ${(a.src||[]).map(t=>`<a target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/${encodeURIComponent(t.replace(/ /g,'_'))}">Wikipedia, “${esc(t)}”</a>`).join(' · ')}</p></div>`;
  const artOf = (y, n) => !C.kid() && ART.find(a => a.place && a.place[y] === n);
  function prog(n) {
    const a = artOf(yr, n), d = daysOf(n);
    if (a && st().w[a.id]) return '<p class="fine">You won this:</p>' + artCard(a);
    if (learned(n)) return '<p class="fine">Learned.</p>';
    return `<p class="fine">${a ? '<b>There is an object to win here.</b> ' : ''}Right on ${Math.min(d, NEED)} of ${NEED} days.${d >= NEED ? rightOnce(n, 'find') ? ' Now name it once.' : ' Now find it once.' : ''}</p>`;
  }
  function shelf() {
    clear(); draw();
    side(`<h1>Artifacts</h1><p>Get a place right on ${NEED} different days to win its object. Learn every place on a map to win that map’s prize. What you win stays yours.</p>${ART.map(a => st().w[a.id] ? artCard(a) : `<div class="slot"><b>?</b><span>${a.place ? `${esc(a.place[a.years[0]])}, ${label(a.years[0])}<br>Right on ${Math.min(NEED, Math.max(...a.years.map(y => daysOf(a.place[y]))))} of ${NEED} days` : `The whole ${label(a.years[0])} map<br>${yearDone(a.years[0])} of ${places(a.years[0]).length} places learned`}</span></div>`).join('')}<div class="row"><button id="sna-bk">Back</button></div>`);
    $('bk').onclick = () => home();
  }

  // A land too small on the screen for a fingertip (Delaware on a phone) also counts when the tap lands just beside it; any other, within a hair of its edge.
  const nearly = (a, e) => {
    if (!a.d) return false;
    const b = near.box(a), tiny = Math.min(b[2] - b[0], b[3] - b[1]) * k < 36;
    return (tiny ? [3, 7, 11] : [3]).some(r => [0, 1, 2, 3, 4, 5, 6, 7].some(i => hit({ clientX: e.clientX + r * Math.cos(i * Math.PI / 4), clientY: e.clientY + r * Math.sin(i * Math.PI / 4) }, 'zone') === a));
  };
  const tap = e => {
    if (dragged) { dragged = false; return; }
    if (q) { if (q.done || q.t !== 'find') return; const a = by(q.n), h = nearly(a, e) ? a : hit(e, a.d ? 'zone' : 'town', a.e); if (!h || h === 'sea' || h === 'land' || K.shown && !K.shown(E, h)) return; return end(h === a, h.n); }
    if (R) return; // reading a new card: the map waits
    const h = K.fix ? K.fix(E, hit(e)) : hit(e), back = t => { sel = null; draw(); side(t + '<div class="row"><button id="sna-bk">Back</button></div>'); $('bk').onclick = () => map(yr, '', 1); };
    if (h === 'land') K.fix ? map(yr, '', 1) : back(`<h2>Native land</h2><p>Native nations lived here, and no colony had settled it in ${yr}.</p>`);
    else if (h && h.b) back(`<h2>${esc(h.b)}</h2><p>${esc(h.t)}</p><p class="fine">You won’t be tested on this one.</p>`);
    else if (h && h !== 'sea') pick(h.n);
  };

  // Cards due now, for the home screen (needs no map data).
  const due = p => Object.values((p[K.key] || {}).c || {}).filter(c => c.due <= Date.now()).length;
  // What js/persia.js may look at and use.
  const E = { $, esc, el, st, met, by, on, sh, say, near, reached, years, get C() { return C; }, get Y() { return Y; }, get D() { return D; }, get yr() { return yr; }, get k() { return k; }, get cam() { return cam0; }, get q() { return q; }, get sel() { return sel; }, get bad() { return bad; }, get round() { return R; }, rect, fit };
  return { E, init: c => { C = c; }, open, due, won: p => Object.keys((p[K.key] || {}).w || {}).length };
};
window.Shift = StoryMaps({ key: 'shift', global: 'SHIFT_NA', file: 'data/shift-na.js', first: 1607, name: 'Shifting North America', alt: 'Map of North America', all: 'All eleven maps',
  blurb: 'Eleven maps, in order. Each round brings a few new things, and older ones come back just as you’re about to forget them.' });
