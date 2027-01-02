// Players, spaced repetition (FSRS-4.5), mastery stars, and Supabase sync.
(function () {
  // ---------- FSRS-4.5 with its published default weights ----------
  const w = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
  const F = 19 / 81, DECAY = -0.5;
  const DAY = 86400000;
  const clampD = d => Math.min(10, Math.max(1, d));
  const D0 = g => clampD(w[4] - (g - 3) * w[5]);
  const retr = (t, S) => Math.pow(1 + F * t / S, DECAY);

  // grade: 1 wrong, 2 right but hard (needed a hint / slow), 3 right, 4 easy
  function review(card, grade, now = Date.now()) {
    const c = Object.assign({}, card);
    if (!c.s) {
      c.s = w[grade - 1]; c.d = D0(grade);
    } else {
      const t = Math.max(0, (now - c.last) / DAY);
      const R = retr(t, c.s);
      const d = c.d - w[6] * (grade - 3);
      c.d = clampD(w[7] * D0(3) + (1 - w[7]) * d);
      if (grade === 1) {
        c.s = Math.min(c.s, w[11] * Math.pow(c.d, -w[12]) * (Math.pow(c.s + 1, w[13]) - 1) * Math.exp(w[14] * (1 - R)));
      } else {
        const hard = grade === 2 ? w[15] : 1, easy = grade === 4 ? w[16] : 1;
        c.s = c.s * (Math.exp(w[8]) * (11 - c.d) * Math.pow(c.s, -w[9]) * (Math.exp(w[10] * (1 - R)) - 1) * hard * easy + 1);
      }
    }
    // Same-day re-asks shouldn't inflate stability: a first wrong answer comes back in ~10 minutes.
    const ivl = grade === 1 ? 10 / 1440 : Math.max(1, Math.round(c.s)); // days (target retention 90%)
    c.due = now + ivl * DAY;
    c.last = now;
    c.n = (c.n || 0) + 1;
    if (grade === 1) c.lapses = (c.lapses || 0) + 1;
    if (grade > 1) {
      const day = dayKey(now);
      c.days = (c.days || []).filter(x => x !== day).concat(day).slice(-5);
      c.ok = now; // last correct
      c.right = (c.right != null ? c.right : Math.max(0, (c.n || 1) - 1 - (c.lapses || 0))) + 1; // correct answers, ever
    }
    return c;
  }
  const R = (card, now = Date.now()) => card && card.s ? retr(Math.max(0, (now - card.last) / DAY), card.s) : 0;
  function dayKey(t = Date.now()) {
    const d = new Date(t);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // ---------- storage ----------
  const LS = 'man-places:v1';
  const CODE_KEY = 'man-places:sync-code';
  const blank = () => ({ players: [], current: null, updatedAt: 0 });
  let db;
  try { db = JSON.parse(localStorage.getItem(LS)) || blank(); } catch (e) { db = blank(); }
  const saveLocal = () => { try { localStorage.setItem(LS, JSON.stringify(db)); } catch (e) {} };

  function newPlayer(name, age) {
    return { id: 'p' + Math.random().toString(36).slice(2, 10), name, age, look: age < 13 ? 'kid' : 'adult',
      cards: {}, stars: {}, speed: {}, seen: {}, daily: null, updatedAt: Date.now(), created: Date.now(), history: [] };
  }

  // ---------- sync: one row for the family roster, one row per player ----------
  const CFG = window.PLACES_CONFIG || {};
  const sync = { code: '', status: 'off', error: '' };
  try { sync.code = localStorage.getItem(CODE_KEY) || ''; } catch (e) {}
  async function keyFor(suffix) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('man-places:' + sync.code + ':' + suffix));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  async function rpc(fn, body) {
    const res = await fetch(`${CFG.supabaseUrl}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: Object.assign({ apikey: CFG.supabaseKey, 'Content-Type': 'application/json' },
        CFG.supabaseKey.startsWith('sb_') ? {} : { Authorization: `Bearer ${CFG.supabaseKey}` }),
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`${fn} failed (${res.status})`);
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }
  // Which days each region was practiced on: player.days = { af: ['2026-12-28', …] }.
  function practiced(p, region, day = dayKey()) {
    if (!region) return;
    const all = p.days = p.days || {}, list = all[region] = all[region] || [];
    if (!list.includes(day)) { list.push(day); list.sort(); }
  }

  // Two iPads can both have played: merge card by card, keeping whichever was answered last.
  function mergePlayer(a, b) {
    if (!a) return b; if (!b) return a;
    const out = Object.assign({}, (a.updatedAt || 0) >= (b.updatedAt || 0) ? a : b);
    out.cards = Object.assign({}, a.cards);
    for (const k in b.cards) if (!out.cards[k] || (b.cards[k].last || 0) > (out.cards[k].last || 0)) out.cards[k] = b.cards[k];
    out.seen = Object.assign({}, b.seen, a.seen);
    for (const key of ['stars', 'speed']) {
      out[key] = Object.assign({}, a[key]);
      for (const k in b[key] || {}) if (!out[key][k] || (b[key][k].at || 0) > (out[key][k].at || 0)) out[key][k] = b[key][k];
    }
    out.zoo = Object.assign({}, b.zoo, a.zoo); // animal cards won on either device
    out.days = {};
    for (const d of [a.days, b.days]) for (const r in d || {}) out.days[r] = [...new Set([...(out.days[r] || []), ...d[r]])].sort();
    // Places mixed up: the newer record of each pair. Cold checks: every one, in order.
    out.mix = Object.assign({}, a.mix);
    for (const k in b.mix || {}) if (!out.mix[k] || (b.mix[k].at || 0) > (out.mix[k].at || 0)) out.mix[k] = b.mix[k];
    out.roundup = [a.roundup, b.roundup].filter(Boolean).sort().pop();
    out.cold = [...new Map([...(a.cold || []), ...(b.cold || [])].map(c => [c.at, c])).values()].sort((x, y) => x.at - y.at).slice(-24);
    out.arts = Object.assign({}, b.arts, a.arts); // artifacts won on either device
    // Shifting North America and The Persian Wars: everything met and won on either device (d is how version 194 kept it).
    for (const key of ['shift', 'persia']) if (a[key] || b[key]) {
      const A = a[key] || {}, B = b[key] || {}, d = out[key] = { d: {}, w: Object.assign({}, B.w, A.w), s: Object.assign({}, B.s, A.s) };
      for (const k of new Set([...Object.keys(A.d || {}), ...Object.keys(B.d || {})])) {
        const x = (A.d || {})[k] || {}, y = (B.d || {})[k] || {}, both = t => [...new Set([...(x[t] || []), ...(y[t] || [])])].sort();
        d.d[k] = { find: both('find'), name: both('name') };
      }
      // Review cards: whichever was answered last. None yet means version 194's days still have to be turned into cards.
      if (A.c || B.c) { d.c = Object.assign({}, A.c); for (const k in B.c || {}) if (!d.c[k] || (B.c[k].last || 0) > (d.c[k].last || 0)) d.c[k] = B.c[k]; }
    }
    out.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
    return out;
  }
  let pushing = Promise.resolve();
  function pushRemote(player) {
    if (!sync.code || !CFG.supabaseUrl) return;
    pushing = pushing.then(async () => {
      try {
        const roster = { players: db.players.map(p => ({ id: p.id, name: p.name, age: p.age, look: p.look, removed: p.removed })), updatedAt: db.updatedAt };
        await rpc('chalkboard_save', { p_key: await keyFor('roster'), p_data: roster });
        if (player) await rpc('chalkboard_save', { p_key: await keyFor(player.id), p_data: player });
        sync.status = 'ok'; sync.error = '';
      } catch (e) { sync.status = 'error'; sync.error = navigator.onLine === false ? 'offline' : String(e.message || e); }
    });
  }
  async function pullRemote() {
    if (!sync.code || !CFG.supabaseUrl) return;
    try {
      sync.status = 'syncing';
      const roster = await rpc('chalkboard_get', { p_key: await keyFor('roster') });
      if (roster && roster.players) {
        for (const rp of roster.players) {
          let lp = db.players.find(p => p.id === rp.id);
          if (!lp) { lp = Object.assign(newPlayer(rp.name, rp.age), { id: rp.id, look: rp.look, updatedAt: 0 }); db.players.push(lp); }
          if ((roster.updatedAt || 0) > (db.updatedAt || 0)) Object.assign(lp, { name: rp.name, age: rp.age, look: rp.look, removed: rp.removed });
        }
        db.updatedAt = Math.max(db.updatedAt || 0, roster.updatedAt || 0);
      }
      for (let i = 0; i < db.players.length; i++) {
        const remote = await rpc('chalkboard_get', { p_key: await keyFor(db.players[i].id) });
        if (remote) db.players[i] = Object.assign(mergePlayer(db.players[i], remote), { name: db.players[i].name, age: db.players[i].age, look: db.players[i].look, removed: db.players[i].removed });
      }
      saveLocal();
      sync.status = 'ok'; sync.error = '';
      for (const p of db.players) pushRemote(p);
    } catch (e) { sync.status = 'error'; sync.error = navigator.onLine === false ? 'offline' : String(e.message || e); }
  }
  function makeCode() {
    const a = 'abcdefghjkmnpqrstuvwxyz23456789';
    const r = crypto.getRandomValues(new Uint8Array(12));
    const s = [...r].map(x => a[x % a.length]).join('');
    return `${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8)}`;
  }
  async function startSync(code) {
    sync.code = code.trim().toLowerCase();
    try { localStorage.setItem(CODE_KEY, sync.code); } catch (e) {}
    await pullRemote();
  }
  function stopSync() { sync.code = ''; sync.status = 'off'; try { localStorage.removeItem(CODE_KEY); } catch (e) {} }

  function touch(player) {
    const now = Date.now();
    if (player) player.updatedAt = now;
    saveLocal();
    pushRemote(player);
  }
  function touchRoster() { db.updatedAt = Date.now(); saveLocal(); pushRemote(null); }

  // ---------- backup files ----------
  // Every player's progress and settings, in the same shape as the saved data. The family sync code is left out.
  const backup = () => ({ app: 'man-places', kind: 'backup', version: 1, savedAt: new Date().toISOString(), players: db.players, updatedAt: db.updatedAt });
  // The players in a backup file, or null if the file isn't one.
  function readBackup(text) {
    let f; try { f = JSON.parse(text); } catch (e) { return null; }
    if (!f || f.app !== 'man-places' || f.kind !== 'backup' || !Array.isArray(f.players)) return null;
    const obj = x => !!x && typeof x === 'object' && !Array.isArray(x);
    const players = f.players.filter(p => obj(p) && /^[\w-]+$/.test(p.id) && typeof p.name === 'string' && p.name);
    for (const p of players) {
      for (const k of ['cards', 'stars', 'speed', 'seen']) if (!obj(p[k])) p[k] = {};
      if (!Array.isArray(p.history)) p.history = [];
    }
    return players.length ? players : null;
  }
  // Settings come from the file. Progress is merged the way sync merges it, so answers given since the backup stay.
  async function restoreBackup(players) {
    if (sync.code) await pullRemote();
    const now = Date.now();
    for (const saved of players) {
      const i = db.players.findIndex(p => p.id === saved.id), here = db.players[i];
      const out = Object.assign({}, mergePlayer(here, saved));
      for (const k of ['name', 'age', 'look', 'level', 'roundSize', 'off', 'region']) out[k] = saved[k];
      out.removed = here ? !!(here.removed && saved.removed) : !!saved.removed; // never hides someone who is here
      if (here && (here.history || []).length > saved.history.length) out.history = here.history;
      else out.history = saved.history;
      out.updatedAt = now;
      if (here) db.players[i] = out; else db.players.push(out);
    }
    db.updatedAt = now;
    saveLocal();
    for (const p of db.players) pushRemote(p);
  }

  window.SRS = { review, practiced, backup, readBackup, restoreBackup, R, dayKey, DAY, db: () => db, saveLocal, newPlayer, touch, touchRoster, sync, startSync, stopSync, pullRemote, makeCode };
})();
