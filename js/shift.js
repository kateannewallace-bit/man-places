// Spotlight: Shifting North America. Eleven maps, 1607 to 1867: who held what, towns as they appear, and stars for memorable events.
// A full-screen page of its own, kept apart from the modern maps. Its data (data/shift-na.js, written by man-places-factcheck/colonial/togame.py)
// loads the first time it is opened. Progress is player.shift; objects are won by finding and naming a place right on three different days.
(function () {
  let C = null, Y, ART, CH, COL, D, S, root = null, yr = 1607, view = 0, k = 1, q = null, sel = null, ring = null, loading = null;
  const V = (document.currentScript.src.match(/\?.*$/) || [''])[0], NS = 'http://www.w3.org/2000/svg', $ = i => document.getElementById('sna-' + i);
  const esc = s => C.esc(s);
  const load = () => window.SHIFT_NA ? Promise.resolve() : loading = loading || new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = 'data/shift-na.js' + V; s.onload = ok; s.onerror = () => { loading = null; s.remove(); no(); }; document.head.appendChild(s);
  });
  function build() {
    const N = window.SHIFT_NA, g = window.GEOS.na, land = Object.values(g.f).filter(f => f.k === 'country').map(f => f.d).join('');
    if (!Y) { Y = N.years; for (const y in Y) for (const z of Y[y].z) z.d = z.d.map(i => N.shapes[i]); ART = N.art; CH = N.ch; COL = N.col; }
    root = document.createElement('div'); root.id = 'shift';
    root.innerHTML = `<div id="sna-map"><svg id="sna-s" role="img" aria-label="Map of North America"><defs><g id="sna-pats"></g><clipPath id="sna-c"><path d="${land}"/></clipPath></defs>
<path id="sna-l1" d="${g.context}${land}" fill="#f3eddf" stroke="#a89b84"/><path id="sna-l2" d="${g.context}${land}" fill="#f3eddf" stroke="#f3eddf"/><g id="sna-zones" clip-path="url(#sna-c)"></g><path id="sna-lk" d="${g.lakes}" fill="#c3d6e2" stroke="#8fa9b8" style="pointer-events:none"/><g id="sna-hl" clip-path="url(#sna-c)" style="pointer-events:none"></g><g id="sna-towns"></g><g id="sna-lab"></g></svg>
<div class="views" id="sna-vw"></div></div><div id="sna-side" aria-live="polite"></div>`;
    document.body.appendChild(root); S = $('s'); S.onclick = tap;
    for(const p in COL)if(Array.isArray(COL[p])){const e=el('pattern',{id:'sna-p-'+p,width:4,height:4,patternUnits:'userSpaceOnUse'},$('pats'));COL[p].forEach((c,i,a)=>el('rect',{x:i*4/a.length,width:4/a.length,height:4,fill:c},e))}
  }
  // Opens on the map the player last looked at; shelf = true opens the objects instead.
  function open(toShelf) {
    return load().then(() => {
      if (root) return;
      C.setScreen('shift'); build(); setY(Y[C.player().shiftYear] ? C.player().shiftYear : 1607); window.addEventListener('resize', draw);
      toShelf ? shelf() : home();
    }, () => alert('The history maps couldn’t load. Connect to the internet and try again.'));
  }
  function close() { if (!root) return; window.removeEventListener('resize', draw); root.remove(); root = null; q = null; C.home(); }

  const setY=y=>{yr=+y;D=Y[y];view=0;sel=null;ring=null};
  const Zs=()=>D.z.filter(z=>!z.x),by=n=>[...Zs(),...D.t].find(a=>a.n===n),el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const i in a)e.setAttribute(i,a[i]);p&&p.appendChild(e);return e};
  // Land claimed by more than one power has a list of colors, and is drawn in stripes.
  const fillOf=p=>Array.isArray(COL[p])?`url(#sna-p-${p})`:COL[p];
  const the=n=>/^(Haudenosaunee|Cherokee|Creek|Comanche|Choctaw|Lakota|Thirteen Colonies|Ohio Country|New Hampshire Grants|Indian Reserve|United States|Old Northwest|Natchez Strip|Louisiana Purchase|Pacific Northwest|First .*|Oregon Country|Seminole|Republic of Texas|Mexican Cession|Dominican Republic|Province of Canada|Unorganized Territory|.* Territory)$/.test(n)?'the ':'';
  function draw(){const r=S.getBoundingClientRect(),v=D.v[view][1];S.setAttribute('viewBox',v.join(' '));k=Math.min(r.width/v[2],r.height/v[3])||1;
   const ph=r.width<560;$('vw').innerHTML='';D.v.forEach((x,i)=>{const b=document.createElement('button');b.textContent=x[0];b.setAttribute('aria-pressed',view===i);b.onclick=()=>{view=i;draw()};$('vw').appendChild(b)});S.querySelectorAll('pattern').forEach(p=>p.setAttribute('patternTransform','rotate(45) scale('+3/k+')'));
   $('l1').setAttribute('stroke-width',1.6/k);$('l2').setAttribute('stroke-width',.5/k);$('lk').setAttribute('stroke-width',.4/k);
   for(const g of['zones','towns','lab','hl'])$(g).innerHTML='';
   for(const z of D.z)for(const d of z.d)el('path',{d,fill:z.x&&!z.b?'#f3eddf':fillOf(z.p),stroke:z.x&&!z.b?'none':z.ns?COL[z.p]:'#7c6a55','stroke-width':1.1/k,'stroke-dasharray':z.p==='native'?4/k+' '+3/k:'none'},$('zones'));
   const names=!q||(q.done&&q.t!=='yr')||q.t==='who',show=a=>a.v.includes(view);
   if(sel){const a=by(sel),c=q&&!q.done&&q.t==='name'?'#8e3b26':'#3c6b3a';if(a.d)for(const d of a.d)el('path',{d,fill:c,'fill-opacity':.3,stroke:c,'stroke-width':4/k},$('hl'));}
   for(const t of D.t){const on=sel===t.n;if(!show(t)&&!on)continue;const fill=on?'#8e3b26':t.e?'#1f5f7a':t.w?'#f2b632':'#2c2620';if(t.e){const R=(on?11:8)/k,pt=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?R*.45:R;pt.push((t.x+q*Math.cos(a)).toFixed(2)+','+(t.y+q*Math.sin(a)).toFixed(2))}el('polygon',{points:pt.join(' '),fill,stroke:'#faf5ea','stroke-width':1.3/k},$('towns'))}else el('circle',{cx:t.x,cy:t.y,r:(on?7:t.w?5.5:4.2)/k,fill,stroke:t.w&&!on?'#2c2620':'#faf5ea','stroke-width':1.5/k},$('towns'));
    if(names){const e=el('text',{class:'tn',x:t.x+(t.left?-1:1)*(t.e?on?14:11:8)/k,y:t.y+(4+(t.dy||0))/k,'font-size':(ph?11:12.5)/k,'stroke-width':3/k,'text-anchor':t.left?'end':'start'},$('lab'));e.textContent=t.s||t.n}}
   if(ring)el('circle',{cx:ring[0],cy:ring[1],r:13/k,fill:'none',stroke:'#8e3b26','stroke-width':4/k},$('lab'));
   if(names)for(const z of Zs())if(show(z)||sel===z.n){const f=(z.s?ph?9.5:13:ph?13:18)/k,L=(z.s||z.n).split('|'),e=el('text',{class:'zn',x:z.l[0],y:z.l[1],'font-size':f,'stroke-width':3.5/k},$('lab'));L.forEach((t,i)=>{el('tspan',{x:z.l[0],dy:i?f:0},e).textContent=t})}
   const kept=[],sn=sel&&(by(sel).s||sel).replace('|','');for(const e of [...$('lab').querySelectorAll('text')].sort((a,b)=>(b.textContent===sn)-(a.textContent===sn)||(b.classList.contains('zn')-a.classList.contains('zn')))){const b=e.getBBox(),p=1/k;if(kept.some(c=>b.x+p<c.x+c.width&&c.x+p<b.x+b.width&&b.y+p*2<c.y+c.height&&c.y+p*2<b.y+b.height))e.remove();else kept.push(b)}}
  function hit(e,kind,ev){const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(S.getScreenCTM().inverse());let b=null,bd=22/k;
   if(kind!=='zone')for(const t of D.t){if(!t.v.includes(view)||(kind==='town'&&!t.e!==!ev))continue;const d=Math.hypot(t.x-p.x,t.y-p.y);if(d<bd){bd=d;b=t}}if(b||kind==='town')return b;
   const ps=[...$('zones').children];let i=0;const own=D.z.flatMap(z=>z.d.map(()=>z));for(i=ps.length-1;i>=0;i--)if(ps[i].isPointInFill(p))return own[i].b&&!q?own[i]:own[i].x?'land':own[i];
   if(!$('l1').isPointInFill(p))return 'sea';return 'land'}
  function card(n){const f=D.f[n];return`<h2>${esc(n)}</h2><p class="kind">${f.k}${(by(n)||{}).w?` · new since ${Object.keys(Y).filter(y=>y<yr).pop()}`:''}</p><p class="hook">${f.h}</p><ul>${f.x.map(x=>`<li>${x}</li>`).join('')}</ul><p class="src">Sources: ${f.s.map(s=>`<a target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/${encodeURIComponent(s.replace(/ /g,'_'))}">Wikipedia, “${esc(s)}”</a>`).join(' · ')}</p>`}
  const T={spain:'Spain',france:'France',england:'Britain',netherlands:'Dutch Republic',sweden:'Sweden',native:'Native nations',disputed:'Claimed by France and Britain',claimfs:'Claimed by France and Spain',disputed2:'Claimed by two colonies',usa:'United States',usanew:'New U.S. states and land',oldnw:'U.S. land, not yet states',vermont:'Vermont, on its own',usspain:'Claimed by the United States and Spain',several:'Claimed by several countries',usuk:'Shared by the United States and Britain',russia:'Russia',haiti:'Haiti',mexico:'Mexico',centralam:'Central America',texas:'Republic of Texas',indianterr:'Indian Territory',domrep:'Dominican Republic',canada:'Canada'};
  function home(m){q=null;sel=null;ring=null;draw();const ks=[...new Set(Zs().map(z=>z.p))];$('side').innerHTML=`<button class="link" id="sna-home">‹ Home</button><p class="kind">Shifting North America</p><h1>${yr}</h1><p class="fine">${yearDone(yr)} of ${places(yr).length} places learned</p><div class="row">${Object.keys(Y).map(y=>`<button data-y="${y}" aria-pressed="${+y===yr}">${y}</button>`).join('')}</div><p>${m||D.i}</p><div class="row"><button class="p" id="sna-go">Test me on ${yr}</button>${C.kid()?'':`<button id="sna-arts">Artifacts: ${ART.filter(a=>G.w[a.id]).length} of ${ART.length}</button><button id="sna-mixy">Mix all the years</button>`}${pair()&&!C.kid()?`<button id="sna-chg">${pair().join(' to ')}: what changed?</button>`:''}</div><p class="fine key">${ks.map(c=>`<span><i style="background:${Array.isArray(COL[c])?`linear-gradient(135deg,${COL[c].map((x,i,a)=>`${x} ${i*100/a.length}% ${(i+1)*100/a.length}%`).join(',')})`:COL[c]}"></i>${c==='england'&&yr<1707?'England':T[c]}</span>`).join('')}<span><i style="background:#f3eddf"></i>Other Native lands</span>${D.t.some(t=>t.w)?`<span><i style="background:#f2b632;border-radius:9px;width:12px"></i>New town since ${Object.keys(Y).filter(y=>y<yr).pop()}</span>`:''}</p><p class="fine">${D.e}</p>`;$('go').onclick=start;if($('chg'))$('chg').onclick=change;if($('mixy')){$('mixy').onclick=mixYears;$('arts').onclick=()=>shelf()}$('home').onclick=close;$('side').scrollTop=0;$('side').querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{setY(+b.dataset.y);C.player().shiftYear=yr;SRS.saveLocal();home()})}
  function pick(n){sel=n;draw();$('side').innerHTML=card(n)+prog(n)+'<div class="row"><button class="p" id="sna-go">Test me</button><button id="sna-bk">Back</button></div>';$('go').onclick=start;$('bk').onclick=()=>home();$('side').scrollTop=0}
  // Progress: which days each place was found and named right. Three days, with both kinds of question, wins it (and its object, if it has one).
  // Kept with the player (player.shift), so it syncs and backs up: d = days right for each 'year|place', w = objects won.
  const NEED=3,G={get d(){return mine().d},get w(){return mine().w}};
  const mine=()=>{const p=C.player();p.shift=p.shift||{d:{},w:{}};return p.shift};
  const save=()=>{SRS.practiced(C.player(),'shift');SRS.touch(C.player())},today=()=>SRS.dayKey();
  const rec=(y,n)=>G.d[y+'|'+n]||{find:[],name:[]},daysOf=(y,n)=>new Set([...rec(y,n).find,...rec(y,n).name]).size;
  const learned=(y,n)=>{const c=rec(y,n);return daysOf(y,n)>=NEED&&c.find.length>0&&c.name.length>0};
  const places=y=>[...Y[y].z.filter(z=>!z.x),...Y[y].t].map(a=>a.n),yearDone=y=>places(y).filter(n=>learned(y,n)).length;
  function credit(y,n,t){const c=G.d[y+'|'+n]=rec(y,n),d=today();if(!c[t].includes(d))c[t]=c[t].concat(d).slice(-5);const won=[];for(const a of ART)if(!C.kid()&&!G.w[a.id]&&(a.place?a.years.some(v=>learned(v,a.place[v])):yearDone(a.years[0])===places(a.years[0]).length)){G.w[a.id]=d;if((window.ARTIFACTS||[]).some(x=>x.id===a.id)){const p=C.player();p.arts=p.arts||{};p.arts[a.id]=p.arts[a.id]||{at:Date.now()}}won.push(a)}save();return won}
  const artCard=a=>`<div class="art"><img src="${a.img}" alt="${esc(a.name)}" loading="lazy"><h2>${esc(a.name)}</h2><p class="kind">${esc(a.when)} · ${esc(a.where)}</p><p>${esc(a.note)}</p>${a.museum?`<p class="fine">${esc(a.museum)}</p>`:''}<p class="fine">Photo: ${esc(a.by)} · ${esc(a.lic)} · <a href="${a.file}" target="_blank" rel="noopener">Wikimedia Commons</a></p><p class="fine">Source: ${(a.src||[]).map(t=>`<a target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/${encodeURIComponent(t.replace(/ /g,'_'))}">Wikipedia, “${esc(t)}”</a>`).join(' · ')}</p></div>`;
  const artOf=(y,n)=>!C.kid()&&ART.find(a=>a.place&&a.place[y]===n);
  function prog(n){const a=artOf(yr,n),d=daysOf(yr,n),c=rec(yr,n);if(a&&G.w[a.id])return'<p class="fine">You won this:</p>'+artCard(a);if(learned(yr,n))return'<p class="fine">Learned.</p>';const miss=d>=NEED?(c.find.length?' Now name it once.':' Now find it once.'):'';return`<p class="fine">${a?'<b>There is an object to win here.</b> ':''}Right on ${Math.min(d,NEED)} of ${NEED} days.${miss}</p>`}
  function shelf(){q=null;sel=null;ring=null;draw();$('side').innerHTML=`<h1>Artifacts</h1><p>Find and name a place correctly on ${NEED} different days to win its object. Learn every place on a year’s map to win that year’s prize. What you win stays yours.</p>${ART.map(a=>G.w[a.id]?artCard(a):`<div class="slot"><b>?</b><span>${a.place?`${esc(a.place[a.years[0]])}, ${a.years[0]}<br>Right on ${Math.min(NEED,Math.max(...a.years.map(y=>daysOf(y,a.place[y]))))} of ${NEED} days`:`The whole ${a.years[0]} map<br>${yearDone(a.years[0])} of ${places(a.years[0]).length} places learned`}</span></div>`).join('')}<div class="row"><button id="sna-bk">Back</button></div>`;$('bk').onclick=()=>home();$('side').scrollTop=0}
  const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
  let R;const last=a=>a.v[a.v.length-1];
  // Least-learned places come first; places already right today wait.
  const rank=(y,l)=>sh(l).sort((a,b)=>{const f=x=>{const c=rec(y,x.n),d=today();return daysOf(y,x.n)+(c.find.includes(d)||c.name.includes(d)?10:0)};return f(a)-f(b)});
  const kindFor=(y,n)=>{const c=rec(y,n);return c.find.length===c.name.length?Math.random()<.5?'find':'name':c.find.length<c.name.length?'find':'name'};
  function start(){const f=(l,n)=>rank(yr,l).slice(0,n).map(a=>[a.n,kindFor(yr,a.n)]);R={y:yr,i:0,ok:0,miss:[],l:sh([...f(Zs(),11),...f(D.t.filter(x=>!x.e),6),...f(D.t.filter(x=>x.e),4)])};ask()}
  function mixYears(){const l=[],ys=Object.keys(Y).map(Number),per=Math.max(3,Math.ceil(18/ys.length));for(const y of ys){const d=Y[y],f=(a,t)=>a.map(x=>[x.n,t,y]),z=sh(d.z.filter(x=>!x.x)),t=sh(d.t.filter(x=>!x.e)),v=sh(d.t.filter(x=>x.e));l.push(...f(z.slice(0,1),'find'),...sh([...f(z.slice(1,2),'find'),...f(z.slice(2,3),'name'),...f(t.slice(0,1),'find'),...f(t.slice(1,2),'name'),...f(v.slice(0,1),'find')]).slice(0,per-1))}R={m:1,i:0,ok:0,miss:[],l:sh(l)};ask()}
  // What changed since the map before this one (or, on a map with nothing before it, by the next one).
  const pair=()=>{const c=CH.find(c=>c.t===yr)||CH.find(c=>c.f===yr);return c&&[c.f,c.t]};
  function change(){const[f,t]=pair(),ys=sh(Object.keys(Y).map(Number).filter(y=>y!==yr));R={c:1,t,i:0,ok:0,miss:[],l:[...sh(CH.filter(c=>c.t===t)).map(c=>[c,'who']),...ys.slice(0,2).map(y=>[y,'yr'])]};ask()}
  function opts(o,f){$('side').querySelector('.ch').innerHTML=o.map((x,i)=>`<button data-i="${i}">${esc(String(x))}</button>`).join('');$('side').querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>f(o[b.dataset.i]))}
  function askC(c,t){const top=`<p class="fine">Question ${R.i+1} of ${R.l.length}</p>`,stop=()=>{$('side').insertAdjacentHTML('beforeend','<div class="row"><button id="sna-bk">Stop</button></div>');$('bk').onclick=()=>home()};
   const done=(ok,h,name)=>{q.done=1;ok?R.ok++:R.miss.push(name);draw();$('side').innerHTML=`<p class="${ok?'ok':'no'}">${ok?'Right.':'Not quite.'}</p>${h}<div class="row"><button class="p" id="sna-nx">Next</button></div>`;$('nx').onclick=()=>{R.i++;ask()}};
   if(t==='who'){setY(c.f);q={t,done:0};ring=c.p;view=c.v;draw();$('side').innerHTML=top+`<h1>This is ${esc(c.n)} in ${c.f}.</h1><p class="hook">Who had it in ${c.t}?</p><div class="ch"></div>`;opts(c.o,x=>{const v=view;setY(c.t);ring=c.p;view=v;done(x===c.a,`<h2>${esc(c.n)}: ${c.a}</h2><p>${c.w}</p><p class="fine">The map now shows ${c.t}.</p>`,c.n)})}
   else{setY(c);q={t,done:0};draw();$('side').innerHTML=top+'<h1>Which year is this map?</h1><div class="ch"></div>';opts((()=>{const a=Object.keys(Y).map(Number);return[c,...sh(a.filter(y=>y!==c)).slice(0,3)].sort((x,y)=>x-y)})(),x=>done(x===c,`<h2>${c}</h2><p>${D.w}</p>`,'the '+c+' map'))}
   stop()}
  function ask(){if(R.i>=R.l.length){const m=[...new Set(R.miss)];if(R.c)setY(R.t);return home(`<b>${R.ok} of ${R.l.length} right.</b>${m.length?' Read these again: '+m.join(', ')+'.':R.c?' You know what changed.':R.m?' You can keep all the years straight.':` You know ${yr}.`}`)}
   const[n,t,y]=R.l[R.i];if(R.c)return askC(n,t);if(y)setY(y);const a=by(n);q={t,n,done:0};view=last(a);sel=t==='name'?n:null;draw();const top=`<p class="fine">Question ${R.i+1} of ${R.l.length}${R.m?` · The map shows ${yr}`:''}</p>`;
   if(t==='find')$('side').innerHTML=top+(a.e?`<h1>Where did it happen?</h1><p class="hook">${D.f[n].q}</p><p>Tap the star.</p>`:`<h1>Find ${the(n)}${esc(n)}</h1><p>${a.d?'Tap it on the map.':'Tap its dot.'}</p>`);
   else{const o=sh([a,...sh((a.d?Zs():D.t.filter(x=>!x.e===!a.e)).filter(x=>x!==a)).sort((x,y)=>(y.v[y.v.length-1]===a.v[a.v.length-1])-(x.v[x.v.length-1]===a.v[a.v.length-1])).slice(0,C.kid()?1:3)]);$('side').innerHTML=top+`<h1>${a.d?'Who held this land?':a.e?'What happened here?':'Which town is this?'}</h1><div class="ch">${o.map(x=>`<button data-n="${esc(x.n)}">${esc(x.n)}</button>`).join('')}</div>`;$('side').querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>end(b.dataset.n===n,b.dataset.n))}
   $('side').insertAdjacentHTML('beforeend','<div class="row"><button id="sna-bk">Stop</button></div>');$('bk').onclick=()=>home()}
  function end(ok,got){const won=ok?credit(yr,q.n,q.t):[];q.done=1;sel=q.n;ok?R.ok++:R.miss.push(q.n+(R.m?` (${yr})`:''));draw();$('side').innerHTML=`<p class="${ok?'ok':'no'}">${ok?'Right.':`${q.t==='find'?'That’s':'Not'} ${the(got)}${esc(got)}. ${q.t==='find'?'The right place is marked.':''}`}</p>${won.map(a=>`<p class="ok">${a.place?'You won an object!':'You finished the whole map!'}</p>`+artCard(a)).join('')}${card(q.n)}${won.length?'':prog(q.n)}<div class="row"><button class="p" id="sna-nx">Next</button></div>`;$('nx').onclick=()=>{R.i++;ask()};$('side').scrollTop=0}
  const tap=e=>{if(q){if(q.done||q.t!=='find')return;const a=by(q.n),h=hit(e,a.d?'zone':'town',a.e);if(!h||h==='sea'||h==='land')return;return end(h===a,h.n)}
   const h=hit(e);if(h==='land'){sel=null;draw();$('side').innerHTML=`<h2>Native land</h2><p>Native nations lived here, and no colony had settled it in ${yr}.</p><div class="row"><button id="sna-bk">Back</button></div>`;$('bk').onclick=()=>home()}else if(h&&h.b){sel=null;draw();$('side').innerHTML=`<h2>${esc(h.b)}</h2><p>${esc(h.t)}</p><p class="fine">You won’t be tested on this one.</p><div class="row"><button id="sna-bk">Back</button></div>`;$('bk').onclick=()=>home()}else if(h&&h!=='sea')pick(h.n)};

  window.Shift = { init: c => { C = c; }, open, won: p => Object.keys((p.shift || {}).w || {}).length };
})();
