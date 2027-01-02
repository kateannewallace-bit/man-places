// Artifacts: grown-ups win a real historical object for each country (or people) and era they master.
// Each artifact in data/artifacts.js lists the history questions about its place and time (qs), or, for U.S. history,
// the era whose gold star wins it (star). Master them all and it is yours for good: player.arts[id] = { at }.
(function () {
  let C = null;
  const LIST = () => window.ARTIFACTS || [];
  const byId = id => LIST().find(a => a.id === id);
  const REG = [['eu', 'Europe'], ['as', 'Asia'], ['af', 'Africa'], ['oc', 'Australia and Oceania'], ['sa', 'South America and Antarctica'], ['na', 'North America'], ['world', 'Around the world']];
  const ERA = ['to 500 CE', '500–1449', '1450–1799', '1800–1945', '1946 to today'];
  const arts = p => (p.arts = p.arts || {});
  const has = (p, id) => !!(p && p.arts && p.arts[id]);
  const count = p => LIST().filter(a => has(p, a.id)).length;
  const total = () => LIST().length;
  const wikiUrl = t => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_')).replace(/%2F/g, '/');

  // Won when every one of its questions is mastered (or its era's gold star is won). Grown-ups only.
  function check(p) {
    if (!p || !C || C.kid() || !window.HistWorld) return [];
    const won = [];
    for (const a of LIST()) {
      if (has(p, a.id)) continue;
      const ok = a.star ? !!(p.stars && p.stars[a.star]) : a.qs.length && a.qs.every(q => HistWorld.mastered(p, q));
      if (ok) { arts(p)[a.id] = { at: Date.now() }; won.push(a.id); }
    }
    if (won.length) SRS.touch(p);
    return won;
  }

  function figure(a, big) {
    return `<figure class="art${big ? ' big' : ''}"><img src="${C.esc(a.img)}" alt="${C.esc(a.name)}" loading="lazy"><figcaption>${C.esc(a.name)}</figcaption></figure>`;
  }
  const credit = a => `<p class="fine art-credit">Photo: ${C.esc(a.by)} · ${C.esc(a.lic)} · <a href="${C.esc(a.file)}" target="_blank" rel="noopener">Wikimedia Commons</a></p>`;
  function sources(a) {
    const s = a.src || [];
    return s.length ? `<p class="fine src">Source${s.length > 1 ? 's' : ''}: ${s.map(t => `<a href="${wikiUrl(t)}" target="_blank" rel="noopener">Wikipedia, “${C.esc(t)}”</a>`).join(' · ')}</p>` : '';
  }
  const placeEra = a => `${a.place}, ${a.star ? a.eraName : ERA[a.era]}`;
  function card(a) {
    return `<article class="card art-card">${figure(a, true)}
      <p class="sub">${C.esc(a.when)} · ${C.esc(a.where)}</p>
      <p>${C.esc(a.note)}</p>
      ${a.museum ? `<p class="art-museum">${C.esc(a.museum)}</p>` : ''}
      <p class="fine">For ${C.esc(placeEra(a))}</p>
      ${credit(a)}${sources(a)}</article>`;
  }
  // The end of a round: any artifact just won.
  function wonHTML(ids) {
    const got = (ids || []).map(byId).filter(Boolean);
    if (!got.length) return '';
    return got.map(a => `<div class="newart"><p class="eyebrow">New artifact for your collection</p>${card(a)}</div>`).join('')
      + `<button class="btn" data-artifacts type="button">See your collection</button>`;
  }

  function render() {
    const p = C.player();
    C.setScreen('artifacts');
    C.map.clearMarks();
    const tile = a => has(p, a.id)
      ? `<button class="zc have art-tile" data-id="${a.id}" aria-label="${C.esc(a.name)}. Tap to read about it.">${figure(a)}</button>`
      : `<div class="zc"><div class="q">?</div><span>${C.esc(placeEra(a))}</span></div>`;
    const groups = REG.map(([r, name]) => [name, LIST().filter(a => a.reg === r).sort((x, y) => x.era - y.era)]).filter(g => g[1].length);
    C.show(`
      <div class="crumbs"><button class="link" id="a-home">‹ Home</button></div>
      <h1 class="screen-title">Artifacts</h1>
      <p class="fine">Master the history questions about a country in one era to win a real object from that time and place. Once won, it stays yours. ${count(p)} of ${total()} so far.</p>
      ${window.Shift ? `<button class="btn" id="a-shift" type="button">Shifting North America has its own objects: ${Shift.won(p)} won</button>${p.look === 'kid' ? '' : `<button class="btn" id="a-persia" type="button">The Persian Wars has its own objects: ${Persia.won(p)} won</button>`}` : ''}
      <div id="a-open"></div>
      ${groups.map(([name, list]) => `<h2 class="zh">${C.esc(name)}</h2><div class="zoo arts">${list.map(tile).join('')}</div>`).join('')}`);
    document.getElementById('a-home').onclick = C.home;
    if (window.Shift) { document.getElementById('a-shift').onclick = () => Shift.open(true); const b = document.getElementById('a-persia'); if (b) b.onclick = () => Persia.open(true); }
    C.panel().querySelectorAll('.art-tile').forEach(b => b.onclick = () => {
      const box = document.getElementById('a-open');
      box.innerHTML = `${card(byId(b.dataset.id))}<button class="btn" id="a-close" type="button">Close</button>`;
      document.getElementById('a-close').onclick = () => { box.innerHTML = ''; };
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  window.Artifacts = { init: c => { C = c; }, render, check, wonHTML, count, total, has };
})();
