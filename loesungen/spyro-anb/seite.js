{
const $=i=>document.getElementById(i),KEY='the-legend-of-spyro-a-new-beginning-fortschritt-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const nummer=id=>ORTE.findIndex(o=>o.id===id)+1,verweis=id=>`<a href="#${id}">${nummer(id)}. ${ORTE.find(o=>o.id===id).n}</a>`;
const FARBEN={gruen:'Grün',gelb:'Gelb',orange:'Orange',rot:'Rot',furie:'Furie'};
const leiste=p=>`<div class="leiste">${p.map(f=>`<i class="${f}">${FARBEN[f]}</i>`).join('')}</div>`;
const boss=b=>`<div class="boss">${leiste(b.p)}<dl><dt>Angriff</dt><dd>${b.m}</dd><dt>Achtung</dt><dd>${b.v}</dd></dl><p class="klein">${b.b}</p></div>`;

// Stationen nach Kapiteln
const station=(o,i)=>`<article class="ort${o.b?' istboss':''}" id="${o.id}"><h3>${i+1}. ${o.n}</h3>${ck('o:'+o.id,'Erledigt')}
${o.w?`<p class="warn"><b>Achtung:</b> ${o.w}</p>`:''}<ol>${o.s.map(s=>`<li>${s}</li>`).join('')}</ol>${o.b?boss(BOSSE[o.b]):''}${o.g?GRAFIK[o.g]:''}
${o.l?`<p class="beute"><b>Mitnehmen:</b> ${o.l.join(', ')}</p>`:''}${o.t?`<p class="tipp"><b>Tipp:</b> ${o.t}</p>`:''}</article>`;
$('orte').innerHTML=KAPITEL.map(k=>`<section class="kap ${k.f}" id="${k.id}"><header><h2>${k.n}</h2><p>${k.x}</p><p class="kst" data-kap="${k.id}"></p></header><div class="raster">${ORTE.map((o,i)=>o.k===k.id?station(o,i):'').join('')}</div></section>`).join('');

// Vor dem Start
$('tasten').innerHTML=[['○','Nahkampf, halten: hochschleudern'],['✕','Springen, zweimal: Doppelsprung, halten: gleiten'],['□','Atem aus der Nähe (Strahl)'],['△','Atem aus der Ferne (Bombe)'],['R1','Rammen'],['L1','Zielen und seitlich laufen'],['R2','Furie'],['✕ ✕ ○','○ halten: Schwanzhieb für Steinschalter'],['Kreuz','oben Feuer, rechts Elektro, unten Eis, links Erde']].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');

// Listen
$('stufen').innerHTML=Object.entries(ELEMENTE).map(([e,d])=>`<div class="element ${e}"><h4>${d.n}</h4><p class="klein">${d.k}</p>${STUFEN.filter(s=>s.e===e).map(s=>`<fieldset><legend>${s.n} ${s.t}</legend>${s.s.map(([k,n,x])=>ck('s:'+k,`${n}<small>${x}</small>`)).join('')}</fieldset>`).join('')}<p class="furie" data-e="${e}"></p></div>`).join('');
$('rettung').innerHTML=RETTUNG.map(r=>`<fieldset><legend>${verweis(r.o)}</legend>${r.s.map(([k,n])=>ck('s:'+k,n)).join('')}</fieldset>`).join('');
$('bliste').innerHTML=ORTE.filter(o=>o.b).map(o=>`<div class="bk"><h3>${BOSSE[o.b].n}</h3><p>${verweis(o.id)}</p>${boss(BOSSE[o.b])}</div>`).join('');
$('qliste').innerHTML=QUELLEN.map(([n,u,x])=>`<li><a href="${u}" target="_blank" rel="noopener">${n}</a><br>${x}</li>`).join('');

const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 document.querySelectorAll('[data-kap]').forEach(p=>{const l=ORTE.filter(o=>o.k===p.dataset.kap);p.textContent=`${l.filter(o=>P['o:'+o.id]).length} von ${l.length} erledigt`});
 document.querySelectorAll('[data-e]').forEach(p=>{const offen=STUFEN.filter(s=>s.e===p.dataset.e).flatMap(s=>s.s).filter(([k])=>!P['s:'+k]).length;
  p.textContent=offen?`Noch ${offen} ${offen>1?'Stufen':'Stufe'} bis zur vollen Furie`:'Voll ausgebaut: stärkere Furie';p.classList.toggle('voll',!offen)});
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();sichern()});
$('weiter').addEventListener('click',()=>{suchen('');$((naechster()||ORTE.at(-1)).id).scrollIntoView()});

// Suche
const texte=ORTE.map(o=>$(o.id).textContent.toLowerCase());
function suchen(wert){
 if($('suche').value!==wert)$('suche').value=wert;
 const w=wert.toLowerCase().trim().split(/\s+/).filter(Boolean);let z=0;
 ORTE.forEach((o,i)=>{const da=w.every(x=>texte[i].includes(x));$(o.id).hidden=!da;z+=da});
 document.querySelectorAll('.kap').forEach(k=>{k.hidden=!k.querySelector('article:not([hidden])')});
 $('treffer').textContent=!w.length?'':z?`${z} ${z>1?'Stationen':'Station'} gefunden`:'Nichts gefunden. Versuch ein kürzeres Wort.';
}
$('suche').addEventListener('input',e=>suchen(e.target.value));
$('suche').addEventListener('keydown',e=>{if(e.key==='Escape')suchen('');if(e.key==='Enter')document.querySelector('.kap:not([hidden]) article:not([hidden])')?.scrollIntoView()});
$('leeren').addEventListener('click',()=>{suchen('');$('suche').focus()});
// Links auf Stationen und Kapitel müssen auch bei aktiver Suche ankommen
document.addEventListener('click',e=>{if(e.target.closest?.('a[href^="#"]'))suchen('')});

// Gegner-Kompass
const MITTEL={alle:'Alle',nah:'Nahkampf',feuer:'Feuer',elektro:'Elektro',eis:'Eis',erde:'Erde'};
function kompass(m){
 $('filter').innerHTML=Object.entries(MITTEL).map(([k,n])=>`<button type="button" class="${k}" data-m="${k}" aria-pressed="${k===m}">${n}</button>`).join('');
 $('gliste').innerHTML=GEGNER.filter(g=>m==='alle'||g[2].includes(m)).map(([n,o,h,r])=>`<li><b>${n}</b><span>${h.map(x=>`<i class="${x}">${MITTEL[x]}</i>`).join('')}</span><p>${r}</p><small>zuerst in ${verweis(o)}</small></li>`).join('');
}
$('filter').addEventListener('click',e=>{const m=e.target.dataset.m;if(m){kompass(m);$('filter').querySelector(`[data-m="${m}"]`).focus()}});
kompass('alle');

// Dojo-Trainer
const TASTEN={l1:'L1',r1:'R1',r2:'R2',st:'Stick',q:'□',d:'△',x:'✕',o:'○'},WORT={q:'Viereck',d:'Dreieck',x:'Kreuz',o:'Kreis'};
const TASTATUR={x:'x',o:'o',q:'q',d:'d',1:'l1',2:'r1',3:'r2',s:'st'};
let griff=0,stelle=0,serie=0,gedrueckt=null,uhr=0,lang=false;
$('pad').innerHTML=Object.entries(TASTEN).map(([k,n])=>`<button type="button" data-t="${k}" aria-label="${WORT[k]||n}">${n}</button>`).join('');
$('griffe').innerHTML=GRIFFE.map((g,i)=>`<button type="button" data-g="${i}">${g.n}</button>`).join('');
function folge(){
 $('griffe').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===griff));
 $('wozu').textContent=GRIFFE[griff].w;
 $('folge').innerHTML=GRIFFE[griff].f.map((t,i)=>`<li class="${i<stelle?'ok':i===stelle?'dran':''}">${TASTEN[t.toLowerCase()]}${t==='O'?'<small>halten</small>':''}</li>`).join('');
}
function eingabe(t){
 const f=GRIFFE[griff].f,soll=f[stelle];
 if(t===soll){stelle++;$('urteil').textContent='';if(stelle===f.length){serie++;folge();$('urteil').textContent=`Sitzt! ${serie} Mal in Folge.`;stelle=0;return}}
 else{serie=0;stelle=0;$('urteil').textContent=t.toLowerCase()===soll.toLowerCase()?(soll==='O'?'Zu kurz: ○ gedrückt halten.':'Zu lang: ○ nur antippen.'):`Falsche Taste. Dran war ${TASTEN[soll.toLowerCase()]}${soll==='O'?' (halten)':''}.`}
 folge();
}
function runter(t){if(gedrueckt)return;gedrueckt=t;lang=false;const b=$('pad').querySelector(`[data-t="${t}"]`);b.classList.add('an');uhr=setTimeout(()=>{lang=true;b.classList.add('lang')},350)}
function hoch(zaehlt=true){if(!gedrueckt)return;clearTimeout(uhr);const t=gedrueckt;gedrueckt=null;$('pad').querySelector(`[data-t="${t}"]`).classList.remove('an','lang');if(zaehlt)eingabe(t==='o'&&lang?'O':t)}
$('pad').addEventListener('pointerdown',e=>{const t=e.target.dataset.t;if(t)runter(t)});
addEventListener('pointerup',()=>hoch());addEventListener('pointercancel',()=>hoch(false));addEventListener('blur',()=>hoch(false));
$('pad').addEventListener('contextmenu',e=>e.preventDefault());
const taste=e=>e.ctrlKey||e.metaKey||e.altKey?null:TASTATUR[e.key.toLowerCase()]||((e.key===' '||e.key==='Enter')?e.target.dataset.t:null);
$('trainer').addEventListener('keydown',e=>{const t=taste(e);if(!t)return;e.preventDefault();if(!e.repeat)runter(t)});
$('trainer').addEventListener('keyup',e=>{if(taste(e)){e.preventDefault();hoch()}});
$('griffe').addEventListener('click',e=>{const g=e.target.dataset.g;if(g===undefined)return;griff=+g;stelle=serie=0;$('urteil').textContent='';folge()});
folge();

(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
zeige();
// Ausschnitt des Titelbilds auf dem Handy: Tempeltor mit den vier Kristallen in der Mitte
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'600 40 520 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
