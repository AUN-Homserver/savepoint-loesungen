{
const $=i=>document.getElementById(i),KEY='crashttr-fortschritt-v1',HKEY='crashttr-hilfen-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let H={};try{H=JSON.parse(localStorage.getItem(HKEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const zahl=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.');
const park=id=>PARKS.find(p=>p.id===id),fund=new Map(SAMMEL.map(x=>['s:'+x.k,x]));
const hilfen=()=>{try{localStorage.setItem(HKEY,JSON.stringify(H))}catch{}};

// Alle Streckenprüfungen als Liste: Schlüssel, Name, Kristalle
const DISZ=[['rennen','Rennen',2],['crashinator','Crashinator',1],['rolling','Rolling Thunder',1],['rungun','Run and Gun',1],['fastlap','Fast Lap',1],['geheim','Geheimer Kristall',1]];
const PRUEF=STRECKEN.flatMap(r=>DISZ.filter(d=>d[0]!=='geheim'||r.geheim).map(([d,n,kr])=>({key:`k:${r.id}-${d}`,p:r.p,r,d,n,kr})));
const wert=(r,d)=>{const [a,b,c]=d==='crashinator'?r.c:d==='rolling'?r.t:d==='rungun'?r.g:r.f;
 if(d==='rennen')return['Platz 1','2 Kristalle, '+zahl(park(r.p).sieg)+' Münzen auf Easy'];
 if(d==='geheim')return['Neuer Weg','Hängt an der freigeschalteten Abkürzung'];
 const rest=b==='?'?'Silber und Bronze unbekannt':`Silber ${b}, Bronze ${c}`;
 return['Gold '+a,rest+(d==='crashinator'?`. ${r.c[3]} Ziele, Zeit ${r.c[4]}`:d==='rungun'?`. ${r.g[3]} Ziele`:'')]};

// Stationen
const knopf=(key,t)=>`<button class="fund" data-f="${key}" aria-pressed="false"><span class="art">${ARTEN[fund.get(key)?.a]?.replace(/ \(.*/,'')||'Strecke'}</span>${t}</button>`;
let alt='';
$('orte').innerHTML=ORTE.map((o,i)=>{
 const kopf=o.p!==alt?`<div class="parkkopf park-${o.p}"><b>${park(o.p).n}</b><span>${park(o.p).m}</span></div>`:'';alt=o.p;
 const r=STRECKEN.find(r=>r.id===o.str);
 return `${kopf}<article class="ort park-${o.p}" id="${o.id}"><h3>${i+1}. ${o.n}</h3>${r?`<p class="deutsch">Deutscher Name: ${r.de}</p>`:''}${o.w?`<p class="wichtig"><b>Vorher lesen:</b> ${o.w}</p>`:''}<ol>${o.s.map(s=>`<li>${s}</li>`).join('')}</ol>${
 r?`<div class="pruefungen" role="group" aria-label="Kristalle auf ${o.n}">${PRUEF.filter(x=>x.r===r).map(x=>{const [g,t]=wert(r,x.d);return ck(x.key,`<b>${x.n}</b> <em>${g}</em> <small>${t}</small>`)}).join('')}</div>`:''}${
 o.f?`<div class="funde"><p>Hier zu holen, antippen zum Abhaken:</p>${o.f.map(k=>knopf('s:'+k,fund.get('s:'+k).n)).join('')}</div>`:''}${ck('o:'+o.id,'Station erledigt')}</article>`}).join('');

// Sammelliste
const gruppen=Object.keys(ARTEN);
$('liste').innerHTML=PARKS.map(p=>`<details class="park-${p.id}" ${p.id==='mw'?'open':''}><summary><span>${p.n}</span><span class="zahl" data-z="${p.id}"></span></summary>${gruppen.map(a=>{const l=SAMMEL.filter(x=>x.p===p.id&&x.a===a);return l.length?`<div class="gruppe" data-a="${a}"><h4>${ARTEN[a]}</h4><div class="haken">${l.map(x=>`<div class="eintrag">${ck('s:'+x.k,`<b>${x.nr?x.nr+' ':''}${x.n}</b>${x.mz?` <em>${zahl(x.mz)} Münzen</em>`:x.kk?` <em>${x.kk} Kristall${x.kk>1?'e':''}</em>`:''} <small>${x.o}</small>`)}</div>`).join('')}</div></div>`:''}).join('')}</details>`).join('');
$('art').innerHTML='<option value="">Alles</option>'+gruppen.map(a=>`<option value="${a}">${ARTEN[a]}</option>`).join('');

// Tabellen und feste Listen
const fahrer=['Crash','Cortex','Pasadena','Crunch','Coco','Nina','N. Gin','Von Clutch'],start={Crash:'Trikee',Cortex:'Imperium'};
const kl={Crash:'Tempo',Cortex:'Handling'};
$('autos').innerHTML=`<div class="fahrer">${fahrer.map(f=>`<div><h3>${f}</h3><dl>${[1,2,3].map(s=>{const a=SAMMEL.find(x=>x.a==='auto'&&x.wer===f&&x.st===s);return `<dt>Stufe ${s}: ${a?a.n:start[f]} <i>${a?a.kl:kl[f]}</i></dt><dd>${a?a.o:'Von Anfang an dabei.'}</dd>`}).join('')}</dl></div>`).join('')}</div>`;
$('kanonen').innerHTML=`<dl class="paare">${WAFFEN.map(w=>`<div><dt>${w.wer}: ${w.n}</dt><dd>${w.t} ${w.m} Schuss je Verbindung.</dd></div>`).join('')}</dl>`;
$('powerups').innerHTML=`<dl class="paare">${POWERUPS.map(([n,a,t])=>`<div><dt>${n} <i>${a}</i></dt><dd>${t}</dd></div>`).join('')}</dl>`;
$('feinde').className='paare';$('feinde').innerHTML=GEGNER.map(([n,t])=>`<div><dt>${n}</dt><dd>${t}</dd></div>`).join('');
$('codes').innerHTML=`<dl class="paare">${CODES.map(([n,t])=>`<div><dt>${n}</dt><dd>${t}</dd></div>`).join('')}</dl>`;
$('tafel').innerHTML='<thead><tr><th>Strecke</th><th>Crashinator</th><th>Rolling Thunder</th><th>Run and Gun</th><th>Fast Lap</th></tr></thead><tbody>'+STRECKEN.map(r=>`<tr><th><a href="#${r.id}">${r.n}</a></th><td data-t="Crashinator">${r.c[0]} von ${r.c[3]}</td><td data-t="Rolling Thunder">${r.t[0]}</td><td data-t="Run and Gun">${r.g[0]} von ${r.g[3]}</td><td data-t="Fast Lap">${r.f[0]}</td></tr>`).join('')+'</tbody>';
$('links').innerHTML=QUELLEN.map(([u,n,t])=>`<li><a href="${u}" rel="noopener">${n}</a>: ${t}</li>`).join('');
$('unsicher').innerHTML=UNSICHER.map(t=>`<li>${t}</li>`).join('');
$('ablauf').innerHTML=clashablauf();$('kette').innerHTML=edelkette();$('treppe').innerHTML=stufentreppe();$('stunt').innerHTML=stuntsticks();
const teile=[['Strecken',90],['Freie Kristalle',15],['Gekaufte',14],['Minispiele',8],['Arenen',6],['Geheime Wege',5],['Figuren',4]];
$('balken').innerHTML=`<div class="stapel" aria-hidden="true">${teile.map(([,n],i)=>`<i class="t${i}" style="flex:${n}"></i>`).join('')}</div><ul class="legende">${teile.map(([t,n],i)=>`<li><i class="t${i}"></i>${t}: <b>${n}</b></li>`).join('')}</ul>`;

const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
// Tagesplan
const steine=SAMMEL.filter(x=>x.a==='stein');
let wahl=PARKS.some(p=>p.id===H.park)?H.park:'';
const da=()=>wahl||(naechster()||ORTE.at(-1)).p;
$('parkwahl').innerHTML=`<button data-p="">Mein Park</button>`+PARKS.map(p=>`<button data-p="${p.id}" class="park-${p.id}">${p.n}</button>`).join('');
$('parkwahl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;wahl=b.dataset.p;H.park=wahl;hilfen();plan()});
function plan(){
 const id=da(),p=park(id);
 document.querySelectorAll('#parkwahl button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.p===wahl)));
 const hat=PRUEF.filter(x=>P[x.key]).reduce((a,x)=>a+x.kr,0)+SAMMEL.filter(x=>x.kr&&P['s:'+x.k]).reduce((a,x)=>a+x.kr,0);
 const weg=SAMMEL.filter(x=>x.kk&&P['s:'+x.k]).reduce((a,x)=>a+x.kk,0),rest=hat-weg;
 const st=steine.find(x=>!P['s:'+x.k]),fehlt=st?Math.max(0,(st.kk||0)-rest):0;
 const offenK=PRUEF.filter(x=>x.p===id&&!P[x.key]),offenS=SAMMEL.filter(x=>x.p===id&&!P['s:'+x.k]);
 const mz=offenS.reduce((a,x)=>a+(x.mz||0),0),kr=offenK.reduce((a,x)=>a+x.kr,0)+offenS.reduce((a,x)=>a+(x.kr||0),0);
 const tor=!st?'Alle Tore sind offen und das Finale ist geschafft.':!st.kk?'Der erste Edelstein kostet nichts. Er liegt gleich nach dem Aufzug.':
  `Nächste Sprungplatte: <b>${park(st.p).n}</b>, ${st.kk} Kristalle. ${st.p==='al'?'Sie führt zum Finale.':'Ihr Edelstein öffnet '+park(st.p).nach+'.'} ${rest<0?'Erst einmal fehlen Haken bei Kristallen, die du schon ausgegeben hast.':fehlt?`Dir fehl${fehlt>1?'en':'t'} noch <b>${fehlt}</b>.`:'<b>Du kannst sie bezahlen.</b>'}`;
 $('kasse').innerHTML=`<p class="tasche"><b>${rest<0?0:rest}</b> Kristall${rest===1?'':'e'} in der Tasche<small>${hat} gesammelt, ${weg} ausgegeben</small></p><p class="torinfo">${tor}</p>`;
 const gr=[['Strecken',offenK.map(x=>[x.key,`${x.r.n}: ${x.n}`])],...gruppen.map(a=>[ARTEN[a],offenS.filter(x=>x.a===a).map(x=>['s:'+x.k,x.n+(x.mz?`, ${zahl(x.mz)} M.`:x.kk?`, ${x.kk} Kr.`:'')])])].filter(g=>g[1].length);
 const zaehlt=offenK.length+offenS.filter(x=>x.a!=='gag').length;
 $('offen').className='park-'+id;
 $('offen').innerHTML=`<h3 tabindex="-1">Offen in ${p.n}</h3><p>${gr.length?`${zaehlt} Punkte für 100 %. Hier liegen noch ${kr} Kristalle. ${mz?`Die offenen Einkäufe kosten zusammen ${zahl(mz)} Münzen${p.sieg?`, das sind etwa ${Math.ceil(mz/p.sieg)} Siege in diesem Park auf Easy`:''}.`:'Einkaufen musst du hier nichts mehr.'}`:'Hier ist alles erledigt. Weiter zum nächsten Tor.'}</p>${gr.map(([t,l])=>`<details data-g="${t}" ${H.zu?.[t]?'':'open'}><summary>${t} <span class="zahl">${l.length}</span></summary><div class="funde">${l.map(([k,n])=>`<button class="fund" data-f="${k}" aria-pressed="false">${n}</button>`).join('')}</div></details>`).join('')}`;
 const anz=(a,f)=>SAMMEL.filter(x=>x.a===a&&P['s:'+x.k]&&(!f||f(x))).length;
 const w=[['Kristalle',hat,142],['Die-O-Ramas',anz('dio'),34],['Missionen',anz('auto')+anz('waffe')+anz('kauf')+anz('kleid',x=>x.mz)+anz('geschenk',x=>x.p!=='mw')+anz('stein',x=>x.p!=='al'),74],['Strecken',STRECKEN.filter(r=>PRUEF.some(x=>x.r===r&&P[x.key])).length,15],['Autos',anz('auto')+2,24],['Kleidung',anz('kleid'),16],['Minispiele',anz('mini'),8],['Streckengeheimnisse',anz('geheim'),5],['Hühnerjagden',anz('huhn'),5],['Arenen',anz('arena'),4]];
 $('wertung').innerHTML=w.map(([t,n,g])=>`<div><span>${t}</span><b>${n} / ${g}</b><i><u style="width:${n/g*100}%"></u></i></div>`).join('');
 const auf=PARKS.slice(1).filter((x,i)=>P['s:'+steine[i].k]).map(x=>x.id);
 $('plan').innerHTML=parkplan(auf,(naechster()||ORTE.at(-1)).p);
 $('karten').innerHTML=PARKS.map(x=>{const l=ORTE.filter(o=>o.p===x.id),f=l.filter(o=>P['o:'+o.id]).length,z=l.find(o=>!P['o:'+o.id])||l[0];return `<a class="karte park-${x.id}" href="#${z.id}"><b>${x.n}</b><span>${f} von ${l.length} Stationen</span></a>`}).join('');
}
$('offen').addEventListener('toggle',e=>{const g=e.target.dataset?.g;if(!g)return;H.zu={...H.zu,[g]:!e.target.open};hilfen()},true);

function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 plan();
 document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',String(!!P[b.dataset.f])));
 document.querySelectorAll('[data-z]').forEach(z=>{const l=SAMMEL.filter(x=>x.p===z.dataset.z);z.textContent=`${l.filter(x=>P['s:'+x.k]).length} von ${l.length}`});
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();sichern()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;const k=b.dataset.f,imPlan=b.closest('#offen');P[k]=!P[k];beruehrt.add(k);zeige();sichern();if(imPlan)$('offen').querySelector('h3').focus({preventScroll:true})});

// Suche und Filter
let nurOffen=false;
function suche(){
 const q=$('q').value.trim().toLowerCase(),a=$('art').value;let n=0,m=0;
 ORTE.forEach(o=>{const e=$(o.id),t=!q||e.textContent.toLowerCase().includes(q);e.hidden=!t;if(t)n++});
 document.querySelectorAll('.parkkopf').forEach(k=>{let e=k.nextElementSibling,da=false;while(e&&e.classList.contains('ort')){if(!e.hidden)da=true;e=e.nextElementSibling}k.hidden=!da});
 document.querySelectorAll('#liste .eintrag').forEach(e=>{const g=e.closest('.gruppe').dataset.a,c=e.querySelector('input'),t=(!q||e.textContent.toLowerCase().includes(q))&&(!a||a===g)&&(!nurOffen||!c.checked);e.hidden=!t;if(t)m++});
 document.querySelectorAll('#liste .gruppe').forEach(g=>{g.hidden=!g.querySelector('.eintrag:not([hidden])')});
 document.querySelectorAll('#liste details').forEach(d=>{const da=!!d.querySelector('.eintrag:not([hidden])');d.hidden=!da;if((q||a)&&da)d.open=true});
 $('treffer').textContent=q?`${n} Stationen und ${m} Einträge der Sammelliste passen.`:'';
}
const leeren=()=>{if($('q').value){$('q').value='';suche()}};
$('q').addEventListener('input',suche);$('art').addEventListener('change',suche);
$('leeren').addEventListener('click',()=>{leeren();$('q').focus()});
$('nuroffen').addEventListener('click',()=>{nurOffen=!nurOffen;$('nuroffen').setAttribute('aria-pressed',String(nurOffen));suche()});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&ORTE.some(o=>'#'+o.id===a.getAttribute('href')))leeren()});
$('weiter').addEventListener('click',()=>{leeren();$((naechster()||ORTE.at(-1)).id).scrollIntoView()});
window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});
(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
zeige();
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'598 46 530 586':'0 0 1200 680');bild();addEventListener('resize',bild);
}
