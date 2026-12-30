{
const $=i=>document.getElementById(i),KEY='crash2-fortschritt-v1',HILF='crash2-hilfen-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let H={};try{H=JSON.parse(localStorage.getItem(HILF))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const ort=id=>ORTE.find(o=>o.id===id),stk=k=>STUECKE.find(s=>s.k===k);
const Z=GRAFIK.zeichen,liste=(a,c='')=>`<ul class="${c}">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const fig=(z,t)=>`<figure>${GRAFIK[z]()}${t?`<figcaption>${t}</figcaption>`:''}</figure>`;

// Vor dem Start
$('startb').innerHTML=`
<p class="ein">So zählt das Original (US und PAL). Ohne Fehlerausnutzung ist bei 100 % Schluss.</p>
<div class="anteil" role="img" aria-label="50 Prozent Kristalle, 42 Prozent Edelsteine, 5 Prozent Geheimausgänge, 3 Prozent Cortex">
<div class="a1" style="flex:50"><b>50 %</b><span>25 Kristalle</span></div><div class="a2" style="flex:42"><b>42 %</b><span>42 Edelsteine</span></div></div>
<p class="rest"><b>5 %</b> für fünf Geheimausgänge, <b>3 %</b> für Cortex. Die anderen Bosse zählen nicht.</p>
<div class="zwei"><div><h3>So läuft es</h3><p>Fünf Kristalle öffnen den Lift, darauf wartet beim ersten Mal ein Boss. Innerhalb eines Warpraums ist die Reihenfolge frei. Die Stationen unten sind so sortiert, dass du möglichst wenig zurückmusst: Ein späterer zweiter Besuch bleibt nur bei Snow Go, Air Crash und Road to Ruin, weil deren Geheimzugänge erst danach aufgehen.</p>
<dl class="wissen">${WISSEN.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></div>
<div><h3>Griffe, die du ständig brauchst</h3><dl class="griffe">${GRIFFE.map(([a,b,c])=>`<div><dt>${a}</dt><dd>${b}<small>${c}</small></dd></div>`).join('')}</dl>
<h3>Zeichen in den Skizzen</h3>${GRAFIK.symbole()}</div></div>
<div class="zwei"><div><h3>Typische Fehler</h3>${liste(FEHLER)}</div><div><h3>Deutsche Disc: Das ist anders</h3>${liste(PAL)}</div></div>`;

// Planer
$('planerb').innerHTML=`<p class="ein">Hake Kristalle, Edelsteine und Ausgänge in den Stationen ab. Nur diese Haken zählen hier, nicht „Station erledigt“ (außer bei Bossen). Der Planer rechnet aus, was jetzt geht, was noch gesperrt ist und welches Level am meisten bringt.</p>
<div class="plan"><div class="plinks"><div class="proz"><b id="pz">0 %</b><span id="pzt"></span></div><div id="tipp"></div>
<div class="wahl" role="group" aria-label="Anzeige"><button data-f="jetzt">Jetzt holbar</button><button data-f="offen">Öffnet etwas</button><button data-f="zu">Noch gesperrt</button></div></div>
<div id="pliste" aria-live="polite"></div></div>
<h3>Kisten-Check</h3><p>Dreieck zeigt im Level deinen Kistenstand. Trag ihn ein, dann siehst du, ob seit dem letzten Kontrollpunkt etwas fehlt. Sterben setzt nur die Kisten nach der letzten C-Kiste zurück.</p>
<div class="kcheck"><label>Level<select id="kl">${ORTE.filter(o=>o.cp).map(o=>`<option value="${o.id}">${o.n}</option>`).join('')}</select></label><label>Kontrollpunkt<select id="kp"></select></label><label>Deine Kisten<input id="kz" type="number" min="0" max="155" inputmode="numeric"></label></div><p id="kaus" role="status"></p>`;

// Stationen
const braucht=o=>(o.braucht||[]).map(k=>`<li><a href="#${stk(k).ort}" data-braucht="${k}">${Z(stk(k).art)}<span>${stk(k).art==='ausgang'?'Geheimausgang in '+ort(stk(k).ort).n:stk(k).n}</span><em></em></a></li>`).join('');
const schritte=o=>{if(!o.teile)return `<ol>${o.s.map(s=>`<li>${s}</li>`).join('')}</ol>`;let i=0;return o.teile.map(([t,n])=>{const h=`<h4>${t}</h4><ol start="${i+1}">${o.s.slice(i,i+n).map(s=>`<li>${s}</li>`).join('')}</ol>`;i+=n;return h}).join('')};
const station=o=>{const st=STUECKE.filter(s=>s.ort===o.id),num=o.nr?`Level ${o.nr}`:o.art==='boss'?'Boss':'Extra';
 return `<article class="ort ${o.art}" id="${o.id}"><div class="pt" aria-hidden="true"><i>${o.nr||(o.art==='boss'?'×':'+')}</i></div>
<div class="okopf"><p class="num">${num}${o.art==='geheim'?', Geheimraum':''}</p><h3>${o.n.replace(/^Boss: /,'')}</h3>${o.kurz?`<p>${o.kurz}</p>`:''}
${o.kisten?`<p class="ki"><b>${o.kisten}</b> Kisten${o.dazu?`<span>${o.dazu}</span>`:''}</p>`:''}</div>
<div class="oinh">${o.vorab||o.braucht?`<div class="vorab">${o.braucht?`<ul class="br">${braucht(o)}</ul>`:''}${o.vorab?liste(o.vorab):''}</div>`:''}
<div class="${o.z?'mitbild':''}"><div>${schritte(o)}${o.tipp?`<p class="tipp"><b>Gut zu wissen:</b> ${o.tipp}</p>`:''}</div>${o.z?fig(o.z):''}</div>
${o.cp?`<div class="cp"><span>Kistenstand an den Kontrollpunkten</span><ol>${o.cp.map((c,i)=>`<li${i===o.cp.length-1?' class="end"':''}>${c}</li>`).join('')}</ol></div>`:''}
${st.length?`<div class="fund" role="group" aria-label="Eingesammelt">${st.map(s=>`<button data-um="${s.k}" aria-pressed="false">${Z(s.art)}<span>${s.n}</span></button>`).join('')}</div>`:''}
${ck('o:'+o.id,'Station erledigt')}</div></article>`};
$('orte').innerHTML=RAEUME.map(r=>`<section id="${r.id}" class="raum"><div class="rinnen"><aside><h2>${r.n}</h2><p>${r.t}</p>${GRAFIK.ring(r)}</aside><div class="rst">${ORTE.filter(o=>o.r===r.id).map(station).join('')}</div></div></section>`).join('');

// Sammelliste, Bosse, Karten, Quellen
const zeile=s=>`<li>${ck(s.k,`${Z(s.art)}<span class="wo"><b>${s.art==='kristall'?ort(s.ort).n:s.n+': '+ort(s.ort).n.split(':')[0]}</b>${s.weg?`<small>${s.weg}</small>`:''}</span>`)}</li>`;
const gruppe=(t,f)=>{const a=STUECKE.filter(f);return `<h3>${t} <small data-zahl="${a.map(s=>s.k).join(' ')}"></small></h3><ul class="sl">${a.map(zeile).join('')}</ul>`};
$('sammelb').innerHTML=`<p class="ein">Dieselben Haken wie in den Stationen. Hier in einer Liste, zum Durchzählen.</p>`+
 gruppe('Farbige Edelsteine',s=>FARBEN[s.art])+gruppe('Geheimausgänge',s=>s.art==='ausgang')+gruppe('Klare Edelsteine',s=>s.art==='klar')+gruppe('Kristalle',s=>s.art==='kristall');
$('bosseb').innerHTML=`<p class="ein">Kein Boss gibt einen Edelstein. Zum Wiederholen beim Hochfahren Dreieck halten.</p><div class="bt">${RAEUME.map(r=>{const b=ort(r.boss);return `<a href="#${b.id}"><b>${b.n.replace('Boss: ','')}</b><span>nach ${r.n}</span><span>${b.kurz}</span></a>`}).join('')}</div>`;
$('kartenb').innerHTML=`<p class="ein">Der sechste Warpraum hängt an keinem Lift. Jeder Geheimausgang öffnet dort genau ein Portal.</p><div class="zwei"><div>${fig('turm','Fünf Räume übereinander, dazwischen die Bosse. Gestrichelt: Geheimausgänge und wohin sie führen.')}</div><div>${fig('kette','Links holst du den Schlüssel, rechts passt er. Was du hast, leuchtet.')}</div></div>
<div class="tw"><table><thead><tr><th>Ausgang</th><th>So kommst du hin</th></tr></thead><tbody>${STUECKE.filter(s=>s.art==='ausgang').map(s=>`<tr><th><a href="#${s.ort}">${ort(s.ort).n}</a></th><td>${s.weg}</td></tr>`).join('')}</tbody></table></div>`;
$('quellenb').innerHTML=`<p class="ein">Diese Lösung ist aus Quellen zusammengestellt und nicht selbst durchgespielt. Alle Werte gelten für das Original auf der Playstation, nicht für die N. Sane Trilogy.</p><ul class="ql">${QUELLEN.map(([n,u,t])=>`<li><a href="${u}" rel="noopener">${n}</a><span>${t}</span></li>`).join('')}</ul><h3>Unsichere Stellen</h3>${liste(UNSICHER)}`;

// Planer rechnen
const hat=k=>!!P[k],raumOffen=r=>{const i=RAEUME.findIndex(x=>x.id===r);return !i||hat('o:'+RAEUME[i-1].boss)||RAEUME.slice(i).some(x=>ORTE.some(o=>o.r===x.id&&(hat('o:'+o.id)||STUECKE.some(s=>s.ort===o.id&&hat(s.k)))))};
const frei=s=>(s.braucht||[]).every(hat),geht=s=>raumOffen(ort(s.ort).r)&&frei(s);
const folgt=s=>STUECKE.filter(x=>!hat(x.k)&&(x.braucht||[]).includes(s.k));
const alle=(s,m=new Set())=>{folgt(s).forEach(x=>{if(!m.has(x.k)){m.add(x.k);alle(x,m)}});return m};
const name=o=>o.n;
function planer(){
 const n=a=>STUECKE.filter(s=>a(s.art)&&hat(s.k)).length,k=n(a=>a==='kristall'),a=n(x=>x==='ausgang'),g=n(x=>x!=='kristall'&&x!=='ausgang'),c=hat('o:cortex');
 $('pz').textContent=2*k+g+a+(c?3:0)+' %';$('pzt').textContent=`${k} von 25 Kristallen, ${g} von 42 Edelsteinen, ${a} von 5 Ausgängen, Cortex ${c?'besiegt':'offen'}`;
 const gr=f=>{const m=new Map();STUECKE.filter(s=>!hat(s.k)&&f(s)).forEach(s=>m.set(s.ort,[...(m.get(s.ort)||[]),s]));return [...m].map(([id,ss])=>({o:ort(id),ss,oeff:ss.flatMap(folgt)}))};
 const jetzt=gr(geht).map(x=>({...x,wert:x.ss.length+2*new Set(x.ss.flatMap(s=>[...alle(s)])).size+(x.ss.some(s=>s.art==='kristall')?1:0)}));
 const best=[...jetzt].sort((x,y)=>y.wert-x.wert||ORTE.indexOf(x.o)-ORTE.indexOf(y.o))[0];
 const wohin=x=>[...new Set(x.oeff.map(s=>ort(s.ort).n))].join(', ');
 $('tipp').innerHTML=best?`<p>Lohnt sich als Nächstes</p><a href="#${best.o.id}">${name(best.o)}</a><p>${best.ss.length===1?'Ein Stück ist':best.ss.length+' Stücke sind'} dort zu holen.${best.oeff.length?` Öffnet den Weg für ${wohin(best)}.`:''}</p>`:g===42&&k===25&&a===5?`<p>${c?'Alles gesammelt. Das zweite Ende gehört dir.':'Alles gesammelt.'}</p><a href="#${c?'hundert':'cortex'}">${c?'100 % und beide Enden':'Jetzt Cortex'}</a>`:'<p>Hier ist alles geholt. Der nächste Raum öffnet sich nach dem Boss.</p>';
 const f=H.f||'jetzt';document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));
 const zu=gr(s=>!geht(s)),L=f==='zu'?zu:f==='offen'?jetzt.filter(x=>x.oeff.length):jetzt;
 const warum=s=>!raumOffen(ort(s.ort).r)?`erst ${RAEUME[RAEUME.findIndex(r=>r.id===ort(s.ort).r)-1].n} abschließen`:'fehlt: '+s.braucht.filter(b=>!hat(b)).map(b=>stk(b).art==='ausgang'?'Ausgang in '+ort(stk(b).ort).n:stk(b).n).join(', ');
 $('pliste').innerHTML=L.length?`<ul>${L.map(x=>`<li><a href="#${x.o.id}">${name(x.o)}</a>${x.ss.map(s=>`<span class="stk">${Z(s.art)}${s.n}${f==='zu'?`<small>${warum(s)}</small>`:folgt(s).length?`<small>öffnet ${[...new Set(folgt(s).map(q=>ort(q.ort).n))].join(', ')}</small>`:''}</span>`).join('')}</li>`).join('')}</ul>`:`<p>${f==='zu'?'Nichts mehr gesperrt.':'Gerade nichts in dieser Ansicht.'}</p>`;
}
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-f]');if(f){H.f=f.dataset.f;hsich();planer();return}
 const u=e.target.closest('[data-um]');if(u){document.querySelector(`[data-k="${u.dataset.um}"]`).click();return}
 const l=e.target.closest('a[href^="#"]');if(l&&$('q').value&&$('orte').contains(document.getElementById(l.getAttribute('href').slice(1)))){e.preventDefault();$('q').value='';suche();const z=l.getAttribute('href');try{history.pushState(null,'',z)}catch{}requestAnimationFrame(()=>$(z.slice(1)).scrollIntoView())}
});
const hsich=()=>{try{localStorage.setItem(HILF,JSON.stringify(H))}catch{}};

// Kisten-Check
const cpNamen=o=>o.cp.map((c,i)=>i===o.cp.length-1?`Ziel (${c})`:`${i+1}. Stand (${c})`);
function kpunkte(){const o=ort($('kl').value);$('kp').innerHTML=cpNamen(o).map((n,i)=>`<option value="${i}">${n}</option>`).join('')}
function kcheck(){const o=ort($('kl').value),i=+$('kp').value,s=o.cp[i],v=i?o.cp[i-1]:0,z=$('kz').value;H.kl=o.id;H.kp=i;H.kz=z;hsich();
 if(z===''){$('kaus').textContent=`Hier solltest du ${s} Kisten haben, ${s-v} davon seit dem letzten Stand.`;return}
 const d=s-z;$('kaus').innerHTML=d===0?'Passt genau. Weiter.':d<0?`${-d} mehr als erwartet. Das kommt vor, wenn du Kisten von einem anderen Weg oder Nitros schon mitgezählt hast.`:d<=s-v?`<b>${d} ${d===1?'Kiste fehlt':'Kisten fehlen'}.</b> Auf diesem Stück liegen ${s-v}. Sie können hier fehlen, wenn du beim letzten Stand noch ${v} hattest.`:`<b>${d} Kisten fehlen.</b> Auf diesem Stück liegen nur ${s-v}, also ist schon vorher etwas liegen geblieben. <a href="#${o.id}">Zum Level</a>`}
$('kl').value=H.kl&&ort(H.kl)?H.kl:'turtlewoods';kpunkte();if(H.kp<ort($('kl').value).cp.length)$('kp').value=H.kp;$('kz').value=H.kz??'';kcheck();
$('kl').addEventListener('change',()=>{kpunkte();$('kz').value='';kcheck()});$('kp').addEventListener('change',kcheck);$('kz').addEventListener('input',kcheck);

// Suche
const text=new Map(ORTE.map(o=>[o.id,$(o.id).textContent.toLowerCase().replace(/’/g,"'")]));
function suche(){const w=$('q').value.toLowerCase().replace(/’/g,"'").trim().split(/\s+/).filter(Boolean);let n=0;
 ORTE.forEach(o=>{const t=w.every(x=>text.get(o.id).includes(x));$(o.id).hidden=!t;n+=t});
 RAEUME.forEach(r=>{$(r.id).hidden=!ORTE.some(o=>o.r===r.id&&!$(o.id).hidden)});
 document.body.classList.toggle('sucht',!!w.length);$('treffer').textContent=w.length?(n?`${n} ${n===1?'Station':'Stationen'}`:'Nichts gefunden. Versuch es mit dem englischen Levelnamen.'):''}
$('q').addEventListener('input',suche);

const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 document.querySelectorAll('[data-um]').forEach(b=>b.setAttribute('aria-pressed',!!P[b.dataset.um]));
 document.querySelectorAll('[data-portal]').forEach(b=>b.classList.toggle('an',!!P['o:'+b.dataset.portal]));
 document.querySelectorAll('[data-kette]').forEach(b=>b.classList.toggle('an',!!P[b.dataset.kette]));
 document.querySelectorAll('[data-braucht]').forEach(b=>{const h=!!P[b.dataset.braucht];b.classList.toggle('an',h);b.querySelector('em').textContent=h?'hast du':'fehlt noch'});
 document.querySelectorAll('[data-zahl]').forEach(b=>{const k=b.dataset.zahl.split(' ');b.textContent=`${k.filter(x=>P[x]).length} von ${k.length}`});
 planer();
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();sichern()});
$('weiter').addEventListener('click',()=>{if($('q').value){$('q').value='';suche()}$((naechster()||ORTE.at(-1)).id).scrollIntoView()});
(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
zeige();
window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});
// Ausschnitt des Titelbilds auf dem Handy
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'600 70 520 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
