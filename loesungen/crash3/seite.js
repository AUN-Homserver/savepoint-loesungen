{
const $=i=>document.getElementById(i),KEY='crash3-fortschritt-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;

// Eigene Hilfen (Fassung, Bestzeiten) liegen getrennt vom Fortschritt
const HKEY='crash3-hilfen-v1';
let H={};try{H=JSON.parse(localStorage.getItem(HKEY))||{}}catch{}
H={fassung:H.fassung==='n'?'n':'p',level:ZEITEN[H.level]?H.level:'toadvillage',best:H.best&&typeof H.best==='object'?H.best:{}};
const hilfen=()=>{try{localStorage.setItem(HKEY,JSON.stringify(H))}catch{}};
const ORT=Object.fromEntries(ORTE.map(o=>[o.id,o])),LEVEL=ORTE.filter(o=>ZEITEN[o.id]);
const RELIKTE=['Saphir','Gold','Platin'],RK=['saphir','gold','platin'];
const hs=t=>{const m=/^(?:(\d{1,2}):)?(\d{1,3})(?:[.,](\d{1,2}))?$/.exec(t.trim());if(!m||(m[1]&&+m[2]>59))return null;return(+(m[1]||0)*60+ +m[2])*100+ +((m[3]||'0').padEnd(2,'0'))};
const zt=h=>`${Math.floor(h/6000)}:${String(Math.floor(h/100)%60).padStart(2,'0')}.${String(h%100).padStart(2,'0')}`;
const sek=h=>`${Math.floor(h/100)},${String(h%100).padStart(2,'0')} s`;
const umschalter=()=>`<span class="fassung" role="group" aria-label="Fassung der Zeiten"><button type="button" data-f="p">PAL</button><button type="button" data-f="n">US</button></span>`;
const unsichtbar=t=>`<span class="nurvorlesen">${t}</span>`;

// Zeitachse
const FOLGE=['urzeit','aegypten','mauer','mittelalter','arabien','piraten','flieger','strasse','zukunft','tiefsee'];
$('achse').innerHTML=FOLGE.map(e=>`<li>${scheibe(e)}<div><h3>${EPOCHEN[e]}</h3>${LEVEL.filter(o=>o.ep===e).map(o=>`<a href="#${o.id}">${o.n}</a>`).join('')}</div></li>`).join('');

// Vor dem Start
$('startinhalt').innerHTML=`<p>Diese Lösung ist aus Quellen zusammengestellt, nicht selbst durchgespielt. Sie gilt für das Original von 1998, nicht für die Neuauflage: Dort weichen Zeiten und manches andere ab.</p>
<div class="zwei"><dl class="wissen">${START.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
<figure>${karte()}<figcaption>Der Aufbau der Zeitmaschine als Schema. Der Kellereingang liegt in der Mitte. Alle Zeichnungen auf dieser Seite sind Schemata und nicht maßstäblich.</figcaption></figure></div>
<h3>Steuerung</h3><dl class="tasten">${STEUERUNG.map(([a,b,c])=>`<div><dt>${a}</dt><dd>${b}${c?` <em>${c}</em>`:''}</dd></div>`).join('')}</dl>
<div class="zwei gleich"><div><h3>Typische Fehler</h3><ul>${FEHLER.map(f=>`<li>${f}</li>`).join('')}</ul></div><div><h3>Eigenheiten der PAL-Fassung</h3><ul>${PAL.map(f=>`<li>${f}</li>`).join('')}</ul></div></div>`;

// Stationen
const zeiten=id=>`<div class="zeiten"><div class="zkopf"><b>Relikt-Zeiten</b>${umschalter()}</div><dl data-z="${id}">${RK.map((k,i)=>`<div class="${k}"><dt>${ico(relikt())}${RELIKTE[i]}</dt><dd></dd></div>`).join('')}</dl><button type="button" class="zuruhr" data-uhr="${id}">In die Stoppuhr</button></div>`;
const tafel=o=>{const z=o.zeitvon||(ZEITEN[o.id]&&o.id);let t='';
 if(o.ki)t+=`<p class="anz">${ico(kiste())}<span><b>${o.ki} Kisten</b>${o.bo?` davon ${o.bo} im Bonus`:''}</span></p>`;
 if(o.g)t+=o.g.map(([f,w])=>`<p class="anz">${ico(stein(f))}<span><b>${{klar:'Klarer',rot:'Roter',lila:'Lila',blau:'Blauer',gruen:'Grüner',gelb:'Gelber'}[f]} Edelstein</b> ${w}</span></p>`).join('');
 if(o.boss)t+=`<p class="anz">${ico(kristall())}<span><b>Boss ${o.boss} von 5</b> ${BOSSE[o.boss-1][1]}</span></p><p class="anz lohn"><span>${o.lohn}</span></p>`;
 if(z&&!o.zeitvon)t+=zeiten(z);
 if(o.zeitvon)t+=`<p class="anz"><span>Relikt-Zeiten stehen bei <a href="#${o.zeitvon}">${ORT[o.zeitvon].n}</a>.</span></p>`;
 return t?`<aside class="tafel" aria-label="Werte zu ${o.n}">${t}</aside>`:''};
const station=o=>`<article class="ort${tafel(o)?'':' ohne'}" id="${o.id}"><div class="rad">${scheibe(o.ep)}</div><div class="titel"><h3>${o.n}</h3><p>${[o.nr&&'Level '+o.nr,EPOCHEN[o.ep],'mit '+o.fig].filter(Boolean).join(', ')}</p></div>
${tafel(o)}<div class="text">${o.vor?`<div class="vorher"><b>Vorher wissen</b>${o.vor.map(v=>`<p>${v}</p>`).join('')}</div>`:''}<ol>${o.s.map(s=>`<li>${s}</li>`).join('')}</ol>
${Z[o.id]?`<figure>${Z[o.id]()}</figure>`:''}${o.t?`<p class="tipp"><b>Zeitrennen</b> ${o.t}</p>`:''}${o.p?`<p class="tipp"><b>PAL</b> ${o.p}</p>`:''}
${ck('o:'+o.id,'Erledigt')}</div></article>`;
$('orte').innerHTML=SPITZE+Object.entries(RAEUME).map(([r,x])=>`<div class="raum" data-r="${r}"><h2>${x.n}</h2><p>${x.t}</p>${ORTE.filter(o=>o.r==r).map(station).join('')}</div>`).join('');

// Suche
const TEXT=Object.fromEntries(ORTE.map(o=>[o.id,($(o.id).textContent+' '+EPOCHEN[o.ep]).toLowerCase()]));
function suche(){
 const w=$('q').value.toLowerCase().trim().split(/\s+/).filter(Boolean);let n=0;
 ORTE.forEach(o=>{const da=w.every(x=>TEXT[o.id].includes(x));$(o.id).hidden=!da;n+=da});
 document.querySelectorAll('.raum').forEach(r=>r.hidden=!r.querySelector('article:not([hidden])'));
 $('treffer').textContent=!w.length?'':n?`${n} von ${ORTE.length} Stationen`:'Nichts gefunden. Versuch ein kürzeres Wort.';
}
const leeren=()=>{if($('q').value){$('q').value='';suche()}};
$('q').addEventListener('input',suche);
$('weiter').addEventListener('click',leeren);
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(a&&ORT[a.hash.slice(1)])leeren()});

// Relikt-Stoppuhr
$('uhrinhalt').innerHTML=`<p class="lead">Wähl ein Level und trag deine Zeit aus dem Spiel ein. Oder lass die Uhr mitlaufen und tipp jede Zeitkiste an: Sie hält die Uhr dann wie im Spiel an.</p>
<div class="uhrwerk"><div class="wahl"><label for="ulevel">Level</label><select id="ulevel">${Object.entries(RAEUME).map(([r,x])=>`<optgroup label="${x.n}">${LEVEL.filter(o=>o.r==r).map(o=>`<option value="${o.id}">${o.n}</option>`).join('')}</optgroup>`).join('')}</select>${umschalter()}</div>
<div class="ziffern" id="uzeit" role="timer" aria-live="off">0:00.00</div>
<div class="knoepfe"><button type="button" id="ustart" class="haupt">Start</button><button type="button" id="unull">Auf null</button></div>
<div class="knoepfe kistchen" role="group" aria-label="Zeitkiste getroffen">${[1,2,3].map(n=>`<button type="button" data-kiste="${n}" aria-label="Zeitkiste mit ${n} Sekunden">${ico(kiste(0,0,1,n))}</button>`).join('')}</div>
<form id="uform"><label for="ueingabe">Zeit aus dem Spiel</label><input id="ueingabe" inputmode="text" autocomplete="off" placeholder="1:02.34"><button type="submit">Prüfen</button></form></div>
<div class="urteil"><p id="uurteil" role="status"></p><div class="skala" id="uskala" aria-hidden="true"></div><dl id="uabstand"></dl><div class="knoepfe"><button type="button" id="umerken" class="haupt">Bestzeit speichern</button><button type="button" id="uhaken">Relikt in der Liste abhaken</button></div></div>
<div class="bestzeiten"><h3>Deine Bestzeiten</h3><ul id="ubest"></ul></div>`;
let lauf=null,stand=0,kisten=0,frost=0,takt=0;
const erreicht=(id,h)=>{let r=-1;ZEITEN[id][H.fassung].forEach((g,i)=>{if(h<=hs(g))r=i});return r};
const gelaufen=()=>{if(!lauf)return stand;const n=performance.now();return Math.max(0,Math.floor((n-lauf-(kisten*1000-Math.max(0,frost-n)))/10))};
function ticken(){$('uzeit').textContent=zt(gelaufen());if(lauf)takt=requestAnimationFrame(ticken)}
function pruefen(){
 const id=H.level,g=ZEITEN[id][H.fassung].map(hs),h=lauf?0:stand,r=h?erreicht(id,h):-1;
 $('uurteil').innerHTML=lauf?'Die Uhr läuft.':!h?`Noch keine Zeit für ${ORT[id].n}.`:r<0?`Noch kein Relikt. Bis Saphir fehlen <b>${sek(h-g[0])}</b>.`:r===2?'<b>Platin!</b> Besser geht es nicht.':`<b>${RELIKTE[r]}</b> geschafft. Bis ${RELIKTE[r+1]} fehlen <b>${sek(h-g[r+1])}</b>.`;
 const von=g[2]*.8,bis=g[0]*1.15,x=t=>Math.max(0,Math.min(100,(t-von)/(bis-von)*100));
 $('uskala').innerHTML=`<i class="platin" style="left:0;width:${x(g[2])}%"></i><i class="gold" style="left:${x(g[2])}%;width:${x(g[1])-x(g[2])}%"></i><i class="saphir" style="left:${x(g[1])}%;width:${x(g[0])-x(g[1])}%"></i>${h?`<b style="left:${x(h)}%"></b>`:''}`;
 $('uabstand').innerHTML=[2,1,0].map(i=>`<div class="${RK[i]}"><dt>${RELIKTE[i]}</dt><dd><b>${zt(g[i])}</b>${h?(h<=g[i]?` ${sek(g[i]-h)} Luft`:` ${sek(h-g[i])} zu langsam`):''}</dd></div>`).join('');
 $('umerken').disabled=!h;$('uhaken').disabled=r<0;$('ustart').textContent=lauf?'Stopp':'Start';
 document.querySelectorAll('[data-kiste]').forEach(b=>b.disabled=!lauf);
}
function bestliste(){
 const b=LEVEL.filter(o=>H.best[o.id]>0);
 $('ubest').innerHTML=b.length?b.map(o=>{const r=erreicht(o.id,H.best[o.id]);return `<li><span>${o.n}</span><b>${zt(H.best[o.id])}</b><span class="${r<0?'':RK[r]}">${r<0?'Kein Relikt':RELIKTE[r]}</span><button type="button" data-weg="${o.id}" aria-label="Bestzeit von ${o.n} löschen">Löschen</button></li>`}).join(''):'<li class="leer">Noch keine gespeichert.</li>';
}
function fassung(){
 document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===H.fassung));
 document.querySelectorAll('[data-z]').forEach(d=>d.querySelectorAll('dd').forEach((x,i)=>x.textContent=ZEITEN[d.dataset.z][H.fassung][i]));
 pruefen();bestliste();
}
const halt=()=>{if(lauf){stand=gelaufen();lauf=null;cancelAnimationFrame(takt)}};
const setze=h=>{halt();stand=h;$('uzeit').textContent=zt(h);pruefen()};
$('ulevel').value=H.level;
$('ulevel').addEventListener('change',e=>{H.level=e.target.value;hilfen();setze(0)});
$('ustart').addEventListener('click',()=>{if(lauf){halt();$('uzeit').textContent=zt(stand)}else{lauf=performance.now()-stand*10;kisten=0;frost=0;ticken()}pruefen()});
$('unull').addEventListener('click',()=>setze(0));
$('uform').addEventListener('submit',e=>{e.preventDefault();const h=hs($('ueingabe').value);if(!h){$('uurteil').textContent='Das ist keine Zeit. Schreib sie wie 1:02.34.';return}setze(h)});
$('umerken').addEventListener('click',()=>{const a=H.best[H.level];if(a&&a<=stand){$('uurteil').textContent=`Deine alte Zeit ${zt(a)} ist besser oder gleich. Sie bleibt.`;return}H.best[H.level]=stand;hilfen();bestliste();$('uurteil').textContent='Bestzeit gespeichert.'});
$('uhaken').addEventListener('click',()=>{const r=erreicht(H.level,stand);if(r<0)return;const k=['s:relikt-'+H.level];if(r>0)k.push('s:gold-'+H.level);k.forEach(x=>{P[x]=true;beruehrt.add(x)});zeige();sichern();$('uurteil').textContent=`${ORT[H.level].n} ist in der Sammelliste abgehakt.`});
document.addEventListener('click',e=>{
 const b=e.target.closest?.('button');if(!b)return;
 if(b.dataset.f){H.fassung=b.dataset.f;hilfen();fassung()}
 if(b.dataset.kiste&&lauf){const n=performance.now(),s=+b.dataset.kiste;kisten+=s;frost=Math.max(n,frost)+s*1000}
 if(b.dataset.uhr){H.level=b.dataset.uhr;$('ulevel').value=H.level;hilfen();setze(0);$('uhr').scrollIntoView()}
 if(b.dataset.weg){delete H.best[b.dataset.weg];hilfen();bestliste()}
});

// Sammelliste: Schlüssel hängen am Levelnamen, nie an einer Nummer
const zelle=(k,bild,t)=>ck(k,bild+unsichtbar(t));
const zeile=o=>{const ki=o.g.find(g=>g[1].startsWith('Alle')),w=o.g.find(g=>!g[1].startsWith('Alle'));
 return `<div class="zl"><a href="#${o.id}">${o.n}</a>${o.nr<=25?zelle('s:kristall-'+o.id,ico(kristall()),'Kristall '+o.n):'<i></i>'}${ki?zelle('s:kisten-'+o.id,ico(kiste()),'Kisten-Edelstein '+o.n):'<i></i>'}${w?zelle('s:edelstein-'+o.id,ico(stein(w[0])),`${FARBEN[w[0]]}, Edelstein `+o.n):'<i></i>'}${zelle('s:relikt-'+o.id,ico(relikt(),'saphir'),'Relikt '+o.n)}${zelle('s:gold-'+o.id,ico(relikt(),'gold'),'Relikt in Gold oder Platin '+o.n)}</div>`};
$('sammelinhalt').innerHTML=`<div class="stand"><p class="prozent"><b id="proz">0 %</b></p><div><dl id="zaehler"></dl><p id="naechstes"></p></div></div>
<p class="legende"><span>${ico(kristall())}Kristall</span><span>${ico(kiste())}Edelstein für alle Kisten</span><span>${ico(stein('klar'))}Weiterer Edelstein in seiner Farbe</span><span>${ico(relikt(),'saphir')}Relikt, egal welches</span><span>${ico(relikt(),'gold')}Relikt in Gold oder Platin</span></p>
<div class="matrix">${Object.entries(RAEUME).map(([r,x])=>`<div><h3>${r==6?'Geheime Level':x.n}</h3>${LEVEL.filter(o=>o.r==r).map(zeile).join('')}</div>`).join('')}
<div><h3>Bosse und Schluss</h3><div class="einzeln">${ORTE.filter(o=>o.boss).map(o=>ck('s:boss-'+o.id,o.n)).join('')}${ck('s:edelstein-coco','45. Edelstein von Coco')}</div></div></div>
<h3>Woher die farbigen Edelsteine kommen</h3><figure class="breit">${kette()}<figcaption>Links holst du den Stein, rechts öffnet er einen Weg.</figcaption></figure>`;
function rechnen(){
 const n=v=>Object.keys(P).filter(k=>P[k]&&v.test(k)&&document.querySelector(`[data-k="${k}"]`)).length;
 const hat=id=>P['s:relikt-'+id]||P['s:gold-'+id];
 const kr=n(/^s:kristall-/),ed=n(/^s:(kisten|edelstein)-/),re=LEVEL.filter(o=>hat(o.id)).length,go=n(/^s:gold-/),bo=n(/^s:boss-/);
 $('proz').textContent=kr+ed+re+bo+' %';
 $('zaehler').innerHTML=[['Kristalle',kr,25],['Edelsteine',ed,45],['Relikte',re,30],['davon Gold oder Platin',go,30],['Bosse',bo,5]].map(([a,b,c])=>`<div><dt>${a}</dt><dd>${b} / ${c}</dd></div>`).join('');
 const s=SCHWELLEN.find(x=>re<x[0]);
 $('naechstes').innerHTML=s?`Noch ${s[0]-re} ${s[0]-re===1?'Relikt':'Relikte'} bis <a href="#${s[2]}">${s[1]}</a>.`:go<30?'Alle Kellereingänge sind offen. Für 105 % muss jedes Relikt Gold oder Platin sein.':'Alle Relikte sind Gold oder besser. Hol den letzten Edelstein bei Coco.';
}

// Bosse und Quellen
$('bossinhalt').innerHTML=`<table><thead><tr><th>Boss</th><th>Nötig</th><th>Dein Moment</th><th>Belohnung</th></tr></thead><tbody>${BOSSE.map(([id,a,b])=>`<tr><th scope="row"><a href="#${id}">${ORT[id].n}</a></th><td data-l="Nötig: ">${a}</td><td data-l="Dein Moment: ">${b}</td><td data-l="Belohnung: ">${ORT[id].kraft}</td></tr>`).join('')}</tbody></table>`;
$('quellinhalt').innerHTML=`<p>Aus Quellen zusammengestellt, nicht selbst durchgespielt. Texte und Zeichnungen sind eigene Arbeit.</p><ul class="quell">${QUELLEN.map(([a,b,c])=>`<li><a href="${b}" rel="noopener">${a}</a><br>${c}</li>`).join('')}</ul><h3>Unsichere Stellen</h3><ul>${UNSICHER.map(u=>`<li>${u}</li>`).join('')}</ul>`;

const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 rechnen();
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();sichern()});
$('weiter').addEventListener('click',()=>$((naechster()||ORTE.at(-1)).id).scrollIntoView());
(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
fassung();
zeige();
window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'540 60 520 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
