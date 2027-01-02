// Man, Places / Mapotaur — screens and game flow.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const DAY = SRS.DAY;

  // ---------- content ----------
  const ITEMS = {};
  // Each continent has its own map, in its own projection. A place belongs to the map its shape is on.
  const GEOS = window.GEOS || { na: GEO };
  const REGIONS = [{ id: 'na', name: 'North America' }, { id: 'sa', name: 'South America' }, { id: 'eu', name: 'Europe' }, { id: 'af', name: 'Africa' }, { id: 'as', name: 'Asia' }, { id: 'oc', name: 'Oceania' }, { id: 'an', name: 'Antarctica' }].filter(r => GEOS[r.id]);
  // Spotlights: small, detailed maps learned like a continent (their own Topics, rounds and stars), opened from the Spotlight tile.
  const SPOTS = [{ id: 'cal', name: 'California', sub: 'Coast, rivers, mountains, cities, regions and highways' },
    { id: 'grc', name: 'Ancient Greece', sub: 'Cities, colonies, regions, islands, battles, sea routes and eras' }].filter(r => GEOS[r.id]);
  const cityIndex = {};
  for (const r in GEOS) for (const c of GEOS[r].cities) {
    const k = c.n + '|' + c.a3;
    c.region = r;
    // Two cities can share a name (Charleston): the bigger one wins the short key.
    if (!cityIndex[k] || cityIndex[k].pop < c.pop) cityIndex[k] = c;
    cityIndex[k + '|' + c.adm1] = c;
  }
  const geoOf = id => { for (const r in GEOS) if (GEOS[r].f[id]) return [r, GEOS[r].f[id]]; return [null, null]; };
  for (const id in PLACES) {
    const p = Object.assign({ id }, PLACES[id]);
    if (p.kind === 'city') {
      const c = cityIndex[p.at.join('|')];
      if (!c) { console.warn('No city point for', id, p.at); continue; }
      p.geo = { k: 'city', pt: c.pt, r: 1.2, c: c.pt, b: [c.pt[0] - 1.5, c.pt[1] - 1.5, c.pt[0] + 1.5, c.pt[1] + 1.5], a: 0 };
      p.pop = c.pop; p.region = c.region;
      // A city's cap is its rank as a capital (2 national, 1 state), not a capital's name: kept apart so a capital
      // city is never mistaken for a country with a capital (that froze rounds on Mexico City, Ottawa, Lima…).
      if (typeof p.cap !== 'string') { p.capRank = p.cap || 0; delete p.cap; }
    } else {
      [p.region, p.geo] = geoOf(id);
      if (!p.geo) { console.warn('No shape for', id); continue; }
      p.kind = p.kind || p.geo.k;
    }
    ITEMS[id] = p;
  }
  for (const r in GEOS) for (const id in GEOS[r].f) if (!ITEMS[id] && GEOS[r].f[id].k !== 'state' && GEOS[r].f[id].k !== 'country') console.info('Shape without content:', id);

  // Topics: leaves hold items; branches hold children. Every item learns its first leaf.
  const TOPIC = {}, LEAVES = [];
  (function walk(list, parent) {
    for (const t of list) {
      t.parent = parent; TOPIC[t.id] = t;
      t.region = parent ? parent.region : (t.region || 'na');
      t.hard = parent ? parent.hard : !!t.hard;
      t.extra = parent ? parent.extra : !!t.extra;
      if (t.children) walk(t.children, t);
      else {
        t.items = t.items.filter(id => ITEMS[id] || console.warn('Topic', t.id, 'missing', id));
        LEAVES.push(t);
        for (const id of t.items) if (!ITEMS[id].topic) ITEMS[id].topic = t.id;
      }
    }
  })(TOPICS, null);
  const leavesUnder = t => t.children ? t.children.flatMap(leavesUnder) : [t];
  // Topics a player has switched off for the daily round (a topic is off if it or any parent is).
  // Hard topics (states and provinces) follow the difficulty; extra topics (the small countries' departments) are off
  // at every level. Switching either on here (off[id] === false) brings it in anyway.
  const topicOff = t => {
    const off = (player && player.off) || {};
    let on = false;
    for (let x = t; x; x = x.parent) { if (off[x.id] === true) return true; if (off[x.id] === false) on = true; }
    if (on) return false;
    return !!(t.extra || (t.hard && !hardIncluded()));
  };
  // Hard topics come last in the teaching order.
  PATH.sort((a, b) => ((TOPIC[a] && TOPIC[a].hard) ? 1 : 0) - ((TOPIC[b] && TOPIC[b].hard) ? 1 : 0));
  const itemOff = id => { const t = TOPIC[ITEMS[id] && ITEMS[id].topic]; return t ? topicOff(t) : false; };
  const itemsUnder = t => [...new Set(leavesUnder(t).flatMap(l => l.items))];

  const POLITICAL = new Set(['country', 'state', 'city', 'region', 'road']);
  const skillsFor = it => {
    const s = ['where', 'name'];
    if (it.cap) s.push('capital');
    if (foundersOf(it).length && !kid()) s.push('founder');   // a Greek colony: which city founded it
    return s;
  };
  const cardId = (id, skill) => id + '|' + skill;

  // ---------- state ----------
  let player = null;
  let screen = 'who';
  let round = null;     // the quiz in progress
  let speed = null;     // the speed run in progress
  let explore = { layers: 'political', sel: null };
  const app = $('#app');
  const map = new MapView($('#map'));
  const panel = $('#panel');

  map.region = 'na';
  // Switch the map to a continent (redraws it only when it changes).
  function useRegion(r) {
    if (!r || map.region === r || !GEOS[r]) return;
    window.GEO = GEOS[r]; map.region = r; map.setGeo(GEO);
  }
  const missCount = {}; // names not known or got wrong, per player and place, this sitting only
  const inSpot = () => SPOTS.some(x => x.id === homeRegion());
  const homeRegion = () => (player && player.region && GEOS[player.region]) ? player.region : 'na';
  const here = it => it.region === map.region;
  const regionName = r => (REGIONS.find(x => x.id === r) || {}).name || ((SPOTS.find(x => x.id === r) || {}).name ? 'Spotlight: ' + SPOTS.find(x => x.id === r).name : r);
  const kid = () => player && player.look === 'kid';
  const age = () => (player && player.age) || 30;
  function brand() {
    document.body.dataset.look = kid() ? 'kid' : 'adult';
    $('#brand').innerHTML = kid() ? 'Mapotaur' : 'Man, <i>Places</i>';
    document.title = kid() ? 'Mapotaur' : 'Man, Places';
  }

  // Difficulty. 'auto' follows age (the original rules); easy, normal and hard override it.
  const LEVELS = [
    { id: 'auto', name: 'By age' },
    { id: 'easy', name: 'Easy', note: 'Always pick from four choices. 15 questions a round, 5 new places a day. Countries, cities and features; no states or provinces.' },
    { id: 'normal', name: 'Normal', note: 'Pick from choices at first, then type names you know. 30 questions a round, 10 new places a day. Countries, cities and features; no states or provinces.' },
    { id: 'hard', name: 'Hard', note: 'Type every name. 40 questions a round, 15 new places a day. States and provinces of the big countries too, after everything else.' },
  ];
  const level = () => (player && player.level) || 'auto';
  // States and provinces come up on Hard, and on By age for grown-ups. Easy, Normal and kids keep to countries, cities and features.
  const hardIncluded = () => {
    if (!player) return true;
    return level() === 'hard' || (level() === 'auto' && player.look !== 'kid');
  };

  // How a question is asked depends on the level (or age) and on how well the card is known.
  function askMode(skill, card) {
    if (skill === 'where') return 'find';
    if (skill === 'founder') return 'type';
    if (level() === 'easy') return 'pick';
    if (level() === 'hard') return 'type';
    const a = level() === 'normal' ? 30 : age();
    if (a < 9) return 'pick';
    const known = card && card.s ? card.s : 0;
    if (a < 12) return known >= 7 ? 'type' : 'pick';
    return known >= 2 || (card && card.n >= 2) ? 'type' : 'pick';
  }
  const BY_LEVEL = { easy: [5, 15], normal: [10, 30], hard: [15, 40] };
  const levelRound = () => BY_LEVEL[level()] ? BY_LEVEL[level()][1] : age() < 8 ? 15 : age() < 10 ? 20 : 30;
  // Questions per round: the player's own choice in Settings, or what the difficulty gives.
  const ROUND_SIZES = [10, 15, 20, 30, 40];
  const roundSize = () => (player && player.roundSize) || levelRound();
  // New places a day, never more than half a round, so short rounds still review what you know.
  const newPerDay = () => Math.min(BY_LEVEL[level()] ? BY_LEVEL[level()][0] : age() < 8 ? 5 : age() < 12 ? 8 : 10, Math.ceil(roundSize() / 2));
  // What "By age" means for this player right now, in words.
  function autoNote() {
    const a = age();
    const how = a < 9 ? 'Pick from four choices' : a < 12 ? 'Pick from choices until a place is well known, then type' : 'Pick at first, then type names you know';
    return `${how}. ${a < 8 ? 15 : a < 10 ? 20 : 30} questions a round, ${a < 8 ? 5 : a < 12 ? 8 : 10} new places a day.${player.look === 'kid' ? '' : ' States and provinces of the big countries too, after everything else.'}`;
  }

  // ---------- layout ----------
  function panelInsets() {
    const wide = window.innerWidth >= 900 && window.innerWidth > window.innerHeight;
    document.body.classList.toggle('wide', wide);
    const r = panel.getBoundingClientRect();
    const top = $('#top').getBoundingClientRect().bottom;
    if (panel.hidden || (r.top < 1 && r.width >= window.innerWidth)) return { top }; // the tablet home screen covers the map
    return wide ? { top, right: window.innerWidth - r.left } : { top, bottom: window.innerHeight - r.top };
  }
  function relayout() { map.setInsets(panelInsets()); }
  window.addEventListener('resize', () => { relayout(); });

  function show(html) {
    panel.hidden = false;
    panel.classList.remove('full');
    panel.innerHTML = html;
    panel.scrollTop = 0;
    Cast.bindDoug(panel); Cast.startDuke(panel);
    relayout();
    // The panel's new height changes how much map is visible: refit what we were showing.
    requestAnimationFrame(() => {
      relayout();
      if (map._lastFit) map.fit(map._lastFit.box, map._lastFit.pad, true);
    });
  }

  // ---------- who's playing ----------
  function renderWho() {
    map.setSkin('');
    screen = 'who';
    const db = SRS.db();
    document.body.dataset.look = 'adult';
    $('#brand').innerHTML = 'Man, <i>Places</i>';
    $('#who-chip').hidden = true;
    map.setLabels([]); map.clearMarks(); map.setLayerMode('political'); map.setFocus('');
    map.fitAll(true);
    const ps = db.players.filter(p => !p.removed);
    if (!ps.length) return renderEditPlayer(null); // someone new, or this device's first time
    startPage('who', 'Who’s playing?', `<div class="startlist">
        ${ps.map(p => `<button class="player" data-id="${p.id}"><span class="pname">${esc(p.name)}</span><span class="pmeta">${p.look === 'kid' ? 'Mapotaur' : 'Man, <i>Places</i>'}</span></button>`).join('')}
        <button class="player add" data-add>+ Add a player</button>
      </div>
      <p class="fine"><button class="link" data-sync>Family sync</button></p>`);
    panel.querySelectorAll('.player[data-id]').forEach(b => b.onclick = () => { selectPlayer(b.dataset.id); });
    $('[data-add]', panel).onclick = () => renderEditPlayer(null);
    $('[data-sync]', panel).onclick = renderSync;
  }
  // The start screen as printed matter: the whole-world cover beside a card with a printed heading (img/press/world-*.jpg, from
  // man-places-press/start.py). If the pictures can't load, the plain masthead and heading show instead.
  function startPage(piece, title, body) {
    show(`<div class="spread start printed"><div class="cover"><header class="mast"><h1><span>Man,</span> <span>Places</span></h1><p>An Illustrated Atlas</p></header>
        <div class="pcover" role="img" aria-label="Man, Places: An Illustrated Atlas"></div></div>
      <div class="toc"><section class="startcard"><h1 class="startname">${title}</h1>${body}</section></div></div>`);
    const el = $('.spread', panel);
    [['cover', 'world-cover'], ['card', 'world-' + piece]].forEach(([k, f]) => {
      const im = new Image(), url = new URL(`img/press/${f}.jpg`, location.href).href;
      im.onerror = () => el.classList.remove('printed'); im.src = url;
      el.style.setProperty(`--p-${k}`, `url("${url}")`);
    });
  }
  function selectPlayer(id) {
    const db = SRS.db();
    player = db.players.find(p => p.id === id);
    db.current = id; SRS.saveLocal();
    renderHome();
  }
  // The grown-ups page: every setting for this player in one full-screen page, like the one in Tom's apps.
  let gConfirm = null; // which risky button is waiting for a second tap: 'remove' | 'wipe'
  const grownTitle = () => kid() ? 'For grown-ups' : 'Settings';
  function chooseTree() {
    player.off = player.off || {};
    const box = (t, depth) => `<li class="d${depth}"><label><input type="checkbox" data-id="${t.id}" ${topicOff(t) ? '' : 'checked'}> ${esc(t.name)}</label>
      ${t.children && depth < 2 ? `<ul>${t.children.map(c => box(c, depth + 1)).join('')}</ul>` : ''}</li>`;
    return `<ul class="choose">${TOPICS.filter(t => t.region === homeRegion()).map(t => box(t, 0)).join('')}</ul>`;
  }
  function bindChooseTree(after) {
    const sync = () => panel.querySelectorAll('.choose input').forEach(x => {
      const t = TOPIC[x.dataset.id];
      x.disabled = !!(t.parent && topicOff(t.parent));
    });
    panel.querySelectorAll('.choose input').forEach(x => x.onchange = () => { player.off[x.dataset.id] = !x.checked; SRS.touch(player); sync(); if (after) after(); });
    sync();
  }
  const G_TABS = [['player', 'Player'], ['screen', 'Screen'], ['difficulty', 'Difficulty'], ['round', 'Today’s round'], ['progress', 'Progress'], ['sync', 'Sync and backup'], ['reset', 'Start over']];
  let gTab = 'player';   // which Settings section is showing
  let gRestore = null;   // players read from a backup file, waiting for a yes
  let gMessage = '';     // what the last backup or restore did
  function renderSettings() { gTab = 'player'; gConfirm = gRestore = null; gMessage = ''; renderGrownups(); }
  function saveBackup() {
    const name = `man-places-backup-${SRS.dayKey()}.json`;
    const file = new File([JSON.stringify(SRS.backup(), null, 1)], name, { type: 'application/json' });
    // From the home screen on an iPad, the share sheet (Save to Files) is safer than a download.
    if (navigator.standalone && navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file] }).catch(() => {}); return; }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(file); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  function restoreList() {
    const have = new Set(SRS.db().players.map(p => p.id));
    return `<p><b>In this backup:</b></p><ul class="list">${gRestore.map(p => `<li><span>${esc(p.name)}${p.removed ? ' (removed)' : ''}</span><span>${Object.keys(p.seen).filter(id => ITEMS[id]).length} places met · ${have.has(p.id) ? 'on this iPad' : 'new here'}</span></li>`).join('')}</ul>
      <p class="note">Restoring puts back these players’ saved settings and progress. Anything learned since the backup is kept, and players not in the file stay as they are.</p>
      <div class="row"><button class="btn primary" id="g-restore-yes">Yes, restore</button><button class="btn" id="g-restore-no">Cancel</button></div>`;
  }
  function renderGrownups() {
    screen = 'settings';
    const L = level(), now = Date.now();
    const seg = (name, opts, cur) => `<div class="seg">${opts.map(([v, t]) => `<button data-${name}="${v}" class="${String(cur) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
    const levelNote = L === 'auto' ? `For age ${age()}: ${autoNote()}` : LEVELS.find(l => l.id === L).note;
    const progress = REGIONS.map(r => {
      const ids = Object.keys(ITEMS).filter(id => ITEMS[id].region === r.id);
      const met = ids.filter(id => player.seen[id]).length, mastered = ids.filter(id => player.seen[id] && itemMastered(id, now)).length;
      const stars = TOPICS.filter(t => t.region === r.id).map(t => [t, topicStatus(t, now)]);
      return `<h3>${esc(r.name)}</h3><p class="note">${met} of ${ids.length} places met · ${mastered} mastered</p>
        <ul class="list">${stars.map(([t, st]) => `<li><span>${esc(t.name)}</span><span>${st.star ? '★ ' : ''}${st.done}/${st.total}</span></li>`).join('')}</ul>`;
    }).join('');
    const s = SRS.sync;
    show(`<div class="gp">
      <header class="gp-top"><h1 class="screen-title">${grownTitle()}</h1><button class="btn" id="g-back">Back to ${esc(player.name)}</button></header>
      <nav class="gp-tabs">${G_TABS.map(([id, t]) => `<button data-tab="${id}">${t}</button>`).join('')}</nav>

      <section data-sec="player">
        <h2>Player</h2>
        <label class="field">Name<input id="g-name" value="${esc(player.name)}" autocomplete="off" autocapitalize="words"></label>
        <label class="field">Age<input id="g-age" type="number" inputmode="numeric" min="3" max="120" value="${player.age || ''}"></label>
        <div class="setrow"><span class="lab">Look</span>${seg('look', [['kid', 'Mapotaur (kids)'], ['adult', 'Man, <i>Places</i> (grown-ups)']], player.look)}</div>
        <div class="row"><button class="btn primary" id="g-save">Save name and age</button><span class="note" id="g-saved"></span></div>
        <div class="row"><button class="btn" id="g-who">Switch player</button></div>
      </section>

      <section data-sec="screen">
        <h2>Screen</h2>
        <div class="setrow"><span class="lab">Night mode</span>${seg('screen', [['auto', 'Auto'], ['day', 'Day'], ['night', 'Night']], Theme.get())}</div>
        <p class="note">Auto follows this iPad’s dark mode. Night mode is set for this iPad, for every player.</p>
      </section>

      <section data-sec="difficulty">
        <h2>Difficulty</h2>
        <div class="setrow">${seg('level', LEVELS.map(l => [l.id, l.name]), L)}</div>
        <p class="note">${esc(levelNote)}</p>
        <div class="setrow"><span class="lab">Questions per round</span>${seg('size', [['', `Auto (${levelRound()})`], ...ROUND_SIZES.map(n => [n, n])], player.roundSize || '')}</div>
        <p class="note">Auto follows the difficulty. New places are never more than half a round, so short rounds still review what’s been learned.</p>
      </section>

      <section data-sec="round">
        <h2>Today’s round</h2>
        ${REGIONS.length > 1 ? `<div class="setrow"><span class="lab">Map</span>${seg('region', REGIONS.map(r => [r.id, esc(r.name)]), homeRegion())}</div>` : ''}
        <p class="note">Topics switched off stop coming up in Today’s round for ${esc(regionName(homeRegion()))}. They can still be practiced from Topics. The departments of the small countries (Central America, Cuba, Ecuador, Paraguay, Uruguay, Guyana and Suriname) start off at every difficulty; tick them here to add them.</p>
        ${chooseTree()}
        <div class="row"><button class="btn" id="g-allon">All on</button></div>
      </section>

      <section data-sec="progress">
        <h2>Progress</h2>
        ${progress}
      </section>

      <section data-sec="sync">
        <h2>Sync between iPads</h2>
        <p class="note">Progress is saved on this iPad. Sync shares every player’s progress between your iPads through a private family code.</p>
        ${s.code ? `<div class="setrow"><span class="lab">This iPad’s code</span><b class="code">${esc(s.code)}</b></div><p class="note">Status: ${esc(s.status)}${s.error ? ' — ' + esc(s.error) : ''}</p>
          <div class="row"><button class="btn" id="g-snow">Sync now</button><button class="btn" id="g-soff">Turn off on this iPad</button></div>`
          : `<div class="row"><button class="btn" id="g-snew">Make a family code</button></div>
             <label class="field">Or type the code from another iPad<input id="g-scode" autocomplete="off" autocapitalize="none" placeholder="abcd-efgh-jkmn"></label>
             <div class="row"><button class="btn" id="g-sjoin">Join</button></div>`}
        <h2 class="gp-sub">Backup</h2>
        <p class="note">Saves every player’s progress and settings in one file. Keep it somewhere safe, such as Files or email.</p>
        <div class="row"><button class="btn" id="g-backup">Save a backup</button><button class="btn" id="g-restore">Restore from a backup</button></div>
        <input type="file" id="g-file" accept=".json,application/json" hidden>
        ${gMessage ? `<p class="note">${esc(gMessage)}</p>` : ''}
        ${gRestore ? restoreList() : ''}
      </section>

      <section data-sec="reset">
        <h2>Start over</h2>
        <p class="note">Clears ${esc(player.name)}’s places, stars, speed runs and history. Keeps the name and settings.${s.code ? ' Synced iPads will start over too.' : ''}</p>
        <div class="row">${gConfirm === 'wipe' ? `<button class="btn danger" id="g-wipe-yes">Yes, erase ${esc(player.name)}’s progress</button><button class="btn" id="g-cancel">Cancel</button>` : `<button class="btn danger" id="g-wipe">Reset all progress</button>`}</div>
        <p class="note">Removing a player hides them from Who’s playing. Their progress stays saved.</p>
        <div class="row">${gConfirm === 'remove' ? `<button class="btn danger" id="g-rm-yes">Yes, remove ${esc(player.name)}</button><button class="btn" id="g-cancel">Cancel</button>` : `<button class="btn danger" id="g-rm">Remove this player</button>`}</div>
      </section>
    </div>`);
    panel.classList.add('full');
    const redo = () => { SRS.touch(player); renderGrownups(); };
    // One section at a time. The others stay on the page, so a half-typed name isn't lost.
    const showTab = () => {
      panel.querySelectorAll('[data-sec]').forEach(x => x.hidden = x.dataset.sec !== gTab);
      panel.querySelectorAll('[data-tab]').forEach(b => { b.classList.toggle('on', b.dataset.tab === gTab); b.setAttribute('aria-pressed', b.dataset.tab === gTab); });
    };
    panel.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { gTab = b.dataset.tab; showTab(); panel.scrollTop = 0; });
    showTab();
    $('#g-backup').onclick = saveBackup;
    $('#g-restore').onclick = () => $('#g-file').click();
    $('#g-file').onchange = async e => {
      const f = e.target.files[0];
      if (!f) return;
      gRestore = SRS.readBackup(await f.text().catch(() => ''));
      gMessage = gRestore ? '' : 'That file isn’t a Man, Places backup. Nothing was changed.';
      renderGrownups();
    };
    if (gRestore) {
      $('#g-restore-no').onclick = () => { gRestore = null; renderGrownups(); };
      $('#g-restore-yes').onclick = async () => {
        const players = gRestore, id = player.id;
        gRestore = null; $('#g-restore-yes').disabled = true;
        await SRS.restoreBackup(players);
        player = SRS.db().players.find(p => p.id === id);
        gMessage = `Restored ${players.map(p => p.name).join(', ')}.`;
        brand(); useRegion(homeRegion()); renderGrownups();
      };
    }
    $('#g-back').onclick = () => { gConfirm = null; renderHome(); };
    $('#g-save').onclick = () => {
      const name = $('#g-name').value.trim(), a = parseInt($('#g-age').value, 10);
      if (!name || !a) { $('#g-name').focus(); return; }
      Object.assign(player, { name, age: a }); SRS.touchRoster(); SRS.touch(player); brand();
      $('#g-saved').textContent = 'Saved.';
    };
    panel.querySelectorAll('[data-look]').forEach(b => b.onclick = () => { player.look = b.dataset.look; SRS.touchRoster(); brand(); redo(); });
    panel.querySelectorAll('[data-screen]').forEach(b => b.onclick = () => { Theme.set(b.dataset.screen); renderGrownups(); });
    panel.querySelectorAll('[data-level]').forEach(b => b.onclick = () => {
      player.level = b.dataset.level === 'auto' ? undefined : b.dataset.level;
      redo();
    });
    panel.querySelectorAll('[data-size]').forEach(b => b.onclick = () => { player.roundSize = b.dataset.size ? +b.dataset.size : undefined; redo(); });
    panel.querySelectorAll('[data-region]').forEach(b => b.onclick = () => { player.region = b.dataset.region; useRegion(homeRegion()); redo(); });
    bindChooseTree();
    $('#g-allon').onclick = () => { player.off = {}; redo(); };
    if (s.code) {
      $('#g-snow').onclick = async () => { await SRS.pullRemote(); renderGrownups(); };
      $('#g-soff').onclick = () => { SRS.stopSync(); renderGrownups(); };
    } else {
      $('#g-snew').onclick = async () => { await SRS.startSync(SRS.makeCode()); for (const q of SRS.db().players) SRS.touch(q); renderGrownups(); };
      $('#g-sjoin').onclick = async () => { const c = $('#g-scode').value.trim(); if (c.length >= 12) { await SRS.startSync(c); renderGrownups(); } };
    }
    const cancel = $('#g-cancel'); if (cancel) cancel.onclick = () => { gConfirm = null; renderGrownups(); };
    if ($('#g-wipe')) $('#g-wipe').onclick = () => { gConfirm = 'wipe'; renderGrownups(); };
    if ($('#g-rm')) $('#g-rm').onclick = () => { gConfirm = 'remove'; renderGrownups(); };
    if ($('#g-wipe-yes')) $('#g-wipe-yes').onclick = () => {
      Object.assign(player, { cards: {}, stars: {}, speed: {}, seen: {}, arts: {}, shift: { d: {}, w: {} }, daily: null, history: [], days: {} });
      gConfirm = null; redo();
    };
    if ($('#g-rm-yes')) $('#g-rm-yes').onclick = () => { player.removed = true; SRS.touchRoster(); gConfirm = null; player = null; renderWho(); };
    $('#g-who').onclick = () => { gConfirm = null; renderWho(); };
  }
  function renderEditPlayer(p) {
    const first = !p && !SRS.db().players.some(x => !x.removed);
    if (!p) screen = first ? 'who' : 'newplayer';
    const form = `
      ${first ? '<p class="startline">Learn the countries, cities, rivers and seas of the world, a few at a time.</p>' : ''}
      <label class="field">Name<input id="pn" value="${esc(p ? p.name : '')}" autocomplete="off" autocapitalize="words"></label>
      <label class="field">Age<input id="pa" type="number" inputmode="numeric" min="3" max="120" value="${p ? p.age : ''}"></label>
      <fieldset class="field look"><legend>Look</legend>
        <label><input type="radio" name="look" value="kid" ${p && p.look === 'kid' ? 'checked' : ''}> Mapotaur <span class="fine">(kids)</span></label>
        <label><input type="radio" name="look" value="adult" ${p && p.look === 'adult' ? 'checked' : ''}> Man, <i>Places</i> <span class="fine">(grown-ups)</span></label>
        <p class="fine">If you leave this, it is picked from the age.</p>
      </fieldset>
      <div class="row">
        <button class="btn primary" id="psave">${first ? 'Start' : 'Save'}</button>
        ${first ? '' : '<button class="btn" id="pcancel">Cancel</button>'}
        ${p ? '<button class="btn danger" id="pdel">Remove</button>' : ''}
      </div>${first ? '<p class="fine">Already play on another device? <button class="link" data-sync>Family sync</button></p>' : ''}`;
    if (p) show(`<h1 class="screen-title">Edit player</h1>${form}`); else startPage(first ? 'new' : 'add', first ? 'Start here' : 'New player', form);
    if (first) $('[data-sync]', panel).onclick = renderSync; else $('#pn').focus(); // no keyboard over a newcomer's first look
    if (!first) $('#pcancel').onclick = () => p ? renderHome() : renderWho();
    $('#psave').onclick = () => {
      const name = $('#pn').value.trim(), a = parseInt($('#pa').value, 10);
      if (!name || !a) { $('#pn').focus(); return; }
      const lookSel = panel.querySelector('input[name=look]:checked');
      const look = lookSel ? lookSel.value : (a < 13 ? 'kid' : 'adult');
      const db = SRS.db();
      if (p) Object.assign(p, { name, age: a, look });
      else { p = SRS.newPlayer(name, a); p.look = look; db.players.push(p); }
      SRS.touchRoster(); SRS.touch(p);
      selectPlayer(p.id);
    };
    if (p) $('#pdel').onclick = () => {
      if (!confirm(`Remove ${p.name}? Their progress stays saved, but they won’t be listed.`)) return;
      p.removed = true; SRS.touchRoster(); player = null; renderWho();
    };
  }
  function renderSync() {
    const s = SRS.sync;
    show(`
      <h1 class="screen-title">Family sync</h1>
      <p>Progress is saved on this iPad. Sync shares every player’s progress between your iPads through a private family code.</p>
      ${s.code ? `<p>This iPad’s code: <b class="code">${esc(s.code)}</b></p><p class="fine">Status: ${esc(s.status)}${s.error ? ' — ' + esc(s.error) : ''}</p>
        <div class="row"><button class="btn" id="snow">Sync now</button><button class="btn" id="soff">Turn off on this iPad</button></div>`
        : `<div class="row"><button class="btn primary" id="snew">Make a family code</button></div>
           <label class="field">Or type the code from another iPad<input id="scode" autocomplete="off" autocapitalize="none" placeholder="abcd-efgh-jkmn"></label>
           <div class="row"><button class="btn" id="sjoin">Join</button></div>`}
      <div class="row"><button class="btn" id="sback">Back</button></div>`);
    $('#sback').onclick = () => player ? renderHome() : renderWho();
    if (s.code) {
      $('#snow').onclick = async () => { await SRS.pullRemote(); renderSync(); };
      $('#soff').onclick = () => { SRS.stopSync(); renderSync(); };
    } else {
      $('#snew').onclick = async () => { await SRS.startSync(SRS.makeCode()); for (const p of SRS.db().players) SRS.touch(p); renderSync(); };
      $('#sjoin').onclick = async () => { const c = $('#scode').value.trim(); if (c.length >= 12) { await SRS.startSync(c); renderSync(); } };
    }
  }

  // ---------- mastery ----------
  const MASTER_DAYS = 3, KEEP = 90 * DAY, AT_RISK = 75 * DAY;
  function itemMastered(id, now = Date.now()) {
    return skillsFor(ITEMS[id]).every(sk => {
      const c = player.cards[cardId(id, sk)];
      return c && (c.days || []).length >= MASTER_DAYS && c.ok && now - c.ok < KEEP;
    });
  }
  function topicStatus(t, now = Date.now()) {
    const items = itemsUnder(t);
    const done = items.filter(id => itemMastered(id, now)).length;
    const st = player.stars[t.id];
    const sp = player.speed[t.id];
    return { total: items.length, done, star: done === items.length && items.length > 0,
      starAt: st && st.at, speed: sp && now - sp.at < KEEP, speedAt: sp && sp.at, lapsed: !!(st && done < items.length) };
  }
  // Award stars that are newly earned; returns their names for the round's end.
  function checkStars() {
    const now = Date.now(), earned = [], kept = [];
    for (const t of Object.values(TOPIC)) {
      const s = topicStatus(t, now);
      if (s.star && !player.stars[t.id]) { player.stars[t.id] = { at: now }; earned.push(t.name); }
      if (s.star && player.stars[t.id]) {
        const st = player.stars[t.id];
        st.kept = now;
        if (now - (st.toasted || st.at) > KEEP) { st.toasted = now; kept.push(t.name); }
      }
    }
    checkStars.kept = kept;
    return earned;
  }

  // ---------- choosing today's questions ----------
  function introduced(id) { return !!player.seen[id]; }
  function nextNewItems(n, focus) {
    const order = focus ? itemsUnder(TOPIC[focus]) : PATH.flatMap(tid => TOPIC[tid] ? itemsUnder(TOPIC[tid]) : []).filter(id => !itemOff(id) && ITEMS[id] && ITEMS[id].region === homeRegion());
    const out = [];
    for (const id of order) {
      if (out.length >= n) break;
      if (ITEMS[id] && !introduced(id) && !out.includes(id)) out.push(id);
    }
    return out;
  }
  function buildRound(focus) {
    const now = Date.now();
    const scope = focus ? new Set(itemsUnder(TOPIC[focus])) : null;
    const inScope = id => scope ? scope.has(id) : !itemOff(id) && ITEMS[id].region === homeRegion();
    const cards = Object.entries(player.cards).filter(([k]) => ITEMS[k.split('|')[0]] && inScope(k.split('|')[0]) && !isDrill(k));
    // First, up to three places missed last time; then mix-ups, drills and everything else.
    const warm = lastMisses(inScope), mixes = mixesFor(inScope), drills = pickDrills(inScope, now);
    const size = Math.max(5, roundSize() - warm.length - mixes.length * 2 - drills.length);
    const due = cards.filter(([, c]) => c.due <= now).sort((a, b) => SRS.R(a[1], now) - SRS.R(b[1], now));
    // Mastered items that are about to lapse come back for a check.
    const atRisk = cards.filter(([k, c]) => c.ok && now - c.ok > AT_RISK && c.due > now);
    const today = SRS.dayKey(now);
    const introducedToday = Object.values(player.seen).filter(d => d === today).length;
    let picks = [...new Set([...due, ...atRisk].map(([k]) => k))].filter(k => !warm.includes(k));
    // Extra practice only for cards still being learned: fewer than 3 right answers, and not already
    // answered right today. A card with 3 right answers waits until spaced repetition says it's due.
    const rightCount = c => c.right != null ? c.right : Math.max(0, (c.n || 0) - (c.lapses || 0));
    const shaky = cards.filter(([k, c]) => !picks.includes(k) && !warm.includes(k) && rightCount(c) < 3 && !(c.ok && SRS.dayKey(c.ok) === today))
      .sort((a, b) => SRS.R(a[1], now) - SRS.R(b[1], now)).map(([k]) => k);
    let newSlots = Math.max(0, newPerDay() - introducedToday);
    if (due.length > size * 0.8) newSlots = Math.min(newSlots, 2);
    if (focus) newSlots = Math.max(newSlots, 4);
    // Grown-ups: room left in the round goes to new places rather than repeats.
    if (age() >= 12) newSlots = Math.max(newSlots, Math.ceil((size - picks.length - shaky.length) / 2.5));
    const fresh = nextNewItems(newSlots, focus);
    if (picks.length + fresh.length * 2 < size) picks = picks.concat(shaky.slice(0, size - picks.length - fresh.length * 2));
    picks = picks.slice(0, size - fresh.length * 2);
    // New places: meet one, then find it a couple of steps later, then name it later still.
    // Each step gets a position; reviews are spread evenly between them.
    const ev = [];
    fresh.forEach((id, i) => {
      ev.push({ pos: i * 3, s: { t: 'intro', id } });
      ev.push({ pos: i * 3 + 2.5, s: { t: 'q', card: cardId(id, 'where'), first: true } });
      ev.push({ pos: i * 3 + 6.5, s: { t: 'q', card: cardId(id, 'name'), first: true } });
      if (skillsFor(ITEMS[id]).includes('founder')) ev.push({ pos: i * 3 + 8.5, s: { t: 'q', card: cardId(id, 'founder'), first: true } });
    });
    const span = Math.max(fresh.length * 3 + 7, picks.length);
    shuffle(picks).forEach((k, j) => ev.push({ pos: (j + 0.5) * span / Math.max(1, picks.length) + 0.01, s: { t: 'q', card: k } }));
    drills.forEach((card, j) => ev.push({ pos: (j + 0.7) * span / drills.length + 0.02, s: { t: 'q', card } }));
    const steps = ev.sort((a, b) => a.pos - b.pos).map(e => e.s);
    // Space out any two questions about the same place.
    for (let i = 1; i < steps.length; i++) {
      const a = steps[i - 1], b = steps[i];
      const ia = a.t === 'intro' ? a.id : a.card.split('|')[0], ib = b.t === 'intro' ? b.id : b.card.split('|')[0];
      if (ia === ib && !(a.t === 'intro') && i + 1 < steps.length) [steps[i], steps[i + 1]] = [steps[i + 1], steps[i]];
    }
    mixes.forEach((k, j) => steps.splice(Math.min(steps.length, 2 + Math.round((j + 0.4) * steps.length / mixes.length)), 0, ...mixSteps(k)));
    steps.unshift(...warm.map(card => ({ t: 'q', card, why: 'warm' })));
    if (!steps.length) return null;
    return { steps, i: 0, right: 0, wrong: 0, asked: 0, focus, misses: [], newIds: fresh, startedAt: now };
  }

  // ---------- home ----------
  function renderHome() {
    map.setSkin(''); map.onTrace = null; blank('');
    screen = 'home'; round = null; speed = null;
    brand();
    useRegion(homeRegion());
    $('#who-chip').hidden = false;
    $('#who-chip').textContent = player.name;
    map.setLabels(politicalLabels()); map.clearMarks(); map.setLayerMode('political'); map.setFocus('');
    map.setCities(cityDots(40));
    const now = Date.now();
    const dueIn = r => Object.entries(player.cards).filter(([k, c]) => ITEMS[k.split('|')[0]] && ITEMS[k.split('|')[0]].region === r && c.due <= now).length;
    const due = dueIn(homeRegion());
    const today = SRS.dayKey(now);
    const doneToday = (player.history || []).filter(h => h.day === today).length;
    const stars = Object.values(TOPIC).filter(t => t.region === homeRegion() && topicStatus(t, now).star);
    const known = Object.keys(player.seen).filter(id => ITEMS[id] && ITEMS[id].region === homeRegion()).length;
    gatherDays();
    const daysIn = r => ((player.days || {})[r] || []).length, nDays = daysIn(homeRegion());
    const placeName = (REGIONS.concat(SPOTS).find(x => x.id === homeRegion()) || {}).name || '';
    const hasHist = homeRegion() === 'na' || HistWorld.has(homeRegion());
    const chip = (r, spot) => { const on = r.id === homeRegion(), d = on ? 0 : dueIn(r.id);
      return `<button class="chip${on ? ' on' : ''}${spot ? ' spot' : ''}" data-r="${r.id}" aria-pressed="${on}"><span>${esc(r.name)}${d ? ` <span class="badge">${d}</span>` : ''}</span><i class="lead" aria-hidden="true"></i><small>${spot ? '<span class="sp">Spotlight · </span>' : ''}${daysIn(r.id) ? `${daysIn(r.id)} day${daysIn(r.id) === 1 ? '' : 's'}` : 'new'}</small></button>`; };
    const roundNote = `${esc(placeName)} · ${roundSize()} questions${due ? ` · ${due} due for review` : ''}${player.off && Object.values(player.off).some(Boolean) ? ' · some topics off' : ''}`;
    if (kid()) show(`
      ${mapotaurSays(homeLine(due, known))}
      <h1 class="screen-title">Hello, ${esc(player.name)}</h1>
      <div class="places">
        <div class="chips">${REGIONS.map(r => chip(r, 0)).join('')}<p class="spothead" aria-hidden="true">Spotlight</p>${SPOTS.map(r => chip(r, 1)).join('')}</div>
      </div>
      <h2 class="homeh"><span>Practice</span></h2>
      ${nDays ? `<p class="daysline">You have practiced ${esc(placeName)} on <b>${nDays} day${nDays === 1 ? '' : 's'}</b>${player.days[homeRegion()].includes(today) ? ', today included' : ''}.</p>` : ''}
      ${roundupReady() ? `<div class="grid2"><button class="btn tile wide" id="go-roundup"><b>Daily roundup</b><span>${roundupReady()} missed or due places, from all your maps</span></button></div>` : ''}
      <button class="btn primary big" id="go-daily">${doneToday ? 'Another round' : 'Today’s round'}<span class="sub">${roundNote}</span></button>
      <div class="grid2"><button class="btn tile wide" id="go-topics"><b>Topics</b><span>Practice one thing, like rivers or capitals</span></button>${coldReady() ? `<button class="btn tile wide" id="go-cold"><b>Cold check</b><span>${coldReady()} places you haven’t seen in weeks: what stuck?</span></button>` : ''}</div>
      <h2 class="homeh"><span>Explore</span></h2>
      <div class="grid2">
        <button class="btn tile${hasHist ? '' : ' wide'}" id="go-explore"><b>Map</b><span>Tap any place</span></button>
        ${hasHist ? '<button class="btn tile" id="go-hist"><b>History</b><span>The map through time</span></button>' : ''}
      </div>
      <h2 class="homeh"><span>My collection</span></h2>
      <div class="grid2"><button class="btn tile wide" id="go-zoo"><b>Animal cards</b><span>${allAnimals().filter(k => zoo()[k]).length} of ${allAnimals().length} collected</span></button></div>
      <p class="stat">${esc(placeName)}: ${known} place${known === 1 ? '' : 's'} met · ${Object.values(ITEMS).filter(it => it.region === homeRegion() && itemMastered(it.id, now)).length} mastered${stars.length ? ` · ${stars.length} ★` : ''}</p>
      <p class="fine"><button class="link" id="go-settings">${grownTitle()}</button> · <button class="link" id="go-who">Switch player</button></p>`);
    // Grown-ups: the cover (tap it to change maps), today's round, three tabs and the Spotlights. Nothing else.
    else show(`<div class="spread front"><div class="cover">${mastHTML()}${pressHTML()}</div><div class="acts">
      <h2 class="homeh"><span>${esc(placeName)}</span></h2>
      ${nDays ? `<p class="daysline">You have practiced ${esc(placeName)} on <b>${nDays} day${nDays === 1 ? '' : 's'}</b>${player.days[homeRegion()].includes(today) ? ', today included' : ''}.</p>` : ''}
      <button class="btn primary big" id="go-daily">${doneToday ? 'Another round' : 'Today’s round'}<span class="sub">${roundNote}</span></button>
      ${roundupReady() || coldReady() ? `<div class="grid2">${roundupReady() ? `<button class="btn tile wide" id="go-roundup"><b>Daily roundup</b><span>${roundupReady()} missed or due places, from all your maps</span></button>` : ''}${coldReady() ? `<button class="btn tile wide" id="go-cold"><b>Cold check</b><span>${coldReady()} places you haven’t seen in weeks: what stuck?</span></button>` : ''}</div>` : ''}
      ${homeRegion() === 'grc' ? `<div class="grid2"><button class="btn tile wide" id="go-persia"><b>The Persian Wars</b><span>${Persia.due(player) ? `${Persia.due(player)} due for review` : 'Five maps of the war with Persia, 499–449 BC'}</span></button></div>` : ''}
      <div class="tabs3">${tabHTML('go-topics', 'tabmaps', 'Maps')}${hasHist ? tabHTML('go-hist', 'tabhist', 'History') : ''}${tabHTML('go-arts', 'tabcoll', 'Collection')}</div>
      ${spotsHTML()}
      ${regionsHTML()}
      <p class="fine foot"><span>${esc(longDate())} · For ${esc(player.name)}</span><span><button class="link" id="go-settings">${grownTitle()}</button><button class="link" id="go-who">Switch player</button></span></p></div></div>`);
    if (!kid()) pressOn(doneToday > 0);
    map.fitAll(true);
    bindAreas();
    $('#go-daily').onclick = () => startRound(null);
    if ($('#go-roundup')) $('#go-roundup').onclick = startRoundup;
    $('#go-topics').onclick = () => renderTopics(null);
    if ($('#go-cold')) $('#go-cold').onclick = startCold;
    if ($('#go-explore')) $('#go-explore').onclick = renderExplore;
    if ($('#go-cover')) $('#go-cover').onclick = renderAreas;
    if ($('#go-plate')) { $('#go-plate').onclick = renderAreas; paintPlate(); inkGrain(); }
    if ($('#go-hist')) $('#go-hist').onclick = () => HistWorld.explore();
    if ($('#go-persia')) $('#go-persia').onclick = () => Persia.open();
    if ($('#go-zoo')) $('#go-zoo').onclick = renderZoo;
    if ($('#go-arts')) $('#go-arts').onclick = Artifacts.render;
    $('#go-settings').onclick = renderSettings;
    $('#go-who').onclick = renderWho;
  }

  // Printed pieces of the front page (img/press): the name shows in plain type if a picture can't load.
  const pressImg = (piece, alt) => `<img src="img/press/${homeRegion()}-${piece}.jpg" alt="${esc(alt)}">`;
  const tabHTML = (id, piece, name) => `<button id="${id}" type="button">${pressImg(piece, name)}</button>`;
  const dueOn = r => Object.entries(player.cards).filter(([k, c]) => ITEMS[k.split('|')[0]] && ITEMS[k.split('|')[0]].region === r && c.due <= Date.now()).length;
  // A small number beside a Spotlight: how much is due for review there.
  const spotsHTML = () => `<div class="spots">${[['modern', 'Modern', ['cal']], ['historical', 'Historical', ['grc', 'shift']]].map(([piece, name, ids]) =>
    `<div role="group" aria-label="Spotlights: ${name}">${pressImg(piece, '')}${ids.map(id => { const n = id === 'shift' ? Shift.due(player) : dueOn(id) + (id === 'grc' ? Persia.due(player) : 0); return `<button type="button" ${id === 'shift' ? 'data-shift' : `data-r="${id}"`} aria-label="${id === 'shift' ? 'Shifting North America' : esc(SPOTS.find(x => x.id === id).name)}${n ? `, ${n} due for review` : ''}">${n ? `<span class="due">${n}</span>` : ''}</button>`; }).join('')}</div>`).join('')}</div>`;
  // The seven main maps, one tap each, with what is due on the others.
  const regionsHTML = () => `<div class="regs" role="group" aria-label="Regions">${pressImg('regions', '')}${REGIONS.map(r => { const on = r.id === homeRegion(), n = on ? 0 : dueOn(r.id); return `<button type="button" data-r="${r.id}" aria-pressed="${on}" aria-label="${esc(r.name)}${n ? `, ${n} due for review` : ''}">${n ? `<span class="due">${n}</span>` : ''}</button>`; }).join('')}</div>`;
  function bindAreas() {
    panel.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { player.region = b.dataset.r; SRS.touch(player); renderHome(); });
    panel.querySelectorAll('[data-shift]').forEach(b => b.onclick = () => Shift.open());
  }
  // Choose a map: the continents with the days practiced on each, then the Spotlights.
  function renderAreas() {
    screen = 'areas';
    const now = Date.now(), days = r => ((player.days || {})[r] || []).length;
    const due = r => Object.entries(player.cards).filter(([k, c]) => ITEMS[k.split('|')[0]] && ITEMS[k.split('|')[0]].region === r && c.due <= now).length;
    show(`<div class="spread areas"><header class="mast"><h1><span>Man,</span> <span>Places</span></h1></header><button class="link back" id="ar-home">‹ Home</button>
      <h1 class="band">${pressImg('hchoose', 'Choose a Map')}</h1>
      <div class="places"><div class="chips">${REGIONS.map(r => { const on = r.id === homeRegion(), d = on ? 0 : due(r.id);
        return `<button class="chip${on ? ' on' : ''}" data-r="${r.id}" aria-pressed="${on}"><span>${esc(r.name)}${d ? ` <span class="badge">${d}</span>` : ''}</span><i class="lead" aria-hidden="true"></i><small>${days(r.id) ? `${days(r.id)} day${days(r.id) === 1 ? '' : 's'}` : 'new'}</small></button>`; }).join('')}</div></div>
      ${spotsHTML()}</div>`);
    pressOn();
    $('#ar-home').onclick = renderHome;
    bindAreas();
  }

  // The top of the grown-ups' home screen, set like the cover of an illustrated magazine of about 1905: rules, capitals, an engraved globe.
  // After dark the cover follows Imperial Airways' printed timetables of 1938 and 1939 (studied at timetableimages.com): two inks, a disc
  // shaded with ruled lines against a dashed sky, a fat Bodoni italic title, solid offset shadows. In place of their bird, a desk globe of the
  // time: tilted 23.5 degrees, black land, a meridian arm on a stepped foot, turned to face the chosen area. Coasts: data/land.js.
  const FACING = { na: [-95, 28], sa: [-62, -12], eu: [16, 36], af: [18, 4], as: [92, 22], oc: [146, -16], an: [0, -44], cal: [-119, 18], grc: [23, 28] }; // tipped only a little, so the poles stay near the pins
  function sunHTML() {
    const cx = 180, cy = 89, R = 74, rad = Math.PI / 180, [lon0, lat0] = FACING[homeRegion()] || [18, 8];
    const s0 = Math.sin(lat0 * rad), c0 = Math.cos(lat0 * rad), f1 = n => n.toFixed(1);
    // A place as seen on the near side; places round the back are slid out to the rim, so coasts that cross it close along the edge.
    const at = (lon, lat) => {
      const l = (lon - lon0) * rad, p = lat * rad, cp = Math.cos(p);
      let x = cp * Math.sin(l), y = c0 * Math.sin(p) - s0 * cp * Math.cos(l);
      const z = s0 * Math.sin(p) + c0 * cp * Math.cos(l);
      if (z < 0) { const d = Math.hypot(x, y) || 1; x /= d; y /= d; }
      return [cx + R * x, cy - R * y, z];
    };
    const land = (window.LAND || []).map(r => {
      let d = '', seen = false;
      for (let i = 0; i < r.length; i += 2) {
        const j = (i + 2) % r.length, n = Math.max(1, Math.ceil(Math.hypot(r[j] - r[i], r[j + 1] - r[i + 1]) / 40)); // a point at least every 4 degrees
        for (let k = 0; k < n; k++) { const q = at((r[i] + (r[j] - r[i]) * k / n) / 10, (r[i + 1] + (r[j + 1] - r[i + 1]) * k / n) / 10); if (q[2] > 0) seen = true; d += (d ? 'L' : 'M') + f1(q[0]) + ' ' + f1(q[1]); }
      }
      return seen ? d + 'z' : '';
    }).join('');
    const arc = (from, to, step, pt) => { let d = '', pen = false; for (let v = from; v <= to; v += step) { const q = at(...pt(v)); if (q[2] < 0) pen = false; else { d += (pen ? 'L' : 'M') + f1(q[0]) + ' ' + f1(q[1]); pen = true; } } return d; };
    let grid = '';
    for (let lon = -180; lon < 180; lon += 20) grid += arc(-80, 80, 4, v => [lon, v]);
    for (let lat = -80; lat <= 80; lat += 20) grid += arc(-180, 180, 4, v => [v, lat]);
    let sky = '', hatch = '';
    for (let n = 0; n < 22; n++) sky += `M${-(n * 37 % 23)} ${8 + n * 9}H360`;
    for (let y = cy - R; y <= cy + R; y += 3.6) hatch += `M170 ${f1(y)}H260`;
    const T = 23.5 * rad, r2 = R + 9, nx = cx + r2 * Math.sin(T), ny = cy - r2 * Math.cos(T), sx = 2 * cx - nx, sy = 2 * cy - ny;
    return `<svg class="sun" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
      <filter id="rough" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="1.5" xChannelSelector="R" yChannelSelector="G"/></filter>
      <clipPath id="sun-c"><path d="M${cx + 22} ${cy - R}Q${cx + 58} ${cy} ${cx + 22} ${cy + R}H${cx + R + 2}V${cy - R}z"/></clipPath><clipPath id="sun-d"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><clipPath id="sun-l"><path d="${land}"/></clipPath></defs>
      <path class="sky" d="${sky}"/><g filter="url(#rough)"><circle class="disc" cx="${cx}" cy="${cy}" r="${R}"/>
      <g clip-path="url(#sun-d)"><path class="hatch" clip-path="url(#sun-c)" d="${hatch}"/><g transform="rotate(23.5 ${cx} ${cy})"><path class="grid" d="${grid}"/><path class="land" d="${land}"/><path class="grid over" clip-path="url(#sun-l)" d="${grid}"/></g></g>
      <circle class="rim" cx="${cx}" cy="${cy}" r="${R}"/>
      <path class="arm" d="M${f1(nx)} ${f1(ny)}A${r2} ${r2} 0 0 1 ${f1(sx)} ${f1(sy)}M${f1(cx + R * Math.sin(T))} ${f1(cy - R * Math.cos(T))}L${f1(nx + 4 * Math.sin(T))} ${f1(ny - 4 * Math.cos(T))}M${f1(cx - R * Math.sin(T))} ${f1(cy + R * Math.cos(T))}L${f1(sx - 4 * Math.sin(T))} ${f1(sy + 4 * Math.cos(T))}"/>
      <path class="foot" d="M173 172h14v9h21v7h16v12h-88v-12h16v-7h21z"/></g></svg>`;
  }
  const GLOBE = `<svg class="orn" viewBox="0 0 120 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".9"><circle cx="60" cy="20" r="15"/><ellipse cx="60" cy="20" rx="6" ry="15"/><ellipse cx="60" cy="20" rx="11.5" ry="15"/><path d="M60 5v30M45 20h30M47.4 12h25.2M47.4 28h25.2"/><circle cx="60" cy="20" r="17.4" stroke-width=".6"/><path d="M4 20h33M83 20h33" /><path d="M10 17.6h24M86 17.6h24M10 22.4h24M86 22.4h24" stroke-width=".5"/></g></svg>`;
  // A framed map of the chosen area, painted from the game's own map like an engraved atlas plate: ripple lines off the coast, tinted countries.
  function plateHTML() {
    const all = REGIONS.concat(SPOTS), i = all.findIndex(r => r.id === homeRegion());
    if (i < 0) return '';
    const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][i];
    return `<button class="plate" id="go-plate" aria-label="Open the map of ${esc(all[i].name)}"><canvas></canvas><span><i>Plate ${roman}.</i> ${esc(all[i].name)}</span></button>`;
  }
  function paintPlate() {
    const cv = panel.querySelector('.plate canvas'), G = map.G;
    if (!cv || !G) return;
    const px = Math.min(3, window.devicePixelRatio || 1), W = cv.width = Math.round(cv.clientWidth * px), H = cv.height = Math.round(cv.clientHeight * px);
    if (!W) return;
    const c = cv.getContext('2d'), k = Math.min(W / G.w, H / G.h), u = px / k;  // u: one screen pixel, in map units
    if (document.documentElement.dataset.theme === 'night') return routePlate(c, G, W, H, k, u);
    const sea = '#dde3d6', rip = '#9db0ad', ink = '#5d4a36', far = '#ebe1c9', farInk = '#a99a80', riv = '#6d8ea0';
    const tints = ['#f0dfb4', '#cfd8ac', '#edc4a6', '#d9c3cb', '#ecd58d', '#bfd2c8'];
    c.fillStyle = sea; c.fillRect(0, 0, W, H);
    c.setTransform(k, 0, 0, k, (W - G.w * k) / 2, (H - G.h * k) / 2);
    c.lineJoin = c.lineCap = 'round';
    const of = kind => Object.entries(G.f).filter(([, f]) => f.k === kind && f.d).map(([id, f]) => [id, new Path2D(f.d)]);
    const line = (p, color, w) => { c.strokeStyle = color; c.lineWidth = w * u; c.stroke(p); };
    const lands = of('country'), ctx = new Path2D(G.context || ''), lakes = new Path2D(G.lakes || '');
    for (const [w, color] of [[13, rip], [12, sea], [8.4, rip], [7.2, sea], [4.4, rip], [3, sea]]) { line(ctx, color, w); lands.forEach(l => line(l[1], color, w)); }
    c.fillStyle = far; c.fill(ctx); line(ctx, farInk, .7);
    for (const [id, p] of lands) {
      const t = /\bt(\d)\b/.exec((map.nodes[id] && map.nodes[id].getAttribute('class')) || '');
      c.fillStyle = tints[t ? +t[1] : 0]; c.fill(p); line(p, ink, .7);
    }
    c.fillStyle = sea; c.fill(lakes); line(lakes, ink, .4);
    of('river').forEach(r => line(r[1], riv, .8));
  }
  // The night version, after the same timetables: flat land against a ruled sea, a solid shadow under every coast, straight black air routes.
  function routePlate(c, G, W, H, k, u) {
    const sea = '#1d3a63', dash = '#5f82b0', land = '#f0e4c6', far = '#8297ad', ink = '#0a0f1a', sun = '#e8812b';
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = sea; c.fillRect(0, 0, W, H);
    const px = u * k; c.strokeStyle = dash; c.lineWidth = px; c.setLineDash([11 * px, 5 * px]);
    for (let y = 5 * px, n = 0; y < H; y += 7 * px, n++) { c.lineDashOffset = (n * 37 % 23) * px; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.setLineDash([]);
    c.setTransform(k, 0, 0, k, (W - G.w * k) / 2, (H - G.h * k) / 2);
    c.lineJoin = c.lineCap = 'round';
    const line = (p, color, w) => { c.strokeStyle = color; c.lineWidth = w * u; c.stroke(p); };
    const ctx = new Path2D(G.context || ''), lands = Object.values(G.f).filter(f => f.k === 'country' && f.d).map(f => new Path2D(f.d));
    c.fillStyle = far; c.fill(ctx);
    c.save(); c.translate(3.5 * u, 3.5 * u); c.fillStyle = ink; lands.forEach(p => c.fill(p)); c.restore();
    lands.forEach(p => { c.fillStyle = land; c.fill(p); line(p, '#a8946c', .5); });
    c.fillStyle = sea; c.fill(new Path2D(G.lakes || ''));
    // Stops: the biggest cities that aren't crowded together; the first is the hub.
    const stops = [];
    for (const q of cityDots(40).filter(o => !o.minZ).map(o => o.pt)) { if (stops.length < 9 && stops.every(o => Math.hypot(o[0] - q[0], o[1] - q[1]) > 26 * u)) stops.push(q); }
    stops.slice(1).forEach(q => { const p = new Path2D(); p.moveTo(stops[0][0], stops[0][1]); p.lineTo(q[0], q[1]); line(p, ink, 1.3); });
    stops.forEach((q, i) => { const p = new Path2D(); p.arc(q[0], q[1], (i ? 3 : 5) * u, 0, 7); c.fillStyle = sun; c.fill(p); line(p, ink, 1.3); });
  }
  // Old ink on old paper: one tile of pale flecks and cloudy, uneven inking, made once and laid over the night cover by the styles (--grain).
  let grained = false;
  function inkGrain() {
    if (grained || document.documentElement.dataset.theme !== 'night') return;
    grained = true;
    const N = 512, cv = document.createElement('canvas'), c = cv.getContext('2d'), im = c.createImageData(N, N), d = im.data;
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;  // the same every time
    const noise = cells => { // smooth noise that joins up at the tile's edges
      const g = Float32Array.from({ length: cells * cells }, rnd), q = cells / N, e = t => t * t * (3 - 2 * t);
      return (x, y) => { const u = x * q, v = y * q, i = u | 0, j = v | 0, a = e(u - i), b = e(v - j), i2 = (i + 1) % cells, j2 = ((j + 1) % cells) * cells, j1 = j * cells;
        return (g[j1 + i] * (1 - a) + g[j1 + i2] * a) * (1 - b) + (g[j2 + i] * (1 - a) + g[j2 + i2] * a) * b; };
    };
    const cloud = noise(6), patch = noise(23), fleck = noise(300), fiber = noise(150);
    for (let y = 0, o = 0; y < N; y++) for (let x = 0; x < N; x++, o += 4) {
      const m = cloud(x, y) * .6 + patch(x, y) * .4, f = fleck(x, y) * .75 + fiber(x, y) * .25;
      const bare = Math.max(0, f - (.9 - m * .24)) * 5;           // paper showing through, thicker where the ink ran thin
      let a = Math.min(.5, bare), pale = a > 0;
      if (!pale) { const w = (m - .5) * .22 + (rnd() - .5) * .13; pale = w > 0; a = Math.abs(w); }
      d[o] = pale ? 250 : 12; d[o + 1] = pale ? 232 : 14; d[o + 2] = pale ? 196 : 24; d[o + 3] = a * 255;
    }
    cv.width = cv.height = N; c.putImageData(im, 0, 0);
    cv.toBlob(b => { if (b) document.documentElement.style.setProperty('--grain', `url(${URL.createObjectURL(b)})`); });
  }
  new MutationObserver(() => { paintPlate(); if (panel.querySelector('.mast')) { inkGrain(); pressOn(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  function mastHTML() {
    const d = longDate();
    return `<header class="mast"><div class="mast-line"><span>${esc(d)}</span><span>For ${esc(player.name)}</span></div>
      <h1><span>Man,</span> <span>Places</span></h1>${GLOBE}${sunHTML()}<p>An Illustrated Atlas</p></header>${plateHTML()}`;
  }

  const longDate = () => new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  // The home screen as printed matter: a cover and panels for every area, in inks sampled from Imperial Airways timetables of 1930-39,
  // drawn outside the game (~/Claude code/man-places-press, to_game.sh) and kept in img/press. Names and headings are in the pictures; counts, days and dates are live text on top of them.
  // The printed look goes on (class "printed") only once all of an area's pictures are here, so without them the older look shows.
  const PRESS = ['cover', 'contents', 'round', 'again', 'cold', 'roundup', 'tabmaps', 'tabhist', 'tabcoll', 'modern', 'historical', 'regions', 'htopics', 'hchoose'], pressed = {};
  const pressFile = (area, piece) => `img/press/${area}-${piece}.jpg`;
  // On a phone the cover stops just under its picture: how far down that is on each (of 735).
  const CROP = { na: 497, sa: 583, eu: 574, af: 583, as: 497, oc: 534, an: 507, cal: 574, grc: 534 };
  function pressHTML() {
    const r = REGIONS.concat(SPOTS).find(x => x.id === homeRegion());
    return r ? `<button class="pcover" id="go-cover" style="--crop:${CROP[r.id] || 497}" aria-label="Man, Places: ${esc(r.name)}. Change map"><img src="img/press/change.jpg" alt=""></button>` : '';
  }
  function pressLoad(area) {
    return pressed[area] || (pressed[area] = Promise.all(PRESS.map(n => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = pressFile(area, n); })))
      .then(all => { pressed[area].ready = all; }, () => { delete pressed[area]; throw 0; }));
  }
  let pressAgain = false;
  function pressOn(again = pressAgain) {
    pressAgain = again;
    const el = panel.querySelector('.spread:not(.start)'), area = homeRegion();
    if (!el) return;
    const on = () => {
      PRESS.forEach(n => el.style.setProperty(`--p-${n}`, `url("${new URL(pressFile(area, n), location.href)}")`));
      if (again) el.style.setProperty('--p-round', el.style.getPropertyValue('--p-again'));
      el.classList.add('printed');
    };
    if (pressed[area] && pressed[area].ready) return on();
    pressLoad(area).then(() => { if (el.isConnected) on(); REGIONS.concat(SPOTS).reduce((p, r) => p.then(() => pressLoad(r.id)), Promise.resolve()).catch(() => {}); }, () => {});
  }

  // Days practiced in each region (player.days, kept by SRS.practiced). Before 2026-12-28 they weren't counted, so earlier
  // days are gathered from what was saved: the last 400 answers, and each card's last five right days.
  function gatherDays() {
    const add = (key, days) => { const it = ITEMS[key.split('|')[0]]; if (it) days.forEach(d => SRS.practiced(player, it.region, d)); };
    for (const k in player.cards) add(k, player.cards[k].days || []);
    (player.history || []).forEach(h => add(h.id, [h.day]));
  }

  // ---------- Mapotaur ----------
  function mapotaurSays(text) {
    return `<div class="mapotaur"><div class="mt-art">${window.MAPOTAUR_SVG || ''}</div><p class="mt-say">${esc(text)}</p></div>`;
  }
  const pickLine = arr => arr[Math.floor(Math.random() * arr.length)];
  function homeLine(due, known) {
    if (!known) return 'Every map begins with one place. Let us find our first.';
    if (due > 10) return 'Some places are slipping from memory. We will call them back.';
    return pickLine(['The world is wide, and we have all the time we need.', 'A good traveler knows where the rivers run.', 'Shall we walk the map today?']);
  }
  function openLine(r) {
    const n = r.steps.filter(s => s.t === 'q').length;
    if (r.newIds.length) return pickLine([`Today you will meet ${r.newIds.length === 1 ? 'a new place' : r.newIds.length + ' new places'}, and visit old friends. ${n} questions.`, `${n} questions. Look closely, and remember what you see.`]);
    return pickLine([`${n} questions, all places you have met before. Let us see what stayed with you.`, `Old friends today. ${n} questions.`]);
  }
  function closeLine(r) {
    const pct = r.right / Math.max(1, r.right + r.wrong);
    if (pct >= 0.95) return pickLine(['Splendid. You walked the whole map without a stumble.', 'Not one wrong turn. I am impressed, and I am hard to impress.']);
    if (pct >= 0.75) return pickLine(['Well traveled. The places you missed will come back to visit soon.', 'A fine journey. A few places hid from you, but not for long.']);
    return pickLine(['A hard road today. That is how maps are learned: one wrong turn at a time.', 'The tricky ones will come back tomorrow, and you will know them better.']);
  }

  // ---------- quiz ----------
  function startRound(focus) {
    round = buildRound(focus);
    if (!round) { show(`<p>Nothing to practice here yet.</p><button class="btn" id="back">Back</button>`); $('#back').onclick = renderHome; return; }
    screen = 'quiz';
    // Fetch the pictures from space only when this round could use one.
    const areas = new Set(round.steps.filter(s => s.card && !isDrill(s.card) && wellLearned(player.cards[s.card])).map(s => ITEMS[s.card.split('|')[0]].region));
    for (const r of areas) { loadSat(r); nextOld(r); }
    if (kid()) {
      map.clearMarks(); map.setLabels([]);
      show(`${mapotaurSays(openLine(round))}<button class="btn primary big" id="begin">Begin</button>`);
      $('#begin').onclick = step;
    } else step();
  }
  // Every round shows a way out next to its progress bar; it does what tapping the title does.
  const LEAVE = '<button class="leave" data-leave type="button" aria-label="Leave this round">✕ Leave</button>';
  function progressBar() {
    const total = round.steps.length, at = round.i;
    return `<div class="qtop"><div class="progress"><div style="width:${(100 * at / total).toFixed(1)}%"></div></div>${LEAVE}</div>`;
  }
  function step() {
    if (round.i >= round.steps.length) return endRound();
    const s = round.steps[round.i];
    map.clearMarks(); map.onTrace = null; blank('');
    map.setLabels([]);
    useRegion(ITEMS[s.t === 'intro' ? s.id : s.card.split('|')[0]].region);
    { const look = skinFor(s); map.setSkin(look, look === 'oldmap' ? oldNow(ITEMS[s.card.split('|')[0]].region) : null); }
    if (s.t === 'intro') return showIntro(s.id);
    if (s.t === 'mix') return askMix(s);
    const [id, skill] = s.card.split('|');
    if (DRILLS.has(skill)) return askDrill(ITEMS[id], skill, s);
    ask(id, skill, s);
    if (s.why) $('.prompt', panel).insertAdjacentHTML('beforebegin', `<p class="eyebrow">${WHY[s.why]}</p>`);
    const skin = map.host.dataset.skin, p = $('.prompt', panel), hint = $('.hint', panel);
    if (skin && p) p.insertAdjacentHTML('afterend', `<p class="fine otherlook">${skin === 'satellite' ? 'From space: no borders, no names, no zooming. (Picture: NASA)' : skin === 'oldmap' ? oldNow(map.region).t : 'A different-looking map this time.'}</p>`);
    if (skin === 'satellite' && hint) hint.textContent = 'Tap it on the picture.';
    if (skin === 'oldmap' && hint) hint.textContent = 'Tap it on the old map.';
  }

  // ---------- other-looking maps ----------
  // So that places are learned, and not just this map, about half the questions on well-learned places come on a map
  // in another style (styles.css, "Map looks"). New and shaky places always get the usual one.
  const SKINS = ['antique', 'school', 'outline', 'blueprint'];
  let lastSkin = '';
  const wellLearned = c => !!c && (c.days || []).length >= 3 && c.s >= 10 && c.ok === c.last;
  function skinFor(s) {
    if (s.t !== 'q' || s.retry || s.why || isDrill(s.card) || !wellLearned(player.cards[s.card]) || Math.random() < 0.5) return '';
    if (oldReady(s) && Math.random() < 0.3) return (lastSkin = 'oldmap');
    if (satReady(s) && Math.random() < 0.3) return (lastSkin = 'satellite');
    return (lastSkin = shuffle(SKINS.filter(x => x !== lastSkin))[0]);
  }
  // Pictures from space can't be zoomed, so they are only for places big enough to see on the whole map,
  // and only once the picture has loaded (offline, the other looks take over).
  const SAT_KINDS = new Set(['country', 'sea', 'lake', 'river', 'range', 'desert', 'plain', 'peninsula', 'island']), sat = {};
  function satReady(s) {
    const [id, skill] = s.card.split('|'), it = ITEMS[id];
    if (!SAT_KINDS.has(it.kind) || (skill !== 'where' && skill !== 'name') || !it.geo) return false;
    const b = it.geo.b, G = GEO;
    if (Math.max(b[2] - b[0], b[3] - b[1]) < 0.06 * Math.max(G.w, G.h)) return false;
    // Scattered little islands (Seychelles, Kiribati) cover a wide area but are only specks from space.
    if (it.kind !== 'river' && it.geo.a && Math.sqrt(it.geo.a) < 0.013 * Math.max(G.w, G.h)) return false;
    return !!loadSat(it.region).ok;
  }
  // Old printed maps, for natural features only: their countries have changed since. An area with several takes turns, one map a round.
  // m: how far the picture runs past the game's own map, in map units (must match man-places-factcheck/oldmaps/tool/size.py).
  const HIGH = 'Green is low land and brown is high.', SCAN = 'Scan: <a href="https://www.davidrumsey.com/" target="_blank" rel="noopener">David Rumsey Map Collection</a>, Stanford, <a href="https://creativecommons.org/licenses/by-nc-sa/3.0/" target="_blank" rel="noopener">CC BY-NC-SA 3.0</a>, reshaped to fit';
  const oldNote = (year, high, by) => `A printed map from ${year}, with its names taken off. ${high} <span class="oldby">(${by}. ${SCAN}.)</span>`;
  const WAGNER = oldNote(1902, HIGH, 'Sydow-Wagner school atlas, Gotha'), DIERCKE = oldNote(1883, 'Gray-green is low land, cream is hills, and orange is high.', 'Diercke school atlas, Braunschweig');
  const OLD = {
    af: [{ f: 'af', m: 400, t: 'A printed map from about 1900, with its names taken off. Green, red and yellow show how high the land is. <span class="oldby">(Map: Brockhaus and Efron encyclopedia.)</span>' }, { f: 'af-2', m: 260, t: DIERCKE }],
    eu: [{ f: 'eu', m: 260, t: WAGNER }],
    as: [{ f: 'as', m: 260, t: WAGNER }, { f: 'as-2', m: 260, t: DIERCKE }],
    na: [{ f: 'na', m: 52, t: WAGNER }, { f: 'na-2', m: 52, t: DIERCKE }],
    sa: [{ f: 'sa', m: 260, t: WAGNER }],
    oc: [{ f: 'oc', m: 420, t: WAGNER }],
    an: [{ f: 'an', m: 260, t: oldNote(1904, 'Much of this coast was still unknown then, so today’s coast is drawn on it.', 'Edward Stanford, London') }],
    cal: [{ f: 'cal', m: 340, t: oldNote(1922, HIGH, 'The Times Atlas, John Bartholomew, Edinburgh') }],
    grc: [{ f: 'grc', m: 396, t: WAGNER }],
  }, old = {}, oldTurn = {};
  const oldNow = reg => OLD[reg] && OLD[reg][oldTurn[reg] || 0];
  function oldReady(s) {
    const it = ITEMS[s.card.split('|')[0]];
    return !!OLD[it.region] && it.kind !== 'country' && satReady(s) && !!loadOld(it.region).ok;
  }
  function nextOld(reg) {
    if (OLD[reg]) { oldTurn[reg] = oldTurn[reg] == null ? Math.floor(Math.random() * OLD[reg].length) : (oldTurn[reg] + 1) % OLD[reg].length; loadOld(reg); }
  }
  function loadOld(reg) {
    const f = oldNow(reg).f;
    if (!old[f]) { const im = new Image(), r = old[f] = { im }; im.onload = () => { r.ok = true; }; im.onerror = () => { delete old[f]; }; im.src = `img/old/${f}.jpg`; }
    return old[f];
  }
  function loadSat(reg) {
    if (!sat[reg]) { const im = new Image(), r = sat[reg] = { im }; im.onload = () => { r.ok = true; }; im.onerror = () => { delete sat[reg]; }; im.src = `img/sat/${reg}.jpg`; }
    return sat[reg];
  }

  // Map set-up for a question: which layers show, which cities are dots, where we look.
  function stage(it, framing) {
    const k = it.kind;
    map.setLayerMode(POLITICAL.has(k) ? 'political' : 'physical');
    map.setFocus(k);
    if (k === 'city') map.setCities(cityPeers(it).map(c => ({ id: c.id, pt: c.geo.pt, cap: c.capRank })));
    else map.setCities([]);
    // California's cities crowd together around Los Angeles and the Bay: start close enough to tell the dots apart.
    if (framing === 'scope' && k === 'city' && it.region === 'cal') {
      const d = unionBox(cityPeers(it).map(c => c.geo.b)), cx = (d[0] + d[2]) / 2, cy = (d[1] + d[3]) / 2, r = Math.max(d[2] - d[0], d[3] - d[1], cityPeers(it).length < 8 ? 60 : 200) * 0.6;
      map.fit([cx - r, cy - r, cx + r, cy + r], 30);
    } else if (framing === 'scope' && k === 'region' && it.region === 'cal' && Math.max(it.geo.b[2] - it.geo.b[0], it.geo.b[3] - it.geo.b[1]) < 90) {
      // The small regions (the South Bay, Orange County) are a speck on the whole state: start on the Bay Area or on
      // Los Angeles and San Diego, always the same two views, so the view itself never points at the answer.
      map.fit(it.geo.c[1] > 650 ? [480, 710, 800, 980] : [140, 350, 380, 590], 20);
    } else if (framing === 'scope') map.fit(scopeBox(it), 30);
    else map.fit(contextBox(it), 30);
  }
  function scopeBox(it) {
    const t = TOPIC[it.topic];
    const ids = t ? t.items : [it.id];
    return padBox(unionBox(ids.map(id => ITEMS[id].geo.b)), 0.08, 40);
  }
  function contextBox(it) {
    // Show the place with enough around it to know where we are.
    const b = it.geo.b, w = b[2] - b[0], h = b[3] - b[1];
    // Big places (Antarctica, Russia) get less room around them, so the view stays inside the map.
    const m = Math.min(Math.max(w, h) * 1.6, Math.max(map.W, map.H) * 0.35) + 30;
    const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
    // On a Spotlight map a point (Trinidad Head) still shows a good stretch of the state around it.
    let s = Math.max(Math.max(w, h) + m, inSpot() ? Math.max(map.W, map.H) * 0.3 : 0);
    // A Spotlight map has nothing drawn past its frame: long places (Interstate 5) never zoom out beyond it.
    if (inSpot() && s > Math.max(map.W, map.H)) return padBox(b, 0.06, 40);
    return [cx - s / 2, cy - s / 2, cx + s / 2, cy + s / 2];
  }
  const unionBox = bs => [Math.min(...bs.map(b => b[0])), Math.min(...bs.map(b => b[1])), Math.max(...bs.map(b => b[2])), Math.max(...bs.map(b => b[3]))];
  const padBox = (b, f, min) => {
    const w = b[2] - b[0], h = b[3] - b[1];
    const px = Math.max(w * f, (min - w) / 2, 0), py = Math.max(h * f, (min - h) / 2, 0);
    return [b[0] - px, b[1] - py, b[2] + px, b[3] + py];
  };
  function peers(it) {
    // Same kind of place: states with states, seas with seas, rivers with rivers.
    return Object.values(ITEMS).filter(o => o.kind === it.kind && o.region === it.region);
  }
  function cityPeers(it) {
    // The cities on the map during a city question: the big ones nearby plus the target.
    const all = Object.values(ITEMS).filter(o => o.kind === 'city' && o.region === it.region)
      .map(o => [o, Math.hypot(o.geo.pt[0] - it.geo.pt[0], o.geo.pt[1] - it.geo.pt[1])])
      .sort((a, b) => a[1] - b[1]);
    // Next-door towns in California (Oxnard and Port Hueneme, Grass Valley and Nevada City): fewer dots, so the map starts closer in.
    const twin = it.region === 'cal' && all[1] && all[1][1] < 5.5, near = all.slice(0, twin ? 6 : 14).map(x => x[0]);
    return near.includes(it) ? near : near.concat(it);
  }
  function distractors(it, skill, n = 3) {
    const pool = peers(it).filter(o => o.id !== it.id && (skill !== 'capital' || o.cap));
    const d = o => Math.hypot(o.geo.c[0] - it.geo.c[0], o.geo.c[1] - it.geo.c[1]);
    const near = pool.sort((a, b) => d(a) - d(b)).slice(0, 7);
    return shuffle(near).slice(0, n);
  }
  // A numbered highway goes by its nickname too ("Interstate 80, the Donner road") until it is well learned.
  const nickFor = (it, card) => it.nick && !founderLearned(card) ? it.nick : '';
  // How to say it (data/say.js): Greek names get their Greek spelling and a pronunciation, names in China a pronunciation.
  const SAYS = window.SAY || { place: {}, grc: [], cn: [] };
  const sayTag = (g, s) => ` <span class="say">${g ? `<span lang="grc">${g}</span> ` : ''}<small>(${esc(s)})</small></span>`;
  const sayRx = {};
  const sayList = region => region === 'grc' ? 'grc' : region === 'as' ? 'cn' : '';
  // Text with each known name followed by how to say it, the first time only: `used` remembers across the lines of one card.
  function sayText(text, region, used) {
    const k = sayList(region), t = esc(text);
    if (!k || !SAYS[k].length) return t;
    if (!sayRx[k]) sayRx[k] = { rx: new RegExp(`(^|[^\\p{L}])(${SAYS[k].map(w => w[0]).join('|')})(’s|’(?!\\p{L}))?(?!\\p{L})`, 'gu'), by: Object.fromEntries(SAYS[k].map(w => [w[0], w])) };
    return t.replace(sayRx[k].rx, (all, pre, name, own) => {
      const w = sayRx[k].by[name], key = w[1] || w[2];
      if (used.has(key)) return all;
      used.add(key);
      return pre + name + (own || '') + sayTag(w[1], w[2]);
    });
  }
  // The tag for a place's own name, or for its capital.
  function sayName(it, used) {
    const p = SAYS.place[it.id];
    if (p) { if (used) used.add(p[0]); return sayTag(p[0], p[1]); }
    return it.region === 'as' ? sayWord(it.name, 'as', used) : '';
  }
  function sayWord(name, region, used) {
    const m = /<span class="say">.*<\/span>/.exec(sayText(name, region, used || new Set()));
    return m ? ' ' + m[0] : '';
  }
  function questionText(it, skill, mode) {
    const what = it.kind === 'city' ? 'city' : it.qword || KIND_WORD[it.kind] || 'place';
    if (skill === 'where') { const nick = nickFor(it, player.cards[cardId(it.id, skill)]); return `Find <b>${esc(it.name)}</b>${sayName(it)}${nick ? `, ${esc(nick)}` : ''}`; }
    if (skill === 'capital') return `What is the capital of <b>${esc(it.name)}</b>${sayName(it)}?`;
    return mode === 'type' ? `Name this ${what}` : `Which ${what} is this?`;
  }
  const KIND_WORD = { country: 'place', state: 'state or province', sea: 'body of water', lake: 'lake', river: 'river', range: 'mountain range',
    desert: 'region', plain: 'region', peninsula: 'peninsula', island: 'island or island group', peak: 'mountain', city: 'city',
    spot: 'place', region: 'region', road: 'highway', battle: 'battle site', route: 'sea route' };

  function ask(id, skill, s) {
    const it = ITEMS[id];
    const card = player.cards[cardId(id, skill)];
    const mode = askMode(skill, card);
    s.mode = mode; s.t0 = Date.now();
    if (skill === 'where') {
      stage(it, 'scope');
      show(`${progressBar()}<p class="prompt">${questionText(it, skill, mode)}</p><p class="hint">${it.kind === 'city' ? 'Tap its dot on the map.' : 'Tap it on the map.'} Pinch to zoom.</p>`);
      const ids = it.kind === 'city' ? cityPeers(it).map(c => c.id) : peers(it).map(o => o.id);
      map.onTap = (mx, my) => {
        const hitId = map.hit(mx, my, ids);
        // A smaller place can sit inside the one asked for (the Libyan Desert in the Sahara): a tap inside it still counts.
        // A tap near a thin or small place counts too (the Blue Ridge inside the Appalachians): about two fingertips' margin.
        const inside = hitId !== id && it.kind !== 'city' && map.hit(mx, my, [id], it.region === 'grc' && it.kind === 'region' ? 7 : 40) === id; // Greek regions touch, so only a hair's margin
        if (!hitId && !inside) return; // tapped somewhere that isn't a candidate: ignore, no penalty
        map.onTap = null;
        answer(it, skill, hitId === id || inside, inside ? id : hitId);
      };
      return;
    }
    if (skill === 'founder') {
      // "Which city founded Massalia?": tap it among the cities that founded colonies.
      const Fs = foundersOf(it);
      stage(it, 'context');
      map.setLayerMode('political'); map.setFocus('founder');
      map.setCities([...new Set(founderIds().concat(id))].filter(x => ITEMS[x].kind === 'city').map(x => ({ id: x, pt: ITEMS[x].geo.pt })));
      map.mark(id, 'mark-dim'); map.onTap = null;
      // At first the dotted line leads to the founding city, with no name on it. Once that is well learned, the line goes away. The name is always typed.
      const lined = !founderLearned(card);
      if (lined) founderLine(it, true);
      // With the line: close enough to follow it. Without: every founding city in view.
      map.fit(lined ? padBox(unionBox([it.geo.b, ...Fs.map(f => f.geo.b)]), 0.45, 50) : padBox(unionBox(founderIds().map(x => ITEMS[x].geo.b).concat([it.geo.b])), 0.05, 40), 30);
      map.setLabels([{ x: it.geo.c[0], y: it.geo.c[1], text: it.name, size: 15, cls: 'answer city', always: true, rank: -1, dot: true }]);
      typeIt(it, skill, s, `<p class="prompt">Which city founded <b>${esc(it.name)}</b>${sayName(it)}?</p><p class="hint">${lined ? `The dotted line${Fs.length > 1 ? 's lead' : ' leads'} there. ` : ''}Type its name${Fs.length > 1 ? '; either one counts' : ''}.</p>`,
        v => Fs.map(f => matchAnswer(v, f, 'where')).find(x => x.ok) || { ok: false });
      return;
    }
    stage(it, 'context');
    map.mark(id, 'mark');
    map.onTap = null;
    const target = skill === 'capital' ? it.cap : it.name;
    if (mode === 'pick') {
      const opts = shuffle([it, ...distractors(it, skill)]).map(o => [skill === 'capital' ? o.cap : o.name, nickFor(o, card)]);
      show(`${progressBar()}<p class="prompt">${questionText(it, skill, mode)}</p>
        <div class="choices">${opts.map(([o, nick]) => `<button class="choice" data-v="${esc(o)}">${esc(o)}${nick ? `<small>${esc(nick)}</small>` : ''}</button>`).join('')}</div>`);
      panel.querySelectorAll('.choice').forEach(b => b.onclick = () => {
        panel.querySelectorAll('.choice').forEach(x => x.disabled = true);
        const ok = b.dataset.v === target;
        b.classList.add(ok ? 'ok' : 'no');
        if (!ok) panel.querySelector(`.choice[data-v="${CSS.escape(target)}"]`).classList.add('ok');
        setTimeout(() => answer(it, skill, ok, null, b.dataset.v), ok ? 350 : 900);
      });
    } else {
      typeIt(it, skill, s, `<p class="prompt">${questionText(it, skill, mode)}</p>`, v => matchAnswer(v, it, skill));
    }
  }
  // A question answered by typing a name.
  function typeIt(it, skill, s, question, check) {
    show(`${progressBar()}${question}
        <form class="typed" autocomplete="off"><input id="ans" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="Type the name">
        <button class="btn primary">Check</button></form>
        <p class="fine"><button class="link" id="idk">I don’t know</button></p>`);
    const inp = $('#ans');
    setTimeout(() => inp.focus(), 50);
    $('form.typed', panel).onsubmit = e => {
      e.preventDefault();
      const v = inp.value.trim();
      if (!v) return;
      const m = check(v);
      answer(it, skill, m.ok, null, v, m);
    };
    $('#idk').onclick = () => answer(it, skill, false, null, '');
  }

  // ---------- typed answers: forgiving about accents, case, "St." and small typos ----------
  function norm(s) {
    return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
      .replace(/&/g, ' and ').replace(/\bst\.?\s/g, 'saint ').replace(/\bmt\.?\s/g, 'mount ').replace(/\bft\.?\s/g, 'fort ')
      .replace(/^the\s+/, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  // Words a typed answer may leave off: "Mississippi" for the Mississippi River.
  const OPTIONAL = /\b(river|lake|mountains|mountain|mount|range|sea|bay|gulf of|gulf|ocean|strait of|strait|straits of|sound|desert|peninsula|island|islands|plateau|channel|passage|state|province|territory|city)\b/g;
  // A numbered highway: the number is enough ("280", "I-280", "the 280", "Highway 50"). The number itself must be right,
  // and a type that is named must be this road's: "Interstate 50" isn't U.S. Route 50, though "Highway 50" is.
  const ROAD_TYPES = { I: /^(interstate|i)$/, US: /^(us|u s|us route|u s route|us highway|u s highway|us hwy)$/, SR: /^(sr|state route|ca|california|california state route|state highway)$/ };
  const roadNumber = s => (norm(s).match(/^(.*?) ?(\d+)$/) || []).slice(1);
  function matchRoad(v, it) {
    const [, num] = roadNumber(it.name), [type, n] = roadNumber(v);
    if (n !== num) return false;
    const mine = /^Interstate/.test(it.name) ? 'I' : /^U\.?S/.test(it.name) ? 'US' : 'SR', t = type.trim();
    return /^(|highway|hwy|route|rte|rt|road|freeway|number)$/.test(t) || ROAD_TYPES[mine].test(t);
  }
  // "Nile" for the Nile River, even where the short name is also a state or city (Mississippi, Sacramento): the question
  // shows a river, so there is no doubt which is meant. Not when another river on the same map has that short name too.
  const shortRiver = s => norm(s).replace(/\briver\b/g, '').replace(/\s+/g, ' ').trim();
  const riverNames = o => [o.name, ...(o.alt || [])].map(shortRiver);
  function matchRiver(v, it) {
    const g = shortRiver(v);
    return !!g && riverNames(it).includes(g) && !peers(it).some(o => o !== it && riverNames(o).includes(g));
  }
  // A typed name against its accepted names; others are names that may not be taken for it, however close.
  function matchNames(v, answers, others) {
    const g = norm(v), bare = x => x.replace(OPTIONAL, '').replace(/\s+/g, ' ').trim(), g2 = bare(g);
    if (answers.some(a => norm(a) === g)) return { ok: true, exact: true };
    if (!g || others.some(o => norm(o) === g)) return { ok: false };
    for (const a of answers) {
      const t = norm(a), t2 = bare(t), tol = t2.length <= 4 ? 0 : t2.length <= 7 ? 1 : t2.length <= 11 ? 2 : 3;
      if (g2 && g2 === t2) return { ok: true, exact: true };
      if (lev(g2 || g, t2 || t) <= tol || lev(g, t) <= tol) return { ok: true, exact: false };
    }
    return { ok: false };
  }
  function matchAnswer(v, it, skill) {
    const answers = skill === 'capital' ? [it.cap, ...(it.capAlt || [])] : [it.name, ...(it.alt || [])];
    const g = norm(v), g2 = g.replace(OPTIONAL, '').replace(/\s+/g, ' ').trim();
    if (it.kind === 'road' && roadNumber(it.name).length && /\d/.test(v)) { const ok = matchRoad(v, it); return { ok, exact: ok }; }
    if (it.kind === 'river' && skill !== 'capital' && matchRiver(v, it)) return { ok: true, exact: true };
    const exactly = answers.some(a => norm(a) === g);
    // Naming a different real place is wrong, however close the spelling (Main → Maine is fine; Iowa ≠ Ohio).
    if (!exactly && Object.values(ITEMS).some(o => o !== it && [o.name, ...(o.alt || []), o.cap || ''].some(a => a && norm(a) === g))) return { ok: false };
    for (const a of answers) {
      const t = norm(a), t2 = t.replace(OPTIONAL, '').replace(/\s+/g, ' ').trim();
      if (g === t || (g2 && g2 === t2)) return { ok: true, exact: true };
      const tol = t2.length <= 4 ? 0 : t2.length <= 7 ? 1 : 2;
      if (lev(g2 || g, t2 || t) <= tol || lev(g, t) <= tol) return { ok: true, exact: false };
    }
    return { ok: false };
  }

  // Every answer is counted here: its card, the round's score, the day, the history.
  // grade 0: counted in the round but not on the place's own card (the side-by-side half of a mix-up is a coin toss).
  function tally(it, skill, ok, grade, s) {
    const key = cardId(it.id, skill);
    if (grade) player.cards[key] = SRS.review(player.cards[key] || {}, grade);
    round.asked++; ok ? round.right++ : round.wrong++;
    round.streak = ok ? (round.streak || 0) + 1 : 0;
    const got = ok && grade ? earnAnimal(it) : null;
    if (!ok) round.misses.push(it.id);
    SRS.practiced(player, it.region);
    if (grade) player.history = (player.history || []).concat({ day: SRS.dayKey(), id: key, ok, r: round.startedAt }).slice(-400);
    SRS.touch(player);
    return got;
  }
  // The copy line after a miss: type the right name once, or three times when it keeps slipping away.
  function copyHTML(s, name) {
    return s.idk ? `<form class="typed copy" autocomplete="off"><label for="copy">${s.idk > 1 ? `This one keeps slipping away. Type it ${s.idk} times to remember it:` : 'Type it to remember it:'}</label>
        <input id="copy" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="${esc(name)}">
        <button class="btn primary">Check</button><p class="fine copy-hint" hidden></p></form>` : '';
  }
  function answer(it, skill, ok, tappedId, given, m) {
    const s = round.steps[round.i];
    // A name that was wrong, or not known, is typed once before moving on; from the third time in a sitting, three times. Children only after "I don't know".
    if (!ok && given != null && !tappedId && (!given || !kid())) { const k = player.name + '|' + it.id; missCount[k] = (missCount[k] || 0) + 1; s.idk = missCount[k] > 2 ? 3 : 1; }
    const secs = (Date.now() - s.t0) / 1000;
    const grade = !ok ? 1 : (m && !m.exact) ? 2 : (s.mode === 'pick' || secs > 12) ? 3 : 4;
    const got = tally(it, skill, ok, s.first && grade === 4 ? 3 : grade, s);
    if (s.pair) mixAnswered(s, ok);
    // The place it was taken for: tapped, picked or typed.
    const took = !ok && skill !== 'founder' && (tappedId || (given && (peers(it).find(o => o !== it && (skill === 'capital' ? [o.cap, ...(o.capAlt || [])] : [o.name, ...(o.alt || [])]).some(a => a && norm(a) === norm(given))) || {}).id));
    if (took) noteMix(it.id, took);
    // A miss comes back once near the end of the round.
    // After a mix-up, the other place is asked right after it.
    if (!ok && !s.retry && !s.cold) {
      const other = took && player.cards[cardId(took, 'where')] ? [{ t: 'q', card: cardId(took, 'where'), why: 'pair', retry: true }] : [];
      round.steps.splice(Math.min(round.steps.length, round.i + 5), 0, { t: 'q', card: cardId(it.id, skill), retry: true }, ...other);
    }
    map.clearMarks();
    if (skill === 'founder') return answerFounder(it, ok, given, m, s);
    if (tappedId && !ok) map.mark(tappedId, 'mark-wrong');
    map.mark(it.id, ok ? 'mark-ok' : 'mark');
    const tapped = tappedId && !ok ? ITEMS[tappedId] : null;
    // A wrong tap: show both places, the one tapped in purple with its name, so the mix-up can be seen.
    if (skill === 'where' && !ok) map.fit(tapped && tapped.geo ? unionBox([contextBox(it), padBox(tapped.geo.b, 0.3, 20)]) : contextBox(it), 30);
    labelAfter(it, tapped);
    founderLine(it);
    const head = ok
      ? `<p class="verdict ok">${pickLine(kid() ? ['Yes!', 'That’s it!', 'Right!', 'Well found!'] : ['Right.', 'Correct.', 'Yes.'])}${m && !m.exact ? ` <span class="fine">(spelled ${esc(skill === 'capital' ? it.cap : it.name)})</span>` : ''}</p>`
      : `<p class="verdict no">${tapped ? `That’s ${esc(tapped.name)}. ` : given ? `Not ${esc(given)}. ` : ''}This is <b>${esc(skill === 'capital' ? it.cap : it.name)}</b>${skill === 'capital' ? `${sayWord(it.cap, it.region)}, the capital of ${esc(it.name)}` : ''}.</p>`;
    const cheer = kid() && ok && STREAK[round.streak] ? mapotaurSays(STREAK[round.streak]) : '';
    const card = got ? `<div class="newcard"><p class="eyebrow">New animal card!</p>${animalTile(got, { big: true })}</div>` : '';
    const copy = copyHTML(s, skill === 'capital' ? it.cap : it.name);
    show(`${progressBar()}${head}${cheer}${card}${copy}${factCard(it, { brief: !ok })}<button class="btn primary big" id="next"${s.idk ? ' hidden' : ''}>Next</button>`);
    if (kid() && ok) confetti();
    $('#next').onclick = () => { round.i++; step(); };
    wireCopy(s, skill === 'capital' ? [it.cap, ...(it.capAlt || [])] : [it.name, ...(it.alt || [])], skill === 'capital' ? null : it);
  }
  function wireCopy(s, want, it) {
    if (s.idk) {
      const need = s.idk; let typed = 0;
      s.idk = false;
      const inp = $('#copy'), f = $('form.copy', panel), hint = $('.copy-hint', panel);
      setTimeout(() => inp.focus(), 50);
      f.onsubmit = e => {
        e.preventDefault();
        if (!inp.value.trim()) return;
        const hit = want.find(a => norm(a) === norm(inp.value)) || (it && ['river', 'road'].includes(it.kind) && matchAnswer(inp.value, it, 'name').exact && it.name);
        if (hit && ++typed < need) {
          hint.hidden = false;
          hint.innerHTML = `${esc(hit)} ✓ ${typed} of ${need}. Again.`;
          inp.value = ''; inp.focus();
        } else if (hit) {
          f.innerHTML = `<p class="verdict ok">${esc(hit)} ✓${need > 1 ? ` ${need} of ${need}` : ''}</p>`;
          const nx = $('#next'); nx.hidden = false; nx.focus();
        } else {
          hint.hidden = false;
          hint.innerHTML = `Not quite. It’s spelled <b>${esc(want[0])}</b>.`;
          inp.select();
        }
      };
    }
  }
  // ---------- Greek colonies and their founding cities ----------
  // A colony's founding cities (two for a few, Cumae's Chalcis and Eretria): either answer counts.
  const foundersOf = it => [].concat(it.founder || []).map(f => ITEMS[f]).filter(Boolean);
  // Well learned: right on three separate days, remembered for a week or more, and not missed last time.
  const founderLearned = c => !!c && (c.days || []).length >= 3 && c.s >= 7 && c.ok === c.last;
  const founderIds = () => [...new Set(Object.values(ITEMS).flatMap(o => foundersOf(o).map(f => f.id)))];
  // A thin curved line across the sea from a colony back to the city that founded it (or, for a founding city,
  // out to all its colonies).
  // ownOnly: just this colony's line, not the lines out to colonies it founded itself (Corcyra, Sinope).
  function founderLine(it, ownOnly) {
    const pairs = [];
    for (const f of foundersOf(it)) pairs.push([it, f]);
    if (!ownOnly) for (const o of Object.values(ITEMS)) if (foundersOf(o).includes(it)) pairs.push([o, it]);
    for (const [a, b] of pairs) {
      const [x1, y1] = a.geo.c, [x2, y2] = b.geo.c, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, d = Math.hypot(x2 - x1, y2 - y1);
      const cx = mx - (y2 - y1) * 0.18, cy = my + (x2 - x1) * 0.18;
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', `M${x1},${y1}Q${cx},${cy} ${x2},${y2}`); p.setAttribute('class', 'founder-line');
      if (d > 0) map.layers.hl.appendChild(p);
    }
    return pairs.length;
  }
  function answerFounder(it, ok, given, m, s) {
    const Fs = foundersOf(it);
    // A wrong name that is a real city on this map is shown too.
    const tapped = !ok && given ? Object.values(ITEMS).find(o => o.region === it.region && o.kind === 'city' && o !== it && [o.name, ...(o.alt || [])].some(a => norm(a) === norm(given))) : null;
    const both = Fs.map(f => f.name).join(' and ');
    if (tapped) map.mark(tapped.id, 'mark-wrong');
    for (const f of Fs) map.mark(f.id, ok ? 'mark-ok' : 'mark');
    map.mark(it.id, 'mark-dim');
    map.fit(padBox(unionBox([it.geo.b, ...Fs.map(f => f.geo.b)].concat(tapped ? [tapped.geo.b] : [])), 0.2, 60), 30);
    const L = [...Fs.map(f => ({ x: f.geo.c[0], y: f.geo.c[1], text: f.name, size: 16, cls: 'answer city', always: true, rank: -1, dot: true })),
      { x: it.geo.c[0], y: it.geo.c[1], text: it.name, size: 14, cls: 'city', always: true, rank: 0, dot: true }];
    if (tapped) L.push({ x: tapped.geo.c[0], y: tapped.geo.c[1], text: tapped.name, size: 14, cls: 'tapped city', always: true, rank: -0.5, dot: true });
    map.setLabels(L);
    founderLine(it);
    const head = ok ? `<p class="verdict ok">${pickLine(['Right.', 'Correct.', 'Yes.'])} ${esc(both)} founded ${esc(it.name)}.${m && !m.exact ? ' <span class="fine">(check the spelling)</span>' : ''}</p>`
      : `<p class="verdict no">${given ? `Not ${esc(tapped ? tapped.name : given)}. ` : ''}${esc(it.name)} was founded by <b>${esc(both)}</b>.</p>`;
    show(`${progressBar()}${head}${copyHTML(s, Fs[0].name)}${factCard(it, { brief: !ok })}<button class="btn primary big" id="next"${s.idk ? ' hidden' : ''}>Next</button>`);
    $('#next').onclick = () => { round.i++; step(); };
    wireCopy(s, Fs.flatMap(f => [f.name, ...(f.alt || [])]));
  }

  // ---------- drills: blank map, neighbors, tracing, mix-ups, the cold check ----------
  // Each is kept as a card of its own ("ci-lagos|place"), scheduled by spaced repetition like the rest, but it never counts toward mastery or gold stars.
  const DRILLS = new Set(['place', 'touch', 'trace']);
  const WAYS = window.RIVER_WAYS || {}; // the famous rivers, the only ones to draw
  const isDrill = card => DRILLS.has(card.split('|')[1]);
  const NB = () => window.NEIGHBORS || { touch: {}, maybe: {}, also: {} };
  const neighborsOf = id => (NB().touch[id] || []).filter(x => ITEMS[x]);
  // A drill waits until the place itself is known: right last time, and remembered for about four days.
  const knows = id => ['where', 'name'].some(k => { const c = player.cards[cardId(id, k)]; return c && c.s >= 3.5 && c.ok && c.ok === c.last; });
  function drillsFor(id) {
    const it = ITEMS[id], b = it.geo && it.geo.b, G = GEOS[it.region], out = [];
    if (!b) return out;
    if (it.kind === 'city' && it.geo.pt && !kid() && level() !== 'easy') out.push('place');
    if (neighborsOf(id).length >= (kid() ? 1 : 2) && !(kid() && it.kind !== 'country')) out.push('touch');
    if ((WAYS[id] || ['route', 'road'].includes(it.kind)) && it.geo.d && Math.hypot(b[2] - b[0], b[3] - b[1]) > 0.06 * Math.max(G.w, G.h)) out.push('trace');
    return out;
  }
  // At most three drills a round: the ones due, then up to two new ones.
  function pickDrills(inScope, now) {
    const due = Object.entries(player.cards).filter(([k, c]) => isDrill(k) && inScope(k.split('|')[0]) && c.due <= now && drillsFor(k.split('|')[0]).includes(k.split('|')[1]))
      .sort((a, b) => a[1].due - b[1].due).slice(0, 3).map(([k]) => k);
    const pool = {};
    for (const k in player.cards) {
      const id = k.split('|')[0];
      if (isDrill(k) || !ITEMS[id] || !inScope(id) || !knows(id)) continue;
      for (const d of drillsFor(id)) if (!player.cards[cardId(id, d)]) (pool[d] = pool[d] || new Set()).add(id);
    }
    const fresh = shuffle(Object.keys(pool)).slice(0, Math.min(2, 3 - due.length)).map(d => cardId(shuffle([...pool[d]])[0], d));
    return due.concat(fresh);
  }

  // Mix-ups: which two places were taken for each other (player.mix, "a~b"). They come back side by side on later days,
  // until both are right together on two separate days.
  const mixKey = (a, b) => [a, b].sort().join('~');
  function noteMix(a, b) {
    if (!a || !b || a === b || !ITEMS[a] || !ITEMS[b] || ITEMS[a].region !== ITEMS[b].region) return;
    const m = (player.mix = player.mix || {}), k = mixKey(a, b), old = m[k] || {};
    m[k] = { n: (old.n || 0) + 1, day: SRS.dayKey(), ok: [], at: Date.now() };
    SRS.touch(player);
  }
  function mixesFor(inScope) {
    const today = SRS.dayKey();
    return Object.entries(player.mix || {}).filter(([k, m]) => m.ok.length < 2 && m.day !== today && k.split('~').every(id => ITEMS[id] && inScope(id)))
      .sort((a, b) => b[1].n - a[1].n || a[1].at - b[1].at).slice(0, 2).map(([k]) => k);
  }
  const mixSteps = (k, retry) => { const [a, b] = shuffle(k.split('~')); return [{ t: 'mix', card: cardId(a, 'where'), other: b, pair: k, retry }, { t: 'q', card: cardId(b, 'where'), pair: k, why: 'pair', retry }]; };
  function askMix(s) {
    const a = ITEMS[s.card.split('|')[0]], b = ITEMS[s.other], [x, y] = [a, b].sort((p, q) => p.name < q.name ? -1 : 1);
    s.t0 = Date.now();
    stage(a, 'context');
    if (a.kind === 'city') map.setCities([a, b].map(c => ({ id: c.id, pt: c.geo.pt })));
    map.fit(padBox(unionBox([a.geo.b, b.geo.b]), 0.35, 40), 30);
    map.mark(a.id, 'mark'); map.mark(b.id, 'mark');
    show(`${progressBar()}<p class="eyebrow">A mix-up</p><p class="prompt">${esc(x.name)} or ${esc(y.name)}: which one is <b>${esc(a.name)}</b>?</p><p class="hint">You took one for the other before. Tap the right one.</p>`);
    map.onTap = (mx, my) => {
      const h = map.hit(mx, my, [a.id, b.id]);
      if (!h) return;
      map.onTap = null;
      const ok = h === a.id;
      tally(a, 'where', ok, 0, s);
      if (!ok) noteMix(a.id, b.id); else round.mixOk = s.pair;
      if (!ok && !s.retry) round.steps.splice(Math.min(round.steps.length, round.i + 6), 0, ...mixSteps(s.pair, true));
      map.clearMarks(); map.mark(a.id, ok ? 'mark-ok' : 'mark'); map.mark(b.id, ok ? 'mark-dim' : 'mark-wrong');
      map.setLabels([a, b].map((o, i) => ({ x: o.geo.c[0], y: o.geo.c[1], text: o.name, size: i ? 15 : 17, cls: (i ? 'tapped ' : 'answer ') + o.kind, always: true, rank: -1, dot: !!o.geo.pt })));
      const hint = o => { const w = (o.facts || []).find(f => f[0] === 'where'); return `<p><b>${esc(o.name)}</b>${w ? `: ${esc(w[1])}` : ''}</p>`; };
      show(`${progressBar()}<p class="verdict ${ok ? 'ok' : 'no'}">${ok ? 'Right.' : 'The other one.'} Side by side:</p><div class="pairs">${hint(a)}${hint(b)}</div><button class="btn primary big" id="next">Next</button>`);
      $('#next').onclick = () => { round.i++; step(); };
    };
  }
  // Both halves right in one go counts as one good day for the pair.
  function mixAnswered(s, ok) {
    const m = (player.mix || {})[s.pair];
    if (!m || s.retry) return;
    m.day = SRS.dayKey(); m.at = Date.now();
    if (ok && round.mixOk === s.pair) m.ok = [...new Set(m.ok.concat(m.day))]; else if (!ok) m.ok = [];
    SRS.touch(player);
  }

  // What was missed in the last round opens the next one.
  function lastMisses(inScope) {
    const h = (player.history || []).filter(x => ITEMS[x.id.split('|')[0]] && inScope(x.id.split('|')[0])), last = h[h.length - 1];
    if (!last) return [];
    const same = x => last.r ? x.r === last.r : !x.r && x.day === last.day;
    return [...new Set(h.filter(x => same(x) && !x.ok && player.cards[x.id] && !isDrill(x.id)).map(x => x.id))].slice(-3);
  }

  // The cold check: once a month, up to 20 places nobody has asked about for three weeks, from every area. No hints, no second tries.
  const COLD = 21 * 86400000, COLD_EVERY = 30 * 86400000;
  function coldPool(now = Date.now()) {
    const last = {}, by = {};
    for (const k in player.cards) {
      const [id, sk] = k.split('|'), c = player.cards[k];
      if (!ITEMS[id] || itemOff(id)) continue;
      last[id] = Math.max(last[id] || 0, c.last || 0);
      if ((sk === 'where' || sk === 'name') && c.ok) (by[id] = by[id] || []).push(k);
    }
    return Object.keys(by).filter(id => now - last[id] >= COLD).map(id => shuffle(by[id])[0]);
  }
  function coldReady() {
    const past = (player.cold || []).slice(-1)[0], now = Date.now();
    if (past && now - past.at < COLD_EVERY) return 0;
    const n = Math.min(20, coldPool(now).length);
    return n >= 10 ? n : 0;
  }
  function startCold() {
    const cards = shuffle(coldPool()).slice(0, 20), reg = k => ITEMS[k.split('|')[0]].region;
    const order = shuffle([...new Set(cards.map(reg))]);  // one area at a time, so the map isn't always jumping
    cards.sort((a, b) => order.indexOf(reg(a)) - order.indexOf(reg(b)));
    round = { steps: cards.map(card => ({ t: 'q', card, cold: true, why: 'cold' })), i: 0, right: 0, wrong: 0, asked: 0, focus: null, cold: true, misses: [], newIds: [], startedAt: Date.now() };
    screen = 'quiz'; step();
  }
  function coldLine(r) {
    const past = (player.cold || []).slice(-1)[0], of = r.right + r.wrong;
    player.cold = (player.cold || []).concat({ at: Date.now(), day: SRS.dayKey(), right: r.right, of }).slice(-24);
    return `<p>After three weeks or more, <b>${r.right} of ${of}</b> had stayed with you.${past ? ` Last time it was ${past.right} of ${past.of}.` : ''} The next cold check is in a month.</p>`;
  }
  // The daily roundup: once a day, places that were missed or are due for review, mixed together from every modern map.
  // Ancient Greece is left out: history is kept apart from the modern maps (Katie, 2027-01-01).
  const ROUNDUP_SKIP = new Set(['grc']), ROUNDUP_MIN = 5;
  function roundupPool(now = Date.now()) {
    const today = SRS.dayKey(now), best = {};
    for (const k in player.cards) {
      const [id, sk] = k.split('|'), c = player.cards[k];
      if (!ITEMS[id] || (sk !== 'where' && sk !== 'name') || itemOff(id) || ROUNDUP_SKIP.has(ITEMS[id].region)) continue;
      if (!c.last || SRS.dayKey(c.last) === today) continue;
      const miss = c.ok !== c.last;
      if (!miss && c.due > now) continue;
      const q = { card: k, miss, r: SRS.R(c, now) }, old = best[id];
      if (!old || q.miss - old.miss > 0 || (q.miss === old.miss && q.r < old.r)) best[id] = q;  // one question per place
    }
    return Object.values(best).sort((a, b) => b.miss - a.miss || a.r - b.r).slice(0, Math.min(12, roundSize()));
  }
  function roundupReady() {
    if (player.roundup === SRS.dayKey()) return 0;
    const n = roundupPool().length;
    return n >= ROUNDUP_MIN ? n : 0;
  }
  function startRoundup() {
    const left = shuffle(roundupPool()), reg = q => ITEMS[q.card.split('|')[0]].region, out = [];
    // Mixed on purpose: a different map each time where that's possible.
    while (left.length) {
      const last = out.length ? reg(out[out.length - 1]) : '', n = {};
      left.forEach(q => { n[reg(q)] = (n[reg(q)] || 0) + 1; });
      const pick = left.filter(q => reg(q) !== last).sort((a, b) => n[reg(b)] - n[reg(a)])[0] || left[0];
      out.push(left.splice(left.indexOf(pick), 1)[0]);
    }
    if (!out.length) return renderHome();
    round = { steps: out.map(q => ({ t: 'q', card: q.card, why: q.miss ? 'warm' : 'due' })), i: 0, right: 0, wrong: 0, asked: 0, focus: null, roundup: true, misses: [], newIds: [], startedAt: Date.now() };
    screen = 'quiz'; step();
  }
  const WHY = { warm: 'One that got away', due: 'Still remember this one?', pair: 'Now the other one', cold: 'Cold check' };

  // ----- where on Earth a spot on the map is -----
  // Each map's projection, as tools/build_geo.py, build_spot.py and build_spot_grc.py drew it: center, scale, corner. Oceania is a flat grid; the rest are equal-area.
  const PROJ = { na: [-100, 46, 500, -490.307, -388.816], sa: [-60, -22, 500, -304.52, -321.542], eu: [15, 53, 500, -316.691, -202.728], af: [18, 1, 500, -381.362, -338.077],
    as: [88, 27, 500, -421.114, -280.255], an: [0, -90, 500, -303.81, -283.819], oc: [-178, -14, 500, -590.825, -218.732], cal: [-119.4, 37.3, 5500, -472.267, -521.547], grc: [20, 38.5, 2000, -724.81, -394.558] };
  function lonLat(mx, my, reg = map.region) {
    const [lon0, lat0, R, X0, Y0] = PROJ[reg], rad = Math.PI / 180, x = (mx + X0) / R, y = -(my + Y0) / R;
    if (reg === 'oc') return [lon0 + x / Math.cos(20 * rad) / rad, y / rad];
    const p = Math.hypot(x, y); if (p < 1e-9) return [lon0, lat0];
    const c = 2 * Math.asin(Math.min(1, p / 2)), s0 = Math.sin(lat0 * rad), c0 = Math.cos(lat0 * rad);
    return [lon0 + Math.atan2(x * Math.sin(c), p * c0 * Math.cos(c) - y * s0 * Math.sin(c)) / rad, Math.asin(Math.max(-1, Math.min(1, Math.cos(c) * s0 + y * Math.sin(c) * c0 / p))) / rad];
  }
  function milesApart(a, b) {
    const [o1, l1] = lonLat(...a), [o2, l2] = lonLat(...b), r = Math.PI / 180;
    const h = Math.sin((l2 - l1) * r / 2) ** 2 + Math.cos(l1 * r) * Math.cos(l2 * r) * Math.sin((o2 - o1) * r / 2) ** 2;
    return 2 * 3958.8 * Math.asin(Math.sqrt(h));
  }
  const miles = m => { const f = n => (n >= 100 ? Math.round(n / 10) * 10 : n >= 10 ? Math.round(n) : Math.max(1, Math.round(n))).toLocaleString('en-US'); return `${f(m)} mile${f(m) === '1' ? '' : 's'} (${f(m * 1.609)} km)`; };
  const drawHL = (tag, attrs) => { const n = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in attrs) n.setAttribute(k, attrs[k]); map.layers.hl.appendChild(n); return n; };
  const blank = v => { if (v) map.svg.dataset.blank = v; else delete map.svg.dataset.blank; };

  function askDrill(it, skill, s) {
    s.t0 = Date.now();
    if (skill === 'place') askPlace(it, s); else if (skill === 'touch') askTouch(it, s); else if (WAYS[it.id]) askRiver(it, s); else askTrace(it, s);
  }
  function drillDone(it, skill, grade, head, s) {
    tally(it, skill, grade > 1, grade, s);
    if (grade < 2 && !s.retry) round.steps.splice(Math.min(round.steps.length, round.i + 6), 0, { t: 'q', card: s.card, retry: true });
    show(`${progressBar()}${head}${factCard(it, { brief: true })}<button class="btn primary big" id="next">Next</button>`);
    if (kid() && grade > 1) confetti();
    $('#next').onclick = () => { round.i++; step(); };
  }

  // Blank map: put a city where it belongs, and see how far off it was.
  function askPlace(it, s) {
    stage(it, 'context'); map.setCities([]); blank('all'); map.fitAll(true);
    const G = GEOS[it.region], best = (player.cards[s.card] || {}).off;
    let at = null;
    show(`${progressBar()}<p class="eyebrow">Blank map</p><p class="prompt">Where is <b>${esc(it.name)}</b>${sayName(it)}?</p><p class="hint">No dots, no borders. Tap the spot; tap again to move it. Pinch to zoom.${best ? ` Your best so far: ${miles(best)} off.` : ''}</p><button class="btn primary big" id="there" disabled>That’s the spot</button>`);
    map.onTap = (mx, my) => { at = [mx, my]; map.layers.hl.innerHTML = ''; drawHL('circle', { cx: mx, cy: my, r: 1, class: 'pin' }); $('#there').disabled = false; };
    $('#there').onclick = () => {
      if (!at) return;
      map.onTap = null; blank('');
      const pt = it.geo.pt, share = Math.hypot(at[0] - pt[0], at[1] - pt[1]) / Math.max(G.w, G.h), off = milesApart(at, pt);
      const grade = share <= 0.012 ? 4 : share <= 0.03 ? 3 : share <= 0.055 ? 2 : 1;
      map.clearMarks(); map.setCities([{ id: it.id, pt, cap: it.capRank }]); map.mark(it.id, grade > 1 ? 'mark-ok' : 'mark');
      drawHL('path', { d: `M${at}L${pt}`, class: 'miss-line' }); drawHL('circle', { cx: at[0], cy: at[1], r: 1, class: 'pin' });
      map.setLabels([{ x: pt[0], y: pt[1], text: it.name, size: 17, cls: 'answer city', always: true, rank: -1, dot: true }]);
      map.fit(padBox(unionBox([contextBox(it), [at[0], at[1], at[0], at[1]]]), 0.05, 10), 30);
      const beat = best && off < best;
      drillDone(it, 'place', grade, `<p class="verdict ${grade > 1 ? 'ok' : 'no'}">${grade === 4 ? 'Right on it.' : grade === 3 ? 'Very close.' : grade === 2 ? 'Close.' : 'Not there.'} You were ${miles(off)} off.${beat ? ' Your best yet.' : ''}</p>`, s);
      const c = player.cards[s.card]; c.off = Math.max(1, Math.round(Math.min(off, best || Infinity))); SRS.touch(player);
    };
  }

  // Neighbors: name every place that touches this one, or every country a river runs through. Kids pick one from four.
  function askTouch(it, s) {
    const river = it.kind === 'river', want = neighborsOf(it.id), all = want.length, state = it.kind === 'state';
    stage(it, 'context'); map.setCities([]); map.setLayerMode('political'); map.setFocus(state ? 'state' : 'country'); map.mark(it.id, 'mark');
    const kindWord = state ? 'states and provinces' : 'countries';
    const q = river ? `Which countries does the <b>${esc(it.name)}</b> run through, or along?` : `Which ${kindWord} touch <b>${esc(it.name)}</b>?`;
    const also = NB().also[it.id] ? `<p class="fine">${river ? 'It also runs through' : 'It also touches'} ${esc(NB().also[it.id])}, on another map.</p>` : '';
    const label = (o, cls) => ({ x: o.geo.c[0], y: o.geo.c[1], text: o.name, size: 15, cls: cls + ' ' + o.kind, always: true, rank: -0.5 });
    const self = river ? [] : [{ x: it.geo.c[0], y: it.geo.c[1], text: it.name, size: 16, cls: 'answer ' + it.kind, always: true, rank: -1 }];
    map.setLabels(self);
    if (kid()) {
      const no = new Set([it.id, ...want, ...(NB().maybe[it.id] || [])]), d = o => Math.hypot(o.geo.c[0] - it.geo.c[0], o.geo.c[1] - it.geo.c[1]);
      const right = ITEMS[shuffle(want)[0]];
      const wrong = shuffle(Object.values(ITEMS).filter(o => o.kind === right.kind && o.region === it.region && o.geo && !no.has(o.id)).sort((a, b) => d(a) - d(b)).slice(0, 8)).slice(0, 3);
      show(`${progressBar()}<p class="prompt">Which one touches <b>${esc(it.name)}</b>?</p><div class="choices">${shuffle([right, ...wrong]).map(o => `<button class="choice" data-v="${o.id}">${esc(o.name)}</button>`).join('')}</div>`);
      panel.querySelectorAll('.choice').forEach(b => b.onclick = () => {
        const ok = b.dataset.v === right.id;
        if (!ok) map.mark(b.dataset.v, 'mark-wrong');
        map.mark(right.id, 'mark-ok');
        map.setLabels(self.concat(label(right, 'answer'), ok ? [] : label(ITEMS[b.dataset.v], 'tapped')));
        drillDone(it, 'touch', ok ? 3 : 1, `<p class="verdict ${ok ? 'ok' : 'no'}">${ok ? 'Yes!' : ''} ${esc(right.name)} touches ${esc(it.name)}.</p>`, s);
      });
      return;
    }
    const found = [], wrong = new Set();
    show(`${progressBar()}<p class="eyebrow">${river ? 'Along the river' : 'Neighbors'}</p><p class="prompt">${q}</p><p class="hint">Type them one at a time. There ${all === 1 ? 'is 1' : `are ${all}`}${NB().also[it.id] ? ' on this map' : ''}.</p>
      <p class="found" hidden></p><form class="typed" autocomplete="off"><input id="ans" autocomplete="off" autocorrect="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="Type a name"><button class="btn primary">Add</button></form>
      <p class="fine said" aria-live="polite"></p><p class="fine"><button class="link" id="idk">That’s all I know</button></p>`);
    const inp = $('#ans'), said = $('.said', panel), box = $('.found', panel);
    setTimeout(() => inp.focus(), 50);
    const finish = () => {
      const missed = want.filter(x => !found.includes(x)).map(x => ITEMS[x]);
      missed.forEach(o => map.mark(o.id, 'mark-wrong'));
      map.setLabels(self.concat(found.map(x => label(ITEMS[x], 'answer')), missed.map(o => label(o, 'tapped'))));
      const n = found.length, ok = n === all || (all >= 4 && n === all - 1), names = missed.map(o => `<b>${esc(o.name)}</b>`);
      const list = names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : names[0];
      drillDone(it, 'touch', n === all ? (wrong.size ? 3 : 4) : ok ? 2 : 1, `<p class="verdict ${ok ? 'ok' : 'no'}">${n === all ? `All ${all}.` : `${n} of ${all}. You left out ${list}.`}</p>${also}`, s);
    };
    $('form.typed', panel).onsubmit = e => {
      e.preventDefault();
      const v = inp.value.trim(); if (!v) return;
      const hit = want.find(x => matchAnswer(v, ITEMS[x], 'where').ok);
      if (hit && !found.includes(hit)) {
        found.push(hit); map.mark(hit, 'mark-ok'); map.setLabels(self.concat(found.map(x => label(ITEMS[x], 'answer'))));
        box.hidden = false; box.innerHTML = found.map(x => `<span>${esc(ITEMS[x].name)}</span>`).join(''); said.textContent = `${found.length} of ${all}`;
        if (found.length === all) return finish();
      } else if (hit) said.textContent = `You already have ${ITEMS[hit].name}.`;
      else {
        const near = (NB().maybe[it.id] || []).filter(x => ITEMS[x]).find(x => matchAnswer(v, ITEMS[x], 'where').ok);
        const kindOf = river ? 'country' : it.kind, other = Object.values(ITEMS).find(o => o.kind === kindOf && [o.name, ...(o.alt || [])].some(a => norm(a) === norm(v)));
        if (near) said.textContent = river ? `${ITEMS[near].name} has headwaters or feeders of it, but the main river isn’t counted there.` : `${ITEMS[near].name} meets it only at a corner or across water, so it isn’t counted.`;
        else if (other) { wrong.add(other.id); said.textContent = NB().also[it.id] && NB().also[it.id].includes(other.name) ? `True! But ${other.name} is on another map.` : river ? `Not ${other.name}.` : `${other.name} doesn’t touch it.`; }
        else said.textContent = 'I don’t know that name. Check the spelling.';
      }
      inp.value = ''; inp.focus();
    };
    $('#idk').onclick = finish;
  }

  // Tracing: draw a sea route or highway from memory, then see the real one on top. (Rivers: askRiver.)
  function askTrace(it, s) {
    stage(it, 'context'); map.setLayerMode('political'); map.setFocus('');
    map.setCities(it.kind === 'river' ? [] : cityDots(25)); blank('lines');
    map.fit(padBox(it.geo.b, 0.3, 30), 30);
    let strokes = [], cur = null, line = null;
    show(`${progressBar()}<p class="eyebrow">From memory</p><p class="prompt">Draw the <b>${esc(it.name.replace(/^The /, ''))}</b> with your finger.</p><p class="hint">Trace the whole course, either way. Two fingers move the map.</p><div class="grid2"><button class="btn" id="again" disabled>Start over</button><button class="btn primary" id="there" disabled>Compare</button></div>`);
    const d = p => 'M' + p.map(q => q.map(n => n.toFixed(1)).join(',')).join('L');
    map.onTrace = (what, mx, my) => {
      if (what === 'start') { cur = [[mx, my]]; line = drawHL('path', { class: 'traced', d: d(cur) }); }
      else if (what === 'drop') { if (line) line.remove(); cur = line = null; }
      else if (cur && what === 'move') { cur.push([mx, my]); line.setAttribute('d', d(cur)); }
      else if (cur && what === 'end') { if (cur.length > 2) strokes.push(cur); else line.remove(); cur = line = null; $('#there').disabled = $('#again').disabled = !strokes.length; }
    };
    $('#again').onclick = () => { strokes = []; map.layers.hl.innerHTML = ''; $('#there').disabled = $('#again').disabled = true; };
    $('#there').onclick = () => {
      map.onTrace = null; blank('');
      const n = map.nodes[it.id], len = n.getTotalLength(), real = [], drawn = [], b = it.geo.b, size = Math.hypot(b[2] - b[0], b[3] - b[1]);
      for (let i = 0; i <= 160; i++) { const p = n.getPointAtLength(len * i / 160); real.push([p.x, p.y]); }
      for (const q of strokes) for (let i = 1; i < q.length; i++) { const k = Math.max(1, Math.ceil(Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]) / (size / 80))); for (let j = 0; j < k; j++) drawn.push([q[i - 1][0] + (q[i][0] - q[i - 1][0]) * j / k, q[i - 1][1] + (q[i][1] - q[i - 1][1]) * j / k]); }
      const close = (p, L) => L.reduce((m, q) => { const e = Math.hypot(p[0] - q[0], p[1] - q[1]); return e < m[0] ? [e, q] : m; }, [Infinity, null]);
      const tol = Math.max(size * (kid() ? 0.13 : 0.075), 9 / map.k), near = real.map(p => close(p, drawn));
      const far = drawn.map(p => close(p, real)[0]), within = t => Math.min(near.filter(m => m[0] <= t).length / real.length, far.filter(e => e <= t).length / far.length), score = within(tol);
      const off = real.reduce((t, p, i) => t + milesApart(p, near[i][1]), 0) / real.length;
      const grade = within(tol * 0.45) >= 0.85 ? 4 : score >= 0.8 ? 3 : score >= 0.55 ? 2 : 1;
      map.clearMarks(); map.setFocus(it.kind); map.mark(it.id, 'mark');
      strokes.forEach(q => drawHL('path', { class: 'traced', d: d(q) }));
      labelAfter(it);
      map.fit(padBox(unionBox([b, ...strokes.map(q => [Math.min(...q.map(p => p[0])), Math.min(...q.map(p => p[1])), Math.max(...q.map(p => p[0])), Math.max(...q.map(p => p[1]))])]), 0.15, 20), 30);
      drillDone(it, 'trace', grade, `<p class="verdict ${grade > 1 ? 'ok' : 'no'}">${grade === 4 ? 'You know it by heart.' : grade === 3 ? 'Very close.' : grade === 2 ? 'You have the idea of it.' : 'It runs another way.'} On average your line was ${miles(off)} from the real one.</p>`, s);
    };
  }

  // Drawing a famous river, in four steps kept on its card (c.lv). A step up after a good drawing, a step back after a miss.
  // 1 the rough idea: named cities, a wide view, and the right part of the map is enough. 2 the route: named cities and rings at both ends; go past the right cities.
  // 3 the cities are only dots. 4 no cities, rings or state lines. Kids stay on the first two.
  const RIVER_STEPS = ['', 'The rough idea', 'City to city', 'Dots only', 'Blank map'];
  // Up to six cities that are clearly not on the river, the biggest first, spread out over the view.
  function wrongTurns(it, view, size) {
    const w = WAYS[it.id], line = riverPoints(it), skip = new Set([...w.not, ...w.on.map(o => o[0])]), far = it.region === 'cal' ? 25 : 60, out = [];
    { const s = Math.max(view[2] - view[0], view[3] - view[1]) / 2, x = (view[0] + view[2]) / 2, y = (view[1] + view[3]) / 2; view = [x - s, y - s, x + s, y + s]; } // the screen shows more than a tall, thin box
    const pool = Object.values(ITEMS).filter(o => o.kind === 'city' && o.region === it.region && o.geo && o.geo.pt && !skip.has(o.name))
      .filter(o => { const [x, y] = o.geo.pt; return x > view[0] && x < view[2] && y > view[1] && y < view[3]; }).sort((a, b) => (b.pop || 0) - (a.pop || 0));
    for (const o of pool) {
      const pt = o.geo.pt, [e, q] = nearestTo(pt, line);
      if (e < size * 0.13 || milesApart(pt, q) < far) continue;
      if ([...w.on.map(c => [c[1], c[2]]), ...out.map(c => c.pt)].some(c => Math.hypot(c[0] - pt[0], c[1] - pt[1]) < size * 0.13)) continue;
      out.push({ id: 'wt-' + o.id, name: o.name, pt });
      if (out.length === 6) break;
    }
    return out;
  }
  const nearestTo = (p, L) => L.reduce((m, q) => { const e = Math.hypot(p[0] - q[0], p[1] - q[1]); return e < m[0] ? [e, q] : m; }, [Infinity, null]);
  function riverPoints(it) {
    const n = map.nodes[it.id], len = n.getTotalLength(), out = [];
    for (let i = 0; i <= 200; i++) { const p = n.getPointAtLength(len * i / 200); out.push([p.x, p.y]); }
    return out;
  }
  // Which way b lies from a, in plain words.
  function wayTo(a, b) {
    const [o1, l1] = lonLat(...a), [o2, l2] = lonLat(...b), dy = l2 - l1, dx = (((o2 - o1 + 540) % 360) - 180) * Math.cos(l1 * Math.PI / 180);
    const ns = dy > 0 ? 'north' : 'south', ew = dx > 0 ? 'east' : 'west', ax = Math.abs(dx), ay = Math.abs(dy);
    return ay > 2.4 * ax ? ns : ax > 2.4 * ay ? ew : ns + ew;
  }
  // How a drawing compares with the river. strokes: lists of map points. step: 1 to 4.
  function gradeRiver(it, strokes, step, wrong) {
    const w = WAYS[it.id], b = it.geo.b, size = Math.hypot(b[2] - b[0], b[3] - b[1]), real = riverPoints(it), drawn = [], easy = kid() ? 1.4 : 1;
    for (const q of strokes) for (let i = 1; i < q.length; i++) {
      const [a, c] = [q[i - 1], q[i]], k = Math.max(1, Math.ceil(Math.hypot(c[0] - a[0], c[1] - a[1]) / (size / 80)));
      for (let j = 0; j < k; j++) drawn.push([a[0] + (c[0] - a[0]) * j / k, a[1] + (c[1] - a[1]) * j / k]);
    }
    const dr = real.map(p => nearestTo(p, drawn)[0]), dd = drawn.map(p => nearestTo(p, real)[0]), share = (L, t) => L.filter(e => e <= t).length / L.length;
    const band = t => Math.min(share(dr, t * size * easy), share(dd, t * size * easy));
    if (step === 1) { // the right part of the map, even with a short or crooked line
      const t = 0.22 * size * easy, on = share(dd, t), along = share(dr, t);
      return { grade: on >= 0.9 && along >= 0.85 ? 4 : on >= 0.75 && along >= 0.6 ? 3 : on >= 0.55 && along >= 0.35 ? 2 : 1, hit: [], miss: [], astray: [] };
    }
    const reach = Math.max(size * (step === 4 ? 0.085 : 0.06) * easy, 12 / map.k);
    const at = w.on.map(([name, x, y]) => ({ name, pt: [x, y], near: nearestTo([x, y], drawn) }));
    const hit = at.filter(c => c.near[0] <= reach), miss = at.filter(c => c.near[0] > reach);
    const astray = step === 4 ? [] : wrong.filter(c => nearestTo(c.pt, drawn)[0] <= Math.max(size * 0.035, 8 / map.k));
    const order = strokes.length > 1 ? [] : hit.map(c => drawn.indexOf(c.near[1])), inOrder = order.every((v, i) => !i || v >= order[i - 1]) || order.every((v, i) => !i || v <= order[i - 1]);
    const grade = !miss.length && !astray.length && inOrder && band(0.1) >= 0.8 ? 4 : miss.length <= (at.length > 2 ? 1 : 0) && !astray.length && inOrder && band(0.16) >= 0.7 ? 3
      : hit.length >= at.length / 2 && band(0.2) >= 0.6 ? 2 : 1;
    return { grade, hit, miss, astray, inOrder };
  }
  function askRiver(it, s) {
    const w = WAYS[it.id], card = player.cards[s.card] || {}, step = Math.min(kid() ? 2 : 4, Math.max(1, card.lv || 1)), b = it.geo.b, size = Math.hypot(b[2] - b[0], b[3] - b[1]);
    const name = esc(it.name.replace(/^The /, ''));
    stage(it, 'context'); map.setLayerMode('political'); map.setFocus('state'); blank(step === 4 ? 'lines' : 'rivers');
    // The first step looks wider and off to one side, so the view itself doesn't say where the river is. A Spotlight shows its whole map.
    let view = padBox(b, 0.3, 30);
    if (step === 1 && it.region === 'cal') view = [0, 0, map.W, map.H];
    else if (step === 1) { const c = contextBox(it), d = (c[2] - c[0]) * 0.16, x = (Math.random() * 2 - 1) * d, y = (Math.random() * 2 - 1) * d; view = [c[0] + x, c[1] + y, c[2] + x, c[3] + y]; }
    const on = w.on.map(([n, x, y], i) => ({ id: 'wy-' + i, name: n, pt: [x, y] })), wrong = wrongTurns(it, view, size), dots = on.concat(wrong);
    const label = (c, cls = 'city') => ({ x: c.pt[0], y: c.pt[1], text: c.name, size: 14, cls, always: true, rank: -0.5, dot: true });
    const showCities = names => { map.setCities(dots.map(c => ({ id: c.id, pt: c.pt }))); map.setLabels(names ? dots.map(c => label(c)) : []); };
    const rings = () => w.ends.forEach(([cx, cy]) => drawHL('circle', { cx, cy, r: 1, class: 'river-end' }));
    let hinted = !!s.retry, strokes = [], cur = null, line = null;
    const ringsOn = () => step === 2 || step === 3 || hinted;
    if (step < 4) showCities(step < 3 || hinted); else if (hinted) showCities(false);
    if (ringsOn()) rings();
    map.fit(view, 30);
    const tell = () => step === 1 ? (hinted ? 'It runs between the two rings. A rough line is fine.' : 'A rough line is fine. Getting the right part of the map is enough.')
      : step === 2 ? `Go from ring to ring, past the cities on the river.${wrong.length ? ' Some of these aren’t on it.' : ''}` : step === 3 ? 'Go from ring to ring, past the right dots.' : hinted ? `Go from ring to ring.${wrong.length ? ' Only some of the dots are on it.' : ''}` : 'Draw the whole course. The cities come back when you compare.';
    const hintName = step === 1 ? 'Show me where it starts and ends' : step === 3 ? 'Show the city names' : step === 4 ? 'Show the ends and the cities' : '';
    show(`${progressBar()}<p class="eyebrow">${kid() ? 'Draw a river' : `Step ${step} of 4: ${RIVER_STEPS[step]}`}</p><p class="prompt">${step === 1 ? `About where does the <b>${name}</b> run? Draw it with your finger.` : `Draw the <b>${name}</b> with your finger.`}</p>
      <p class="hint">${tell()} Two fingers move the map.</p><div class="grid2"><button class="btn" id="again" disabled>Start over</button><button class="btn primary" id="there" disabled>Compare</button></div>
      ${hintName && !hinted ? `<p class="fine"><button class="link" id="ends">${hintName}</button></p>` : ''}`);
    const d = p => 'M' + p.map(q => q.map(n => n.toFixed(1)).join(',')).join('L');
    map.onTrace = (what, mx, my) => {
      if (what === 'start') { cur = [[mx, my]]; line = drawHL('path', { class: 'traced', d: d(cur) }); }
      else if (what === 'drop') { if (line) line.remove(); cur = line = null; }
      else if (cur && what === 'move') { cur.push([mx, my]); line.setAttribute('d', d(cur)); }
      else if (cur && what === 'end') { if (cur.length > 2) strokes.push(cur); else line.remove(); cur = line = null; $('#there').disabled = $('#again').disabled = !strokes.length; }
    };
    $('#again').onclick = () => { strokes = []; map.layers.hl.innerHTML = ''; if (ringsOn()) rings(); $('#there').disabled = $('#again').disabled = true; };
    if ($('#ends')) $('#ends').onclick = () => { hinted = true; if (step > 2) showCities(step === 3); if (step !== 3) rings(); $('.hint', panel).textContent = tell() + ' Two fingers move the map.'; $('#ends').parentNode.remove(); };
    $('#there').onclick = () => {
      map.onTrace = null;
      const r = gradeRiver(it, strokes, step, wrong), grade = hinted ? Math.min(r.grade, 2) : r.grade, ok = grade > 1;
      blank(''); map.clearMarks(); map.setFocus('river'); map.mark(it.id, 'mark');
      strokes.forEach(q => drawHL('path', { class: 'traced', d: d(q) }));
      const missed = new Set(r.miss.map(c => c.name)), went = new Set(r.astray.map(c => c.id)), shown = on.concat(wrong.filter(c => went.has(c.id)));
      map.setCities(shown.map(c => ({ id: c.id, pt: c.pt })));
      if (step > 1) shown.forEach(c => map.mark(c.id, went.has(c.id) || missed.has(c.name) ? 'mark-wrong' : 'mark-ok'));
      map.setLabels([{ x: it.geo.c[0], y: it.geo.c[1], text: it.name, size: 17, cls: 'answer river', always: true, rank: -1 }, ...shown.map(c => label(c, went.has(c.id) || missed.has(c.name) ? 'tapped city' : 'city'))]);
      const all = strokes.flat(), xs = all.map(p => p[0]), ys = all.map(p => p[1]);
      map.fit(padBox(unionBox([b, [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]]), 0.15, 20), 30);
      const list = L => { const n = L.map(c => `<b>${esc(c.name)}</b>`); return n.length > 1 ? n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1] : n[0]; };
      let say = '';
      if (step === 1) say = ok ? (r.grade > 2 ? 'Yes, that’s where it runs.' : 'Right part of the map.') : 'It runs somewhere else.';
      else {
        say = grade === 4 ? (step === 4 ? 'You know it by heart.' : 'Past every city on the way.') : grade === 3 ? 'Very close.' : r.grade > 2 ? 'That’s it, with a little help.' : ok ? 'You have the idea of it.' : 'It runs another way.';
        if (r.astray.length) {
          const a = r.astray[0], to = r.miss.length ? r.miss.map(c => [Math.hypot(c.pt[0] - a.pt[0], c.pt[1] - a.pt[1]), c]).sort((x, y) => x[0] - y[0])[0][1] : null;
          say += ` You went through <b>${esc(a.name)}</b>.` + (to ? ` The river goes past <b>${esc(to.name)}</b>, farther ${wayTo(a.pt, to.pt)}.` : ' The river doesn’t go there.');
        } else if (r.miss.length) say += ` It also goes past ${list(r.miss)}.`;
        else if (!r.inOrder) say += ' Right cities, but not in the order the river reaches them.';
      }
      const top = kid() ? 2 : 4, up = ok && !hinted && (step === 1 || grade > 2), lv = up ? Math.min(top, step + 1) : ok ? step : Math.max(1, step - 1);
      const next = up && step < top && !kid() ? `<p class="fine">Next time: ${['', '', 'pass the right cities', 'the cities lose their names', 'a blank map'][step + 1]}.</p>` : '';
      drillDone(it, 'trace', grade, `<p class="verdict ${ok ? 'ok' : 'no'}">${say}</p>${next}`, s);
      player.cards[s.card].lv = lv; SRS.touch(player);
    };
  }

  // Mapotaur speaks up during a round only for a good streak.
  const STREAK = { 3: 'Three in a row. The map is starting to trust you.', 5: 'Five! I have not seen footwork like that since the labyrinth.',
    8: 'Eight in a row. You walk this map like it is your own house.', 12: 'Twelve. I am going to write this down.', 20: 'Twenty in a row. I have run out of things to say. That almost never happens.' };
  function confetti() {
    const box = document.createElement('div'); box.className = 'confetti';
    const C = ['#e0573a', '#f2b632', '#3f9b6b', '#4b86c5', '#b462b0'];
    for (let i = 0; i < 16; i++) {
      const b = document.createElement('i');
      b.style.left = (5 + Math.random() * 90) + '%'; b.style.background = C[i % C.length];
      b.style.animationDelay = (Math.random() * .25) + 's'; b.style.transform = `rotate(${Math.random() * 360}deg)`;
      box.appendChild(b);
    }
    panel.appendChild(box); setTimeout(() => box.remove(), 1600);
  }
  function labelAfter(it, tapped) {
    const L = [{ x: it.geo.c[0], y: it.geo.c[1], text: it.name, size: 17, cls: 'answer ' + it.kind, always: true, rank: -1, dot: !!it.geo.pt }];
    if (tapped && tapped.geo) L.push({ x: tapped.geo.c[0], y: tapped.geo.c[1], text: tapped.name, size: 15, cls: 'tapped ' + tapped.kind, always: true, rank: -0.5, dot: !!tapped.geo.pt });
    if (it.cap) {
      const pt = capitalPoint(it);
      if (pt) {
        map.setCities([{ id: 'cap-' + it.id, pt, cap: 2 }]);
        L.push({ x: pt[0], y: pt[1], text: '★ ' + it.cap, size: 14, cls: 'city', always: true, rank: 0, dot: true });
      }
    }
    map.setLabels(L);
  }

  // Where a capital is: a city we quiz on, or any city in the map data with that name inside the place.
  function capitalPoint(it) {
    const item = Object.values(ITEMS).find(c => c.kind === 'city' && (c.name === it.cap || (c.alt || []).includes(it.cap)));
    const b = it.geo.b, inB = p => p[0] >= b[0] - 2 && p[0] <= b[2] + 2 && p[1] >= b[1] - 2 && p[1] <= b[3] + 2;
    if (item && inB(item.geo.pt)) return item.geo.pt;
    const names = [it.cap, ...(it.capAlt || [])].map(norm);
    const hits = GEO.cities.filter(c => names.includes(norm(c.n)) && inB(c.pt)).sort((a, b) => b.cap - a.cap || b.pop - a.pop);
    return hits.length ? hits[0].pt : null;
  }

  function showIntro(id) {
    const it = ITEMS[id];
    player.seen[id] = SRS.dayKey();
    SRS.touch(player);
    stage(it, 'context');
    map.mark(id, 'mark');
    labelAfter(it);
    founderLine(it);
    show(`${progressBar()}<p class="eyebrow">${kid() ? 'A new place to meet' : 'New'}</p>${factCard(it, { intro: true })}<button class="btn primary big" id="next">Got it</button>`);
    $('#next').onclick = () => { round.i++; step(); };
  }

  // Gold stars: the Duke throws grown-ups a party; kids get the plain star line (Mapotaur has already spoken).
  function celebrate(stars, kept = []) {
    if (!stars.length && !kept.length) return '';
    const what = [stars.length ? `★ Gold star: ${stars.map(esc).join(', ')}` : '', kept.length ? `★ Still gold after 3 months: ${kept.map(esc).join(', ')}` : ''].filter(Boolean).join('<br>');
    return kid() ? `<p class="star-won">${what}</p>` : Cast.dukeHTML(what, map.region);
  }
  function endRound() {
    map.setSkin('');
    const r = round;
    if (r.roundup) player.roundup = SRS.dayKey();
    const stars = checkStars(), cold = r.cold ? coldLine(r) : '';
    SRS.touch(player);
    map.clearMarks(); map.setLabels(politicalLabels()); map.setCities(cityDots(40)); map.setLayerMode('political'); map.setFocus('');
    map.fitAll(true);
    const total = r.right + r.wrong;
    const missed = [...new Set(r.misses)].map(id => ITEMS[id].name);
    show(`
      ${kid() ? mapotaurSays(closeLine(r)) : ''}
      <h1 class="screen-title">${r.cold ? 'Cold check' : r.roundup ? 'Roundup done' : kid() ? 'Round done' : 'Done'}</h1>
      ${r.cold ? '' : `<p class="score"><b>${r.right}</b> of ${total} right${r.newIds.length ? ` · ${r.newIds.length} new place${r.newIds.length > 1 ? 's' : ''}` : ''}</p>`}
      ${cold}
      ${celebrate(stars, checkStars.kept || [])}
      ${kid() && Cast.hasLetters() && player.letterDay !== SRS.dayKey() && Math.random() < 0.5 ? (player.letterDay = SRS.dayKey(), Cast.letter()) : ''}
      ${missed.length ? `<p class="fine">Coming back soon: ${missed.map(esc).join(', ')}</p>` : ''}
      ${r.roundup ? '<button class="btn primary big" id="onward">On to today’s round</button>' : ''}
      <button class="btn${r.roundup ? '' : ' primary'} big" id="home">Home</button>`);
    $('#home').onclick = renderHome;
    if ($('#onward')) $('#onward').onclick = () => startRound(null);
    round = null;
  }

  // ---------- animals: photos, and the cards kids collect ----------
  const animalBase = n => {
    const A = window.ANIMAL_ALIAS || {};
    n = n.replace(/’/g, "'");
    if (A[n]) return A[n];
    const b = n.split(/\s*[,(]|\s+in the |\s+on the |\s+around |\s+at |\s+on (?=[A-Z])|\s+of (?=[A-Z])/)[0].trim();
    return A[b] || b;
  };
  const photo = n => (window.ANIMALS || {})[animalBase(n)];
  // Cards are kept per place and animal ("c-MEX|Jaguar"), so a jaguar won in Mexico doesn't fill Belize's jaguar too.
  // Older saves kept one card per animal name; those move to the place they were won from.
  const zooKey = (pid, n) => pid + '|' + animalBase(n);
  const zoo = () => {
    const z = (player.zoo = player.zoo || {});
    for (const k of Object.keys(z)) if (!k.includes('|')) { if (z[k].from) z[z[k].from + '|' + k] = z[k]; delete z[k]; }
    return z;
  };
  // A right answer about a place with animals earns one new animal card from it.
  function earnAnimal(it) {
    if (!kid() || !it.animals) return null;
    const n = it.animals.find(a => photo(a) && !zoo()[zooKey(it.id, a)]);
    if (!n) return null;
    zoo()[zooKey(it.id, n)] = { day: SRS.dayKey(), from: it.id };
    SRS.touch(player);
    return n;
  }
  const credit = a => `${esc(a.by)} · ${esc(a.lic)}`;
  function animalTile(n, opt = {}) {
    const a = photo(n);
    if (!a) return '';
    return `<figure class="ani${opt.big ? ' big' : ''}"><img src="${esc(a.img)}" alt="${esc(animalBase(n))}" loading="lazy"><figcaption>${esc(opt.full ? n : animalBase(n))}</figcaption></figure>`;
  }
  function credits(list) {
    const as = [...new Set(list.map(animalBase))].map(b => [b, (window.ANIMALS || {})[b]]).filter(x => x[1]);
    if (!as.length) return '';
    return `<details class="credits"><summary>Photo credits</summary><ul>${as.map(([b, a]) => `<li>${esc(b)}: ${credit(a)} · <a href="${esc(a.src)}" target="_blank" rel="noopener">source</a></li>`).join('')}</ul></details>`;
  }

  // Where facts come from: English Wikipedia articles, checked by hand (data/place-sources.js).
  const wikiUrl = t => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_')).replace(/%2F/g, '/');
  function sourcesHTML(list, map) {
    const u = [...new Set((list || []).filter(Boolean))];
    // “label::link” is a source outside Wikipedia (Wiktionary, or an ancient writer on Perseus).
    const parts = u.map(t => { const [lab, url] = t.split('::'); return `<a href="${url || wikiUrl(t)}" target="_blank" rel="noopener">${url ? esc(lab) : `Wikipedia, “${esc(t)}”`}</a>`; });
    if (map) parts.push('<a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> map data (where it is)');
    // The zoomed-in outlines of U.S. states and Canadian provinces come from these (tools/build_hd_na.py).
    if (map === 'US') parts.push('<a href="https://www.census.gov/" target="_blank" rel="noopener">U.S. Census Bureau</a> outlines when zoomed in, via <a href="https://www.geoboundaries.org/" target="_blank" rel="noopener">geoBoundaries</a>');
    if (map === 'MOJ') parts.push('<a href="https://www.epa.gov/eco-research/ecoregions" target="_blank" rel="noopener">U.S. EPA</a> outline (Mojave Basin and Range ecoregion)');
    // Spotlight: California (tools/build_spot.py).
    if (map === 'CAL') parts.splice(parts.length - 1, 1, 'map from <a href="https://www.census.gov/" target="_blank" rel="noopener">U.S. Census Bureau</a> outlines via <a href="https://www.geoboundaries.org/" target="_blank" rel="noopener">geoBoundaries</a>, <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> rivers, lakes and roads, <a href="https://www.epa.gov/eco-research/ecoregions" target="_blank" rel="noopener">U.S. EPA</a> ecoregions and Wikipedia’s coordinates; some regions, valleys, bays, parks and coasts drawn by hand, approximate');
    // Spotlight: Ancient Greece (tools/build_spot_grc.py). Sea routes are drawn by hand along the coasts their articles name.
    if (map === 'GRC') parts.splice(parts.length - 1, 1, '<a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> coasts and seas, Wikipedia’s coordinates');
    if (map === 'GRC-A') parts.splice(parts.length - 1, 1, 'rough outline drawn from the borders these articles describe, on <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> coasts');
    if (map === 'GRC-M') parts.splice(parts.length - 1, 1, 'drawn by hand from these articles, approximate, on <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> coasts');
    if (map === 'GRC-R') parts.splice(parts.length - 1, 1, 'route drawn approximately along the coasts and straits named here, on <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a> coasts');
    if (map === 'CA') parts.push('<a href="https://www.statcan.gc.ca/" target="_blank" rel="noopener">Statistics Canada</a> outlines when zoomed in (Statistics Canada Open Licence), via <a href="https://www.geoboundaries.org/" target="_blank" rel="noopener">geoBoundaries</a>');
    return parts.length ? `<p class="fine src">Source${parts.length > 1 ? 's' : ''}: ${parts.join(' · ')}</p>` : '';
  }
  const placeSrc = id => ((window.PLACE_SRC || {})[id] || (ITEMS[id] && ITEMS[id].src) || []).concat(((window.CITY_POP || {})[id] || [])[1] || []);

  // ---------- fact card ----------
  const TAG = { where: 'Where it is', name: 'Name', native: 'In its own language', lang: 'Language', family: 'Language family', gov: 'Government',
    trade: 'Trade', next: 'Neighbors', water: 'Rivers & borders', people: 'People', history: 'History', nature: 'Nature',
    belongs: 'Belongs to', size: 'Size', fact: 'Did you know?', cap: 'Capital', geo: 'Geology', map: 'On this map',
    used: 'When you hear the name', story: 'Remember it as', number: 'The number', founded: 'Founded by', battle: 'The battle', today: 'Today', pop: 'Population' };
  // Greek rivers missing from Natural Earth, drawn from their articles (RIVERS in grc_spec.py).
  const HAND_RIVERS = new Set(['eurotas', 'alpheus', 'peneus', 'achelous', 'axius', 'hermus'].map(x => 'gr-v-' + x));
  function factCard(it, opt = {}) {
    let facts = (it.facts || []).slice();
    // Kids see only two or three facts, so the added name and river lines (data/names.js) wait behind the fun ones.
    const late = kid() && (window.LATE_FACTS || {})[it.id];
    if (late) facts = facts.filter(f => !late.includes(f[1])).concat(facts.filter(f => late.includes(f[1])));
    // A city's population and its rank on its continent (data/city-pop.js): third on the card for adults, last for kids.
    const pop = (window.CITY_POP || {})[it.id];
    if (pop) facts.splice(kid() ? facts.length : Math.min(2, facts.length), 0, ['pop', pop[0]]);
    // Countries show the core five first, then a rotating extra; others show all they have.
    const limit = opt.brief ? (kid() ? 1 : 2) : kid() ? (age() < 8 ? 2 : 3) : 6;
    if (facts.length > limit) {
      const core = facts.slice(0, Math.min(5, limit));
      const rest = facts.slice(core.length);
      const turn = (player.seen['f:' + it.id] = ((player.seen['f:' + it.id] || 0) + 1));
      if (rest.length && limit > core.length) core.push(rest[turn % rest.length]);
      facts = core;
    }
    const sub = it.sub || '', used = new Set(), named = sayName(it, used), capped = it.cap && !opt.brief ? sayWord(it.cap, it.region, used) : '';
    // Kids: a big animal picture leads, then the animals of the place as pictures.
    const pics = kid() && it.animals ? it.animals.filter(photo) : [];
    const hero = pics.length && !opt.brief ? animalTile(pics[(player.seen['f:' + it.id] || 0) % pics.length], { big: true, full: true }) : '';
    const animals = kid() && it.animals && !opt.brief
      ? (pics.length ? `<p class="tag zoo-h">Animals of ${esc(it.short || it.name)}</p><div class="zoo">${pics.map(a => animalTile(a)).join('')}</div>${credits(pics)}`
        : `<details class="animals"><summary>Animals of ${esc(it.short || it.name)}</summary><ul>${it.animals.map(a => `<li>${esc(a)}</li>`).join('')}</ul></details>`)
      : (it.animals && !kid() ? '' : '');
    return `<article class="card">
      ${hero}
      <h2 class="place">${esc(it.name)}${named}</h2>
      ${sub ? `<p class="sub">${esc(sub)}</p>` : ''}
      ${it.cap && !opt.brief ? `<p class="capline"><span class="tag">Capital</span> ${esc(it.cap)}${capped}</p>` : ''}
      <dl class="facts">${facts.map(([t, x]) => `<div><dt>${esc(TAG[t] || t)}</dt><dd>${sayText(x, it.region, used)}</dd></div>`).join('')}</dl>
      ${animals}
      ${it.region === 'cal' ? sourcesHTML(placeSrc(it.id), 'CAL') : it.region === 'grc' ? sourcesHTML(placeSrc(it.id), it.kind === 'route' && !it.geo.pt ? 'GRC-R' : it.kind === 'region' ? 'GRC-A' : it.kind === 'range' || HAND_RIVERS.has(it.id) ? 'GRC-M' : 'GRC') : sourcesHTML(placeSrc(it.id), facts.some(f => f[0] === 'where') && ((/^s-(US|CA)-/.exec(it.id) || [])[1] || (it.id === 'c-USA' ? 'US' : it.id === 'c-CAN' ? 'CA' : it.id === 'g-mojave-desert' ? 'MOJ' : true)))}
    </article>`;
  }

  // ---------- topics ----------
  function renderTopics(parentId) {
    map.setSkin('');
    screen = 'topics';
    const parent = parentId ? TOPIC[parentId] : null;
    const list = parent ? parent.children : TOPICS.filter(t => t.region === homeRegion());
    useRegion(parent ? parent.region : homeRegion());
    const now = Date.now(), placeName = regionName(homeRegion()).replace(/^Spotlight: /, '');
    map.clearMarks(); map.setLabels(parent ? [] : politicalLabels()); map.setCities([]);
    if (parent) {
      const items = itemsUnder(parent);
      const kinds = new Set(items.map(id => ITEMS[id].kind));
      map.setLayerMode([...kinds].some(k => POLITICAL.has(k)) ? 'political' : 'physical');
      map.setFocus(kinds.size === 1 ? [...kinds][0] : '');
      items.forEach(id => map.mark(id, 'mark-dim'));
      map.fit(padBox(unionBox(items.map(id => ITEMS[id].geo.b)), 0.08, 40), 20);
    } else map.fitAll(true);
    const row = t => {
      const s = topicStatus(t, now);
      const pct = s.total ? Math.round(100 * s.done / s.total) : 0;
      return `<li><button class="topic" data-id="${t.id}">
        <span class="tname">${esc(t.name)}</span>
        <span class="tmeta">${s.star ? '<span class="star" title="Gold star">★</span>' : s.lapsed ? '<span class="star lapsed" title="Star lapsed: practice to renew">☆</span>' : ''}${s.speed ? '<span class="laurel" title="Speed run">⚡</span>' : ''}
          <span class="bar"><span style="width:${pct}%"></span></span><span class="count">${s.done}/${s.total}</span></span>
      </button></li>`;
    };
    // World history: its counts are known once its questions have loaded (HistWorld.ready below).
    const worldRow = () => { const s = HistWorld.status(player); const pct = Math.round(100 * s.done / Math.max(1, s.total));
      return `<li><button class="topic" data-world><span class="tname">History: the world through time</span><span class="tmeta">${s.star ? '<span class="star">★</span>' : ''}<span class="bar"><span style="width:${pct}%"></span></span><span class="count">${s.total ? s.done + '/' + s.total : ''}</span></span></button></li>`; };
    // A continent's own history quiz, once its questions are loaded.
    const regRow = r => { const s = HistWorld.status(player, 'hc-' + r); const pct = Math.round(100 * s.done / Math.max(1, s.total));
      return `<li><button class="topic" data-reghist="${r}"><span class="tname">History: ${esc(regionName(r))}</span><span class="tmeta">${s.star ? '<span class="star">★</span>' : ''}<span class="bar"><span style="width:${pct}%"></span></span><span class="count">${s.done}/${s.total}</span></span></button></li>`; };
    // History maps: each continent's eras, learned like ordinary geography (js/hist-eras.js).
    const mapsRow = r => { const s = HistEras.status(player, 'he-' + r); const pct = Math.round(100 * s.done / Math.max(1, s.total));
      return `<li><button class="topic" data-histmaps="${r}"><span class="tname">History maps: ${esc(HistEras.regName(r) || regionName(r))}</span><span class="tmeta">${s.star ? '<span class="star">★</span>' : ''}<span class="bar"><span style="width:${pct}%"></span></span><span class="count">${s.done}/${s.total}</span></span></button></li>`; };
    const histRow = () => { const s = History.status(player); const pct = Math.round(100 * s.done / Math.max(1, s.total));
      return `<li><button class="topic" data-hist><span class="tname">History: the United States, 1607–1959</span><span class="tmeta">${s.star ? '<span class="star">★</span>' : ''}<span class="bar"><span style="width:${pct}%"></span></span><span class="count">${s.done}/${s.total}</span></span></button></li>`; };
    const ledger = !parent && !kid(); // grown-ups' list of topics: a page of its own, printed like a timetable
    show(`${ledger ? '<div class="ledger">' : ''}
      <div class="crumbs"><button class="link" id="t-up">${parent ? '‹ ' + esc(parent.parent ? parent.parent.name : 'All topics') : '‹ Home'}</button></div>
      ${ledger ? `<div class="sheet"><h1 class="band">${pressImg('htopics', 'Topics')}</h1><div class="lhead"><span>${esc(placeName)}</span><span>Learned</span></div>` : ''}<h1 class="screen-title"${ledger ? ' hidden' : ''}>${parent ? esc(parent.name) : 'Topics' + (REGIONS.length > 1 ? ': ' + esc(regionName(homeRegion()).replace(/^Spotlight: /, '')) : '')}</h1>
      ${parent ? `<div class="row"><button class="btn primary" id="t-practice">Practice this</button>${leavesUnder(parent).length === 1 || itemsUnder(parent).length <= 60 ? `<button class="btn" id="t-speed">Speed run</button>` : ''}</div>` : ledger ? '' : '<p class="fine">A gold star means every place in it was answered right on 3 different days. Keep it up, or after 3 months it fades.</p>'}
      ${parent && parent.items ? `<ul class="itemlist">${parent.items.map(id => `<li class="${itemMastered(id, now) ? 'm' : player.seen[id] ? 's' : ''}">${esc(ITEMS[id].name)}${sayName(ITEMS[id])}</li>`).join('')}</ul>` : `<ul class="topics">${list.map(row).join('')}${parent || homeRegion() !== 'na' ? '' : histRow()}${parent ? '' : (inSpot() ? [homeRegion()] : [homeRegion(), ...REGIONS.map(x => x.id).filter(r => r !== homeRegion())]).filter(r => HistEras.has(r)).map(mapsRow).join('')}${parent || inSpot() ? '' : [homeRegion(), ...REGIONS.map(x => x.id).filter(r => r !== homeRegion())].filter(r => HistWorld.hasReg(r)).map(regRow).join('')}</ul>${parent ? '' : '<p class="fine"><button class="link" id="t-choose">Choose what’s in Today’s round</button></p>'}`}
      ${parent ? `<label class="incl"><input type="checkbox" id="t-incl" ${topicOff(parent) ? '' : 'checked'} ${parent.parent && topicOff(parent.parent) ? 'disabled' : ''}> Include in Today’s round</label>` : ''}${ledger ? '<p class="fine">A gold star means every place in it was answered right on 3 different days. Keep it up, or after 3 months it fades.</p></div><button class="btn" id="t-map">Explore the map: tap any place</button></div>' : ''}`);
    if (ledger) $('#t-map').onclick = renderExplore;
    $('#t-up').onclick = () => parent ? renderTopics(parent.parent ? parent.parent.id : null) : renderHome();
    panel.querySelectorAll('.topic[data-id]').forEach(b => b.onclick = () => renderTopics(b.dataset.id));
    const hb = $('[data-hist]', panel); if (hb) hb.onclick = () => { useRegion('na'); History.topic(); };
    // Every continent's history quiz is listed (this map's first); opening another continent's switches the map to it.
    panel.querySelectorAll('[data-histmaps]').forEach(rb => { rb.onclick = () => { useRegion(rb.dataset.histmaps); HistEras.topic(rb.dataset.histmaps); }; });
    panel.querySelectorAll('[data-reghist]').forEach(rb => { rb.onclick = () => { useRegion(rb.dataset.reghist); HistWorld.topic('hc-' + rb.dataset.reghist); }; });
    // The continent history quizzes load on demand: draw the row once they have.
    if (!parent && !window.HIST_QUIZ_REG) HistWorld.ready().then(() => { if (screen === 'topics' && window.HIST_QUIZ_REG) renderTopics(null); });
    const ch = $('#t-choose'); if (ch) ch.onclick = renderChoose;
    const inc = $('#t-incl'); if (inc) inc.onchange = () => { player.off = player.off || {}; player.off[parent.id] = !inc.checked; SRS.touch(player); };
    if (parent) {
      $('#t-practice').onclick = () => startRound(parent.id);
      const sp = $('#t-speed'); if (sp) sp.onclick = () => startSpeed(parent.id);
    }
  }

  // Pick the topics that feed Today's round: whole branches or the parts inside them.
  function renderChoose() {
    screen = 'topics';
    show(`
      <div class="crumbs"><button class="link" id="c-back">‹ Topics</button></div>
      <h1 class="screen-title">Today’s round includes</h1>
      <p class="fine">Places you switch off stop coming up in Today’s round. You can still practice them from Topics.</p>
      ${chooseTree()}
      <div class="row"><button class="btn" id="c-all">All on</button><button class="btn primary" id="c-done">Done</button></div>`);
    bindChooseTree();
    $('#c-all').onclick = () => { player.off = {}; SRS.touch(player); renderChoose(); };
    $('#c-back').onclick = () => renderTopics(null);
    $('#c-done').onclick = renderHome;
  }

  // Every card there is to win: each place's own animals with photos.
  function allAnimals() {
    return [...new Set(Object.values(ITEMS).flatMap(it => (it.animals || []).filter(photo).map(a => zooKey(it.id, a))))];
  }
  // The card book: every place with animals, collected cards shown, the rest waiting as question marks.
  function renderZoo() {
    screen = 'zoo';
    map.clearMarks(); map.setLabels(politicalLabels()); map.setCities([]);
    const have = zoo();
    // A collected card flips over to show its facts; flipping it also shows where it lives.
    const tile = (n, it) => {
      const b = animalBase(n), a = photo(n);
      if (!have[zooKey(it.id, n)]) return `<div class="zc"><div class="q">?</div><span>${esc(it.short || it.name)}</span></div>`;
      const facts = (window.ANIMAL_FACTS || {})[b] || [];
      return `<button class="zc have" data-p="${it.id}" aria-label="${esc(b)}. Tap to flip."><div class="flip">
        <div class="face">${animalTile(n)}</div>
        <div class="back"><b>${esc(b)}</b>${facts.map(f => `<p>${esc(f)}</p>`).join('')}<p class="home-of">Lives in ${esc(it.short || it.name)}</p></div>
      </div></button>`;
    };
    const places = Object.values(ITEMS).filter(it => it.animals && it.animals.some(photo));
    show(`
      <div class="crumbs"><button class="link" id="z-home">‹ Home</button></div>
      <h1 class="screen-title">Animal cards</h1>
      <p class="fine">Get a place right to win one of its animals. Tap a card to flip it. ${allAnimals().filter(k => have[k]).length} of ${allAnimals().length} so far.</p>
      ${places.map(it => `<h2 class="zh">${esc(it.name)}</h2><div class="zoo">${[...new Map(it.animals.filter(photo).map(a => [animalBase(a), a])).values()].map(a => tile(a, it)).join('')}</div>`).join('')}
      ${credits(places.flatMap(it => it.animals.filter(a => have[zooKey(it.id, a)])))}
      ${(() => { const got = [...new Set(places.flatMap(it => it.animals.filter(a => have[zooKey(it.id, a)]).map(animalBase)).filter(b => placeSrc('animal:' + b).length))];
        return got.length ? `<details class="credits"><summary>Fact sources</summary><ul>${got.map(b => `<li>${esc(b)}: ${sourcesHTML(placeSrc('animal:' + b)).replace(/^<p class="fine src">Sources?: /, '').replace(/<\/p>$/, '')}</li>`).join('')}</ul></details>` : ''; })()}`);
    $('#z-home').onclick = renderHome;
    panel.querySelectorAll('.zc.have').forEach(b => b.onclick = () => {
      const on = !b.classList.contains('flipped');
      panel.querySelectorAll('.zc.flipped').forEach(x => x.classList.remove('flipped'));
      b.classList.toggle('flipped', on);
      const f = b.querySelector('.flip'); f.style.animation = 'none'; f.offsetWidth; f.style.animation = '';
      map.clearMarks();
      if (on) { const it = ITEMS[b.dataset.p]; useRegion(it.region); map.setLabels(politicalLabels()); map.mark(it.id, 'mark'); map.fit(contextBox(it), 30); }
    });
  }

  // ---------- speed run: find every place in the topic before time runs out ----------
  const SECS_PER_ITEM = 4;
  function startSpeed(tid) {
    const t = TOPIC[tid];
    const ids = shuffle(itemsUnder(t));
    const limit = ids.length * SECS_PER_ITEM;
    useRegion(t.region);
    screen = 'speed';
    const kinds = new Set(ids.map(id => ITEMS[id].kind));
    map.clearMarks(); map.setLabels([]);
    map.setLayerMode([...kinds].some(k => POLITICAL.has(k)) ? 'political' : 'physical');
    map.setFocus(kinds.size === 1 ? [...kinds][0] : '');
    const cityIds = ids.filter(id => ITEMS[id].kind === 'city');
    map.setCities(cityIds.map(id => ({ id, pt: ITEMS[id].geo.pt })));
    map.fit(padBox(unionBox(ids.map(id => ITEMS[id].geo.b)), 0.06, 40), 20);
    show(`<h1 class="screen-title">Speed run: ${esc(t.name)}</h1><p>Find all ${ids.length} places in ${limit} seconds. A wrong tap sends that place to the back of the line.</p>
      <button class="btn primary big" id="sgo">Start</button> <button class="btn" id="sback">Back</button>`);
    $('#sback').onclick = () => renderTopics(tid);
    $('#sgo').onclick = () => {
      speed = { tid, queue: ids.slice(), found: [], wrong: 0, t0: Date.now(), limit };
      speedStep();
      speed.timer = setInterval(() => {
        const left = speed.limit - (Date.now() - speed.t0) / 1000;
        const bar = $('#sbar'); if (bar) bar.style.width = Math.max(0, 100 * left / speed.limit) + '%';
        const tl = $('#stime'); if (tl) tl.textContent = Math.max(0, Math.ceil(left));
        if (left <= 0) speedEnd(false);
      }, 200);
    };
  }
  function speedStep() {
    if (!speed.queue.length) return speedEnd(true);
    const id = speed.queue[0], it = ITEMS[id];
    show(`<div class="qtop"><div class="progress time"><div id="sbar" style="width:100%"></div></div>${LEAVE}</div>
      <p class="prompt">Find <b>${esc(it.name)}</b></p><p class="hint"><span id="stime"></span>s · ${speed.found.length}/${speed.found.length + speed.queue.length}</p>`);
    const ids = it.kind === 'city' ? speed.queue.concat(speed.found) : peers(it).map(o => o.id);
    map.onTap = (mx, my) => {
      const h = map.hit(mx, my, ids);
      if (!h) return;
      if (h === id) {
        speed.found.push(speed.queue.shift());
        map.mark(id, 'mark-ok');
      } else {
        speed.wrong++;
        speed.queue.push(speed.queue.shift());
        panel.classList.remove('shake'); void panel.offsetWidth; panel.classList.add('shake');
      }
      speedStep();
    };
  }
  function speedEnd(won) {
    clearInterval(speed.timer);
    map.onTap = null;
    const secs = Math.round((Date.now() - speed.t0) / 1000);
    if (won) { player.speed[speed.tid] = { at: Date.now(), secs }; SRS.touch(player); }
    const t = TOPIC[speed.tid];
    show(`${kid() ? mapotaurSays(won ? 'Swift as the wind. The map holds no secrets from you here.' : 'Time ran out, but the map will wait for you.') : ''}
      <h1 class="screen-title">${won ? 'Speed run complete' : 'Time’s up'}</h1>
      <p class="score">${won ? `All ${speed.found.length} in ${secs} seconds${speed.wrong ? `, ${speed.wrong} wrong tap${speed.wrong > 1 ? 's' : ''}` : ''}.` : `${speed.found.length} of ${speed.found.length + speed.queue.length} found.`}</p>
      ${won ? (kid() ? '<p class="star-won">⚡ Speed mastery for ' + esc(t.name) + '. Good for 3 months.</p>' : Cast.dukeHTML('⚡ Speed mastery for ' + esc(t.name) + '. Good for 3 months.', map.region)) : ''}
      <div class="row"><button class="btn primary" id="again">Try again</button><button class="btn" id="back">Back</button></div>`);
    const tid = speed.tid; speed = null;
    $('#again').onclick = () => startSpeed(tid);
    $('#back').onclick = () => renderTopics(tid);
  }

  // ---------- explore ----------
  function politicalLabels() {
    const L = [];
    for (const it of Object.values(ITEMS)) {
      const g = it.geo;
      if (!here(it)) continue;
      const small = g.a < 40, fitH = g.b[3] - g.b[1];
      if (it.kind === 'country') L.push({ x: g.c[0], y: g.c[1], text: it.short || it.name, size: 14, cls: 'country', rank: -g.a, fitW: g.b[2] - g.b[0], fitH, small, always: g.a > 3000 });
      else if (it.kind === 'state') L.push({ x: g.c[0], y: g.c[1], text: it.short || it.name, size: 12, cls: 'state', rank: 1e6 - g.a, fitW: g.b[2] - g.b[0], fitH, small, minZ: 1.6 });
      else if (it.kind === 'sea' && g.a > 400) L.push({ x: g.c[0], y: g.c[1], text: it.name, size: 13, cls: 'water', rank: 2e6 - g.a, minZ: g.a > 5000 ? 0 : 1.5 });
      else if (it.mapLabel) L.push({ x: (g.pt || g.c)[0], y: (g.pt || g.c)[1], text: it.short || it.name, size: 12, cls: 'phys island', rank: 5e5, fitW: g.b[2] - g.b[0], fitH: g.b[3] - g.b[1], small: true, speck: true });
      else if (it.kind === 'city') L.push({ x: g.pt[0], y: g.pt[1], text: it.name, size: 11.5, cls: 'city', rank: it.home ? 0 : 3e6 - (it.pop || 0) / 1000, minZ: it.pop > 5e6 ? 1.3 : it.pop > 1.5e6 || it.home ? 2.2 : 3.5, dot: true });
    }
    return L;
  }
  function physicalLabels() {
    const L = [];
    for (const it of Object.values(ITEMS)) {
      const g = it.geo;
      if (!here(it)) continue;
      if (['range', 'desert', 'plain', 'peninsula', 'island'].includes(it.kind)) L.push({ x: g.c[0], y: g.c[1], text: it.name, size: 12.5, cls: 'phys ' + it.kind, rank: -g.a, minZ: g.a > 2000 ? 0 : g.a > 300 ? 1.6 : 2.8 });
      else if (it.kind === 'sea' || it.kind === 'lake') L.push({ x: g.c[0], y: g.c[1], text: it.name, size: 13, cls: 'water', rank: -g.a, minZ: g.a > 3000 ? 0 : g.a > 200 ? 1.5 : 2.6 });
      else if (it.kind === 'spot') L.push({ x: g.c[0], y: g.c[1], text: it.name, size: 10.5, cls: 'peak', rank: 6500, minZ: 2.2 });
      else if (it.kind === 'river') L.push({ x: g.c[0], y: g.c[1], text: it.name, size: 11.5, cls: 'water river', rank: 5000, minZ: 1.5 });
      else if (it.kind === 'peak') L.push({ x: g.pt[0], y: g.pt[1], text: '▲ ' + it.name, size: 11, cls: 'peak', rank: 6000, minZ: 2.2 });
    }
    return L;
  }
  function cityDots(n) {
    // The biggest n, plus the home towns, which always get a dot.
    // The biggest n always have a dot; the rest (state capitals, smaller towns) appear as you zoom in, with their names.
    const all = Object.values(ITEMS).filter(o => o.kind === 'city' && here(o)).sort((a, b) => (b.pop || 0) - (a.pop || 0));
    return all.map((c, i) => ({ id: c.id, pt: c.geo.pt, cap: c.capRank, minZ: i < n || c.home ? 0 : c.pop > 1.5e6 ? 2.2 : 3.5 }));
  }
  function renderExplore() {
    screen = 'explore';
    useRegion(homeRegion());
    map.clearMarks();
    const physical = explore.layers === 'physical';
    map.setLayerMode(explore.layers); map.setFocus('explore-' + explore.layers);
    map.setCities(physical ? [] : cityDots(40));
    map.setLabels(physical ? physicalLabels() : politicalLabels());
    const sel = explore.sel && ITEMS[explore.sel];
    if (sel) { map.mark(sel.id, 'mark'); founderLine(sel); }
    show(`
      <div class="crumbs"><button class="link" id="x-home">‹ Home</button></div>
      <div class="seg"><button class="${!physical ? 'on' : ''}" id="x-pol">Political</button><button class="${physical ? 'on' : ''}" id="x-phy">Physical</button>${map.region === 'na' || HistWorld.has(map.region) ? '<button id="x-his">History</button>' : ''}</div>
      ${sel ? factCard(sel) : `<p class="hint">Tap any ${physical ? 'mountain range, river, lake, sea or desert' : SPOTS.some(r => r.id === map.region) ? 'town, region or sea' : 'country, state, province or city'} to learn about it.</p>`}`);
    $('#x-home').onclick = () => { explore.sel = null; renderHome(); };
    $('#x-pol').onclick = () => { explore.layers = 'political'; explore.sel = null; renderExplore(); };
    $('#x-phy').onclick = () => { explore.layers = 'physical'; explore.sel = null; renderExplore(); };
    if ($('#x-his')) $('#x-his').onclick = () => { explore.sel = null; HistWorld.explore(); };
    const kinds = physical ? ['peak', 'spot', 'river', 'lake', 'sea', 'range', 'desert', 'plain', 'peninsula', 'island', 'route'] : ['city', 'state', 'named-island', 'country', 'sea', 'region', 'road', 'battle', 'route'];
    map.onTap = (mx, my) => {
      // States, provinces and cities can be tapped only once you've zoomed in far enough to see state names; before that a tap picks the country.
      const z = map.k / Math.min(map.vw / map.W, map.vh / map.H);
      const spotlight = SPOTS.some(r => r.id === map.region); // no countries to pick there, so its towns open at any zoom
      const inRange = physical && !!map.hit(mx, my, Object.values(ITEMS).filter(o => o.kind === 'range' && here(o)).map(o => o.id), 0);
      for (const k of kinds) {
        if ((k === 'state' || k === 'city') && z < 1.6 && !spotlight) continue; // cities too: zoom in to pick one
        // Named islands (the Azores, Easter Island) can be tapped in Political view too: their names are on that map.
        const ids = k === 'city' ? cityDots(40).map(c => c.id) : k === 'named-island' ? Object.values(ITEMS).filter(o => o.mapLabel && here(o)).map(o => o.id) : Object.values(ITEMS).filter(o => o.kind === k && here(o)).map(o => o.id);
        // Inside a range's shape, the range wins unless the tap is right on something else (a river line, a peak, Lake Tahoe).
        let h = map.hit(mx, my, ids, inRange && k !== 'range' ? 3 : 16);
        // A city wins only for a tap close to its dot (about 9 pixels); otherwise the country or state under the finger does.
        if (h && k === 'city') { const p = ITEMS[h].geo.pt; if (Math.hypot(mx - p[0], my - p[1]) * map.k > 9) h = null; }
        if (h) { explore.sel = h; return renderExplore(); }
      }
    };
  }

  History.init({
    map, show, esc, sources: sourcesHTML, shuffle, pickLine, mapotaurSays,
    player: () => player, kid, age, small: () => age() < 8, panel: () => panel,
    setScreen: s => { screen = s; }, home: renderHome, topics: () => renderTopics(null),
    exploreLayer: l => { explore.layers = l; explore.sel = null; renderExplore(); },
    worldHistory: () => HistWorld.explore(),
    starHTML: names => celebrate(names),
  });

  HistWorld.init({
    map, show, esc, sayText, home: renderHome, shuffle, pickLine, mapotaurSays, kid, age, panel: () => panel,
    player: () => player, topics: () => renderTopics(null), starHTML: names => celebrate(names), setScreen: s => { screen = s; }, tagName: t => TAG[t] || t, usHistory: () => History.explore(),
    countryNamed: n => Object.values(ITEMS).find(it => it.kind === 'country' && (it.name === n || it.short === n || (it.alt || []).includes(n))) || null,
    exploreLayer: l => { explore.layers = l; explore.sel = null; renderExplore(); },
  });

  HistEras.init({
    map, show, esc, matchNames, sayText, sayWord, useRegion, home: renderHome, shuffle, pickLine, mapotaurSays, kid, age, panel: () => panel,
    player: () => player, topics: () => renderTopics(null), starHTML: names => celebrate(names), setScreen: s => { screen = s; },
  });

  // ---------- start ----------
  panel.addEventListener('click', e => { if (e.target.closest('[data-leave]')) $('#brand').onclick(); });
  panel.addEventListener('click', e => { if (e.target.closest('[data-artifacts]')) Artifacts.render(); });
  for (const s of [Shift, Persia]) s.init({ esc, kid, shuffle, roundSize, askMode, matchNames, player: () => player, home: renderHome, setScreen: s => { screen = s; } });
  if (window.Artifacts) Artifacts.init({ map, show, esc, kid, panel: () => panel, player: () => player, home: renderHome, setScreen: s => { screen = s; } });
  $('#who-chip').onclick = () => { if (screen === 'quiz' && round && !confirm('Leave this round?')) return; renderWho(); };
  $('#brand').onclick = () => { if (!player) return; if (screen === 'quiz' && round && round.i > 0 && !confirm('Leave this round?')) return; if (speed) clearInterval(speed.timer); speed = null; renderHome(); };
  const db = SRS.db();
  const startPlayer = db.current && db.players.find(p => p.id === db.current && !p.removed);
  if (startPlayer) { player = startPlayer; renderHome(); } else renderWho();
  SRS.pullRemote().then(() => {
    if (player) player = SRS.db().players.find(p => p.id === player.id) || player;
    if (screen === 'home') renderHome();
    if (screen === 'who' && !(($('#pn') || {}).value)) renderWho(); // never wipe a name being typed
  });
  // A look at the cast without earning it: ?preview=cast shows the Duke's party and one of Guillaume's letters.
  // It changes nothing in any player's progress.
  if (new URLSearchParams(location.search).get('preview') === 'cast') {
    Cast.load().then(() => {
      screen = 'preview';
      show(`<p class="eyebrow">Preview: what grown-ups see for a gold star</p>${Cast.dukeHTML('★ Gold star: Western Europe', 'eu')}
        <p class="eyebrow" style="margin-top:18px">Preview: what kids sometimes find after a round</p>${Cast.letter()}
        <button class="btn primary big" id="next">Done</button>`);
      $('#next').onclick = () => { history.replaceState(null, '', location.pathname); player ? renderHome() : renderWho(); };
    });
  }
  window.__places = { ITEMS, TOPIC, map, matchAnswer, get player() { return player; } };
})();
