{
const $=i=>document.getElementById(i),KEY='the-wolf-among-us-fortschritt-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const ort=id=>ORTE.find(o=>o.id===id),fabel=id=>FABELN.find(f=>f.i===id),wahl=id=>WAHL.find(w=>w.i===id),wo=w=>ORTE.find(o=>o.d?.includes(w.i));

// Stationen
const fabelzeile=f=>ck('s:'+f.i,`<b>${f.n}</b>${f.v?' <em>verpassbar</em>':''}<small>${f.h}</small>`);
const kampf=k=>`<dl class="kampf"><div><dt>Gegner</dt><dd>${k.k}</dd></div><div><dt>Taktik</dt><dd>${k.t}</dd></div><div><dt>Ausgang</dt><dd>${k.a}</dd></div></dl>`;
const frage=w=>`<fieldset class="frage"><legend>${w.q}</legend>${w.a.map(a=>`<button type="button" data-w="${w.i}-${a[0]}" aria-pressed="false"><b>${a[1]}</b>${w.e===a[0]?'<em>Empfohlen</em>':''}<small>${a[2]}</small></button>`).join('')}</fieldset>`;
let ep=0;
$('orte').innerHTML=ORTE.map((o,i)=>{let k='';if(o.e!==ep){ep=o.e;k=`<header class="episode" id="episode${ep}"><p>Episode ${ep}</p><h2>${EPISODEN[ep][0]}</h2><p>${EPISODEN[ep][1]}</p></header>`}
 const ex=EXTRAS.filter(x=>x[3]===o.id);
 return`${k}<article class="ort" id="${o.id}"><h3>${i+1}. ${o.n}</h3>${o.w?`<p class="warn"><b>Nicht verpassen</b> ${o.w}</p>`:''}<div class="inhalt"><div><ol>${o.s.map(s=>`<li>${s}</li>`).join('')}</ol>${o.t?`<p class="tipp">${o.t}</p>`:''}</div>${o.g?`<figure>${G[o.g]()}</figure>`:''}</div>${o.b?`<h4>Kampf: ${KAEMPFE[o.b].n}</h4>${kampf(KAEMPFE[o.b])}`:''}<ul class="rueckblick" data-r="${o.id}" hidden></ul>${(o.d||[]).map(d=>frage(wahl(d))).join('')}${o.f||ex.length?`<h4>Buch der Fabeln</h4><div class="faecher">${(o.f||[]).map(f=>fabelzeile(fabel(f))).join('')}${ex.map(x=>ck('s:'+x[0],`<b>${x[1]}</b> <em>Erfolg, nur Remastered</em><small>${x[2]}</small>`)).join('')}</div>`:''}<div class="erledigt">${ck('o:'+o.id,'Erledigt')}</div></article>`}).join('');
$('z-rueck').innerHTML=G.rueck();

// Sammelliste, Kämpfe, Quellen
const wegvon=id=>ORTE.find(o=>o.f?.includes(id)).id;
$('fabelliste').innerHTML=Object.entries(EPISODEN).map(([e,[n]])=>{const l=ORTE.filter(o=>o.e==e).flatMap(o=>o.f||[]).map(fabel);return`<details open><summary><b>${e}. ${n}</b><span data-z="${e}"></span></summary><div class="faecher">${l.map(f=>`<div class="fach${f.v?' v':''}">${fabelzeile(f)}<a href="#${wegvon(f.i)}" aria-label="Zur Station von ${f.n}">Ort</a></div>`).join('')}</div></details>`}).join('')+`<details open><summary><b>Neue Erfolge, nur Remastered</b><span data-z="x"></span></summary><div class="faecher">${EXTRAS.map(x=>`<div class="fach v">${ck('s:'+x[0],`<b>${x[1]}</b><small>${x[2]}</small>`)}<a href="#${x[3]}" aria-label="Zur Station von ${x[1]}">Ort</a></div>`).join('')}</div></details>`;
$('nurv').addEventListener('change',e=>$('fabelliste').classList.toggle('nurv',e.target.checked));
$('kampfliste').innerHTML=Object.values(KAEMPFE).map(k=>`<div class="gegner"><h3><a href="#${k.o}">${k.n}</a></h3><p class="klein">Episode ${ort(k.o).e}, ${ort(k.o).n}</p>${kampf(k)}</div>`).join('');
$('qliste').innerHTML=QUELLEN.map(q=>`<li><a href="${q[1]}" rel="noopener">${q[0]}</a><small>${q[2]}</small></li>`).join('');
$('uliste').innerHTML=UNSICHER.map(u=>`<li>${u}</li>`).join('');

// Fallakte
const gewaehlt=w=>w.a.find(a=>P[`w:${w.i}-${a[0]}`]);
function akte(){
 const g=WAHL.map(w=>[w,gewaehlt(w)]),spaeter=g.filter(([,a])=>a?.[3]);
 document.querySelectorAll('[data-w]').forEach(b=>b.setAttribute('aria-pressed',!!P['w:'+b.dataset.w]));
 document.querySelectorAll('[data-r]').forEach(u=>{const l=spaeter.filter(([,a])=>a[3]===u.dataset.r);u.hidden=!l.length;u.innerHTML=l.map(([w,a])=>`<li><b>Aus deiner Akte (${a[1]}):</b> ${a[4]}</li>`).join('')});
 const offen=spaeter.filter(([,a])=>!P['o:'+a[3]]);
 $('folgen').innerHTML=offen.length?offen.map(([w,a])=>`<li><a href="#${a[3]}">${ort(a[3]).n}</a><small>${a[1]}: ${a[4]}</small></li>`).join(''):`<li>${g.some(([,a])=>a)?'Gerade nichts offen.':'Noch leer. Die erste Entscheidung fällt in <a href="#zigarette">Station 2</a>.'}</li>`;
 $('wahlliste').innerHTML=g.map(([w,a])=>`<li${a?' class="da"':''}><a href="#${wo(w).id}">${w.q}</a><span>${a?a[1]:'offen'}</span></li>`).join('');
}

const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 document.querySelectorAll('[data-z]').forEach(z=>{const l=z.dataset.z==='x'?EXTRAS.map(x=>x[0]):ORTE.filter(o=>o.e==z.dataset.z).flatMap(o=>o.f||[]);z.textContent=`${l.filter(i=>P['s:'+i]).length} von ${l.length}`});
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 akte();
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();sichern()});
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-w]');if(!b)return;const w=wahl(b.dataset.w.split('-')[0]),an=!P['w:'+b.dataset.w];
 w.a.forEach(a=>{const k=`w:${w.i}-${a[0]}`;P[k]=an&&k==='w:'+b.dataset.w;beruehrt.add(k)});zeige();sichern()});

// Suche. Ein Sprung leert sie, damit das Ziel sichtbar ist
const texte=ORTE.map(o=>[$(o.id),$(o.id).textContent.toLowerCase()]);
function suche(){const q=$('q').value.trim().toLowerCase(),w=q.split(/\s+/).filter(Boolean);let n=0;
 texte.forEach(([e,t])=>{const j=w.every(x=>t.includes(x));e.hidden=!j;n+=j});
 document.querySelectorAll('.episode').forEach(e=>{e.hidden=!!q});
 $('treffer').textContent=q?(n?`${n} ${n===1?'Station':'Stationen'}`:'Nichts gefunden. Versuch einen Namen oder Ort.'):''}
$('q').addEventListener('input',suche);
const hin=id=>{if($('q').value){$('q').value='';suche()}$(id).scrollIntoView()};
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1);if($(id)){e.preventDefault();hin(id);history.replaceState(null,'','#'+id)}});
$('weiter').addEventListener('click',()=>hin((naechster()||ORTE.at(-1)).id));

// Reaktionstraining
let T=null,tempo=1600;
const tempoZeigen=()=>document.querySelectorAll('[data-tempo]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tempo===tempo));tempoZeigen();
document.querySelectorAll('[data-tempo]').forEach(b=>b.addEventListener('click',()=>{tempo=+b.dataset.tempo;tempoZeigen()}));
const NAMEN={w:'W: nach oben',a:'A: nach links',s:'S: nach unten',d:'D: nach rechts'},PFEIL={w:'W',a:'A',s:'S',d:'D',arrowup:'w',arrowleft:'a',arrowdown:'s',arrowright:'d'};
function ende(t){clearTimeout(T?.uhr);T=null;$('feld').innerHTML='';$('zeit').className='';$('ansage').textContent='Bereit?';$('start').textContent='Noch einmal';$('ergebnis').textContent=t}
function runde(){
 if(T.n===10){const m=T.zeiten.length?Math.round(T.zeiten.reduce((a,b)=>a+b)/T.zeiten.length):0;return ende(`${T.treffer} von 10 geschafft${m?`, im Schnitt nach ${(m/1000).toLocaleString('de-DE',{maximumFractionDigits:2})} Sekunden`:''}.`)}
 T.n++;const r=Math.random();T.art=r<.5?'wasd'[Math.floor(Math.random()*4)]:r<.72?'q':'ziel';T.rest=T.art==='q'?6:1;T.ab=performance.now();
 const dauer=T.art==='q'?tempo*1.5:tempo;
 $('ansage').textContent=T.art==='q'?'Q hämmern!':T.art==='ziel'?'Kreis treffen!':NAMEN[T.art];
 $('feld').innerHTML=T.art==='ziel'?`<button type="button" id="ziel" aria-label="Kreis" style="left:${10+Math.random()*75}%;top:${8+Math.random()*60}%"></button>`:`<b class="taste">${T.art.toUpperCase()}</b>`;
 if(T.art==='ziel'){$('ziel').addEventListener('click',()=>treffer());$('ziel').focus({preventScroll:true})}
 const z=$('zeit');z.className='';void z.offsetWidth;z.style.setProperty('--d',dauer+'ms');z.className='laeuft';
 T.uhr=setTimeout(()=>{$('ergebnis').textContent='Zu spät.';pause()},dauer)}
function pause(){clearTimeout(T.uhr);T.art='';$('feld').innerHTML='';$('zeit').className='';T.uhr=setTimeout(runde,450)}
function treffer(){if(!T?.art)return;if(--T.rest>0)return;T.treffer++;if(T.art!=='q')T.zeiten.push(performance.now()-T.ab);$('ergebnis').textContent='Getroffen.';pause()}
function druck(k){if(!T?.art||T.art==='ziel')return;if(k===T.art)treffer();else{$('ergebnis').textContent='Falsche Taste.';pause()}}
$('start').addEventListener('click',()=>{if(T)return ende('Abgebrochen.');T={n:0,treffer:0,zeiten:[],art:''};$('start').textContent='Abbrechen';$('ergebnis').textContent='';$('ring').scrollIntoView({block:'center'});$('ansage').textContent='Gleich geht’s los';T.uhr=setTimeout(runde,900)});
document.addEventListener('keydown',e=>{if(!T||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='Escape')return ende('Abgebrochen.');let k=e.key.toLowerCase();if(k.startsWith('arrow'))k=PFEIL[k];if(!'wasdq'.includes(k))return;e.preventDefault();if(!e.repeat)druck(k)});
document.querySelectorAll('[data-taste]').forEach(b=>b.addEventListener('click',()=>druck(b.dataset.taste)));

window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});
(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
zeige();
// Ausschnitt des Titelbilds auf dem Handy: Wolfsschatten und Hund
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'600 70 520 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
