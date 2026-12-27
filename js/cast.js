// The cast on screen: Doug (who's playing), the Duke (grown-up celebrations), Guillaume (letters to Mapotaur).
// Their lines live in voices.md, which Katie edits. " / " starts a new speech bubble; " >> " starts Mapotaur's reply.
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const V = { duke: ['Well now. That is a thing done properly.'], doug: ['Oh / Hi'], guillaume: [] };
  let ready = null;
  function load() {
    if (ready) return ready;
    ready = fetch('voices.md', { cache: 'no-cache' }).then(r => r.ok ? r.text() : '').then(md => {
      if (!md) return;
      for (const sec of md.split(/\n## /).slice(1)) {
        const head = sec.split('\n')[0].toLowerCase();
        const key = head.startsWith('the duke') ? 'duke' : head.startsWith('doug') ? 'doug' : head.startsWith('guillaume') ? 'guillaume' : null;
        if (!key) continue;
        const lines = sec.split('\n').filter(l => l.startsWith('- ')).map(l => l.slice(2).trim()).filter(Boolean);
        if (lines.length) V[key] = lines;
      }
    }).catch(() => {});
    return ready;
  }
  // Go through each character's lines in a shuffled order, so nothing repeats until all have been used.
  const KEY = 'man-places:voices-order';
  function next(who) {
    let st = {};
    try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
    const n = V[who].length;
    let q = (st[who] || []).filter(i => i < n);
    if (!q.length) {
      q = [...Array(n).keys()];
      for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; }
    }
    const i = q.shift();
    st[who] = q; localStorage.setItem(KEY, JSON.stringify(st));
    return V[who][i];
  }
  // Speech bubbles appear one beat at a time; a longer beat earns a longer pause before the next.
  function play(box, text, cls = '') {
    clearTimeout(box._t);
    box.innerHTML = '';
    const beats = text.split(/\s+\/\s+/);
    let i = 0;
    const step = () => {
      const b = document.createElement('p');
      b.className = 'bubble ' + cls;
      b.textContent = beats[i];
      box.appendChild(b);
      const wait = Math.min(2600, 800 + beats[i].length * 30);
      i++;
      if (i < beats.length) box._t = setTimeout(step, wait);
    };
    step();
  }

  // Doug: lies on the who's-playing screen and says something when tapped.
  function dougHTML() {
    return `<div class="cast doug"><button class="cast-art" id="doug" aria-label="Doug, a cat lying on a map. Tap him.">${CAST.cat}</button><div class="bubbles" id="doug-says"></div></div>`;
  }
  function bindDoug(root) {
    const b = root.querySelector('#doug'), box = root.querySelector('#doug-says');
    if (!b) return;
    b.onclick = () => load().then(() => play(box, next('doug'), 'doug-b'));
  }

  // The Duke: arrives when a grown-up earns a gold star, a speed run, or keeps a star for 3 months.
  function dukeHTML(what) {
    return `<div class="cast duke"><div class="cast-art">${CAST.duke}</div><div><p class="star-won">${what}</p><div class="bubbles" id="duke-says"></div></div></div>`;
  }
  function startDuke(root) {
    const box = root.querySelector('#duke-says');
    if (box) load().then(() => play(box, next('duke'), 'duke-b'));
  }

  // Guillaume: now and then a letter waits at the end of a kid's round, with Mapotaur's reply if there is one.
  function letter() {
    if (!V.guillaume.length) return '';
    const [text, reply] = next('guillaume').split(/\s+>>\s+/);
    return `<div class="letter"><div class="cast-art small">${CAST.guillaume}</div>
      <div class="paper"><p class="eyebrow">A letter for Mapotaur</p><p>${esc(text)}</p>${reply ? `<p class="reply"><b>Mapotaur writes back:</b> ${esc(reply)}</p>` : ''}</div></div>`;
  }

  window.Cast = { load, dougHTML, bindDoug, dukeHTML, startDuke, letter, hasLetters: () => V.guillaume.length > 0 };
  load();
})();
