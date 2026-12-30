{
const $=i=>document.getElementById(i),KEY='crashbash-fortschritt-v1',HKEY='crashbash-hilfen-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let H={};try{H=JSON.parse(localStorage.getItem(HKEY))||{}}catch{}
const hsichern=()=>{try{localStorage.setItem(HKEY,JSON.stringify(H))}catch{}};
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;

const PREISE=[['t','trophaee','Trophäe','Trophäen'],['g','edelstein','Edelstein','Edelsteine'],['k','kristall','Kristall','Kristalle'],['au','gold','Goldrelikt','Goldrelikte'],['pt','platin','Platinrelikt','Platinrelikte']];
const BILD={
 t:'<path d="M7 3h10v2h4v3c0 3-2 5-5 5l-2 2v3h3v3H7v-3h3v-3l-2-2C5 13 3 11 3 8V5h4z"/>',
 g:'<path d="M7 3h10l5 6-10 12L2 9z"/><path class="hell" d="M7 3h10l-2 6H9z"/>',
 k:'<path d="M12 1l5 7-2 13-3 2-3-2L7 8z"/><path class="hell" d="M12 1v22l-3-2L7 8z"/>',
 au:'<path fill-rule="evenodd" d="M6 2h12v3l-4 7 4 7v3H6v-3l4-7-4-7zM9 5l3 5 3-5z"/>'};
BILD.pt=BILD.au;
const icon=k=>`<svg class="ic ic-${k}" viewBox="0 0 24 24" aria-hidden="true">${BILD[k]}</svg>`;
const ARENEN=ORTE.filter(o=>o.bt),NAME=Object.fromEntries(ORTE.map(o=>[o.id,o.n]));
const sk=(o,k)=>`s:${o.id}-${PREISE.find(p=>p[0]===k)[1]}`,hat=(o,k)=>!!P[sk(o,k)];
// Mittel beider Lösungen, 1 leicht bis 10 schwer
const schwer=(o,i)=>(o.a[i]+(o.b[i]-1)*1.8+1)/2,wort=x=>x<2.6?'leicht':x<4.4?'machbar':x<6.4?'knifflig':x<8?'schwer':'sehr schwer';
const bed=(o,k)=>k==='t'?o.bt:k==='g'?o.bg:k==='k'?o.bk:k==='au'?'2 Siege in Folge gegen die Champions.':'3 Siege in Folge gegen die Champions.';

const station=o=>{const g=o.gr&&G[o.gr];return `<article class="ort${o.boss?' boss':o.bt?'':' neben'}" id="${o.id}">
<div class="kopf"><p class="artn">${o.boss?'Bosskampf, '+ARTEN[o.art].n:o.extra||ARTEN[o.art].n}</p><h3>${o.n}</h3>${o.boss&&o.boss!==o.n?`<p class="geg">Gegner: ${o.boss}</p>`:''}</div>
${o.v?`<p class="vorab">${o.v.startsWith('Schranke: ')?'<b>Schranke:</b> '+o.v.slice(10):'<b>Vorher:</b> '+o.v}</p>`:''}
${o.bt?`<ul class="preise">${PREISE.map(([k,,n],i)=>`<li><button type="button" class="pk" data-t="${sk(o,k)}" aria-pressed="false" aria-label="${n} in ${o.n}">${icon(k)}</button><div><b>${n}</b>${i<3?` <em>${wort(schwer(o,i))}</em>`:''}<br>${bed(o,k)}</div></li>`).join('')}</ul>`:''}
<div class="inhalt${g?' mitbild':''}"><ol>${o.s.map(s=>`<li>${s.replace(/^(Trophäe|Edelstein|Kristall|Runde \d|Teil \d[^:]{0,14}|[A-Z][a-zäöü]+e Reihe):/,'<b>$1:</b>')}</li>`).join('')}</ol>${g?`<figure>${g()}</figure>`:''}</div>
${o.tp?`<p class="tipp"><b>Tipp:</b> ${o.tp}</p>`:''}${o.z&&!o.z.startsWith('Keine')?`<p class="tipp"><b>Zu zweit:</b> ${o.z}</p>`:''}${o.un?`<p class="unsicher"><b>Unsicher:</b> ${o.un}</p>`:''}
<div class="fuss">${ck('o:'+o.id,'Erledigt')}${ARTEN[o.art]&&!o.boss&&o.bt?`<a href="#art-${o.art}">Grundlagen ${ARTEN[o.art].n}</a>`:''}</div></article>`};
ARTEN.rueckkehr={n:'Rückkehr'};
$('orte').innerHTML=RAEUME.map(r=>`<div class="raum" data-r="${r.r}"><header><h3 class="raumn" id="raum${r.r}">${r.n}</h3><p>${r.u}</p></header><div class="baum">${ORTE.filter(o=>o.r===r.r).map(station).join('')}</div></div>`).join('');
delete ARTEN.rueckkehr;

$('vorl').innerHTML=START.map(b=>`<div><h3>${b.h}</h3><ul>${b.l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');
$('cheats').innerHTML=CHEATS.map(c=>`<dt>${c.n}</dt><dd>${c.c} <span>${c.b}</span></dd>`).join('');
$('artl').innerHTML=Object.entries(ARTEN).map(([k,a])=>`<article class="art" id="art-${k}"><div><h3>${a.n}</h3><p class="wie">${a.w}. ${a.z}.</p><p>${a.st}</p><ul>${a.tk.map(x=>`<li>${x}</li>`).join('')}</ul><p class="wo">${ARENEN.filter(o=>o.art===k).map(o=>`<a href="#${o.id}">${o.n}</a>`).join('')}</p></div><figure>${G[k==='mittelalter'?'fass':k]()}</figure></article>`).join('');
$('planbild').innerHTML=G.plan();
$('sliste').innerHTML=RAEUME.map(r=>`<h3>${r.n}</h3><div class="tab"><div class="zeile kopfz" aria-hidden="true"><span></span>${PREISE.map(p=>icon(p[0])).join('')}</div>${ARENEN.filter(o=>o.r===r.r).map(o=>`<div class="zeile" role="group" aria-label="${o.n}"><a href="#${o.id}">${o.n}</a>${PREISE.map(([k,,n])=>`<label class="ck kurz ic-${k}" title="${n}"><input type="checkbox" data-k="${sk(o,k)}"><span class="nurvor">${o.n}, ${n}</span></label>`).join('')}</div>`).join('')}</div>`).join('')+`<h3>Nur zu zweit, US-Fassung</h3>${ck('s:tiebreaker-trophaee','Tie Breaker gewonnen, zählt 1 % zusätzlich')}`;
$('bliste').innerHTML=ORTE.filter(o=>o.bi).map(o=>{const s=SCHRANKEN.find(x=>x.id===o.id);return `<div class="bz"><h3><a href="#${o.id}">${o.boss}</a></h3><dl><dt>Arena</dt><dd>${o.n}, wie ${ARTEN[o.art].n}</dd><dt>Schranke</dt><dd>${text(s)}</dd><dt>Ablauf</dt><dd>${o.bi.t}</dd><dt>Taktik</dt><dd>${o.bi.g}</dd><dt>Achtung</dt><dd>${o.bi.w}</dd></dl></div>`}).join('');
function text(s){return PREISE.filter(p=>s[p[0]]).map(p=>`${s[p[0]]} ${p[3]}`).join(', ')}
$('qliste').innerHTML=QUELLEN.map(q=>`<li>${q.u?`<a href="${q.u}" rel="noopener">${q.n}</a>`:`<b>${q.n}</b>`}<br>${q.w}</li>`).join('');
$('uliste').innerHTML=UNSICHER.map(x=>`<li>${x}</li>`).join('');

// Figurenvergleich
const MALLET=ORTE.find(o=>o.id==='malletmash');
const SEITE={aku:'Aku Aku',uka:'Uka Uka'};
const fw=(id,l,leer)=>`<div><label for="${id}">${l}</label><select id="${id}">${leer?'<option value="">Niemand, ich spiele allein</option>':''}${Object.entries(FIGUREN).map(([k,f])=>`<option value="${k}">${f.n} (Team ${SEITE[f.seite]})</option>`).join('')}</select></div>`;
$('figwahl').innerHTML=fw('f1','Spieler 1')+fw('f2','Spieler 2',1);
$('f1').value=FIGUREN[H.f1]?H.f1:'tiny';$('f2').value=FIGUREN[H.f2]?H.f2:'';
function figuren(){const a=FIGUREN[$('f1').value],b=FIGUREN[$('f2').value];H.f1=$('f1').value;H.f2=$('f2').value;
 const ty=[...new Set([a,b].filter(Boolean).map(f=>f.typ))],ende=b&&a.seite!==b.seite?'Ihr gehört zu verschiedenen Seiten. Nach Oxide Ride entscheidet das Duell <a href="#tiebreaker">Tie Breaker</a>, welches Ende ihr seht.':a.seite==='aku'?'Gutes Ende: Aku Aku bringt die Kristalle in Sicherheit und verbannt Uka Uka ins All.':'Böses Ende: Uka Uka nimmt die Macht der Kristalle an sich, und die Erde gehört ihm.';
 $('figaus').innerHTML=ty.map(x=>{const y=TYPEN[x];return `<div class="typ"><h3>${y.n}: ${Object.values(FIGUREN).filter(f=>f.typ===x).map(f=>f.n).join(' und ')}</h3><p>${y.f}</p><dl><dt>Polar Push</dt><dd>${y.p}</dd><dt>Crate Crush</dt><dd>${y.c}</dd><dt>Tank Wars</dt><dd>${y.t}</dd></dl></div>`}).join('')+`<p class="ende"><b>${ende.startsWith('Ihr')?'Offen.':'So endet es.'}</b> ${ende}</p><p class="klein">In Ballistix haben Tiny und Kong zwei Stöße. In Pogo Pandemonium, Crash Dash und Medieval Mayhem sind die Unterschiede klein.</p>`}
['f1','f2'].forEach(i=>$(i).addEventListener('change',()=>{figuren();hsichern()}));figuren();

// Rechner bis zur Schranke
const geschafft=s=>s.boss?!!P['o:'+s.id]:hat(ORTE.find(o=>o.id===s.id),'t');
const zahl=k=>ARENEN.filter(o=>hat(o,k)).length;
const TOR={2:'papupummel',3:'bearminator',4:'bigbadfox',5:'oxideride'};
const erfuellt=s=>PREISE.every(([k])=>!s[k]||zahl(k)>=s[k]);
// Ein Raum gilt als offen, wenn sein Boss abgehakt ist oder dort schon ein Preis liegt.
const raumoffen=r=>r===1||!!P['o:'+TOR[r]]||ARENEN.some(o=>o.r>=r&&hat(o,'t'));
const offen=o=>raumoffen(o.r)&&(o.r<5||hat(o,'t')||erfuellt(SCHRANKEN.find(s=>s.id===o.id)));
function vorschlag(k,n){ // n leichteste Aufgaben der Sorte k
 const i={t:0,g:1,k:2,au:0,pt:0}[k];
 return ARENEN.filter(o=>!hat(o,k)&&offen(o)&&(k!=='au'||raumoffen(4))&&(k!=='pt'||hat(o,'au')&&hat(MALLET,'t'))).map(o=>({o,x:schwer(o,i)+(k!=='t'&&!hat(o,'t')?schwer(o,0):0),vor:k!=='t'&&!hat(o,'t')})).sort((a,b)=>a.x-b.x).slice(0,n)}
$('rechner').innerHTML=`<div class="rwahl"><label for="ziel">Ziel</label><select id="ziel"><option value="">Nächste offene Schranke</option>${SCHRANKEN.map(s=>`<option value="${s.id}">${s.n}</option>`).join('')}<option value="alles">200 % erreichen</option></select></div><div id="raus" aria-live="polite"></div>`;
$('ziel').value=H.ziel||'';if($('ziel').selectedIndex<0)$('ziel').value='';
$('ziel').addEventListener('change',()=>{H.ziel=$('ziel').value;hsichern();rechne()});
const prozent=()=>zahl('t')+zahl('g')+zahl('k')+zahl('au')+2*zahl('pt')+8*Object.values(TOR).filter(x=>P['o:'+x]).length+(P['s:tiebreaker-trophaee']?1:0);
function rechne(){
 const w=$('ziel').value,s=w==='alles'?{id:'alles',n:'200 %',t:28,g:28,k:28,au:28,pt:28}:SCHRANKEN.find(x=>x.id===w)||SCHRANKEN.find(x=>!geschafft(x))||{id:'alles',n:'200 %',t:28,g:28,k:28,au:28,pt:28};
 const teile=PREISE.filter(p=>s[p[0]]).map(([k,,e,m])=>({k,e,m,hab:zahl(k),soll:s[k],fehlt:Math.max(0,s[k]-zahl(k))})),rest=teile.filter(x=>x.fehlt);
 let h=`<h3>${s.n}</h3><ul class="balken">${teile.map(x=>`<li>${icon(x.k)}<span>${x.m}</span><b>${x.hab} von ${x.soll}</b><i aria-hidden="true"><u style="width:${Math.min(100,100*x.hab/x.soll)}%"></u></i></li>`).join('')}</ul>`;
 if(s.id!=='alles'&&geschafft(s))h+=`<p class="gut">Schon geschafft.</p>`;
 else if(!rest.length){const z=ORTE.find(o=>o.id===s.id);h+=s.id==='alles'?'<p class="gut">Alle Preise geholt.</p>':raumoffen(z.r)?`<p class="gut">Schranke offen. <a href="#${s.id}">Auf zu ${s.n}!</a></p>`:`<p class="gut">Die Preise reichen. Besiege noch den Boss vor ${RAEUME[z.r-1].n}.</p>`}
 else{let leer=[];h+=rest.map(x=>{const v=vorschlag(x.k,Math.min(x.fehlt,4)),alle=vorschlag(x.k,99).length;if(alle<x.fehlt)leer.push(x);
   return v.length?`<h4>${x.fehlt===1?'Noch 1 '+x.e:`Noch ${x.fehlt} ${x.m}`}</h4><ul class="vor">${v.map(y=>`<li><a href="#${y.o.id}">${y.o.n}</a> <span>${y.vor?'erst die Trophäe holen':x.k==='au'||x.k==='pt'?'Trophäe: '+wort(schwer(y.o,0)):wort(y.x)}</span></li>`).join('')}</ul>${x.fehlt>v.length&&alle>v.length?`<p class="klein">${alle} Arenen kommen dafür gerade infrage.</p>`:''}`:`<h4>${x.fehlt===1?'Noch 1 '+x.e:`Noch ${x.fehlt} ${x.m}`}</h4>`}).join('');
  if(leer.length){const n=RAEUME.find(r=>r.r>1&&!raumoffen(r.r));h+=`<p class="klein">${leer.map(x=>x.m).join(' und ')}: In den offenen Arenen gibt es dafür nicht genug.${n?` Besiege zuerst <a href="#${TOR[n.r]}">${NAME[TOR[n.r]]}</a>.`:leer.some(x=>x.k==='pt')?' Platin braucht die Trophäe von Mallet Mash und in jeder Arena zuerst Gold.':' Öffne zuerst weitere Geheimarenen.'}</p>`}
  if(s.id!=='alles'){const l=[...rest.flatMap(x=>vorschlag(x.k,1).map(y=>({...y,e:x.e})))].sort((a,b)=>a.x-b.x)[0];if(l)h=h.replace('</ul>',`</ul><p class="tippz"><b>Schnellster Schritt:</b> ${l.vor?'Trophäe':l.e} in <a href="#${l.o.id}">${l.o.n}</a></p>`)}}
 $('raus').innerHTML=h+`<p class="summe">Dein Spielstand: <b>${prozent()} %</b> von 200</p>`;
 $('prozent').innerHTML=`<b>${prozent()} %</b> <span>Trophäe, Edelstein, Kristall und Gold zählen je 1 %, Platin 2 %, jeder Boss 8 %. Bosse hakst du in ihrer Station ab.</span>`;
}

// Suche
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'");
const SUCH=ORTE.map(o=>[o.id,norm([o.n,o.boss,o.extra,o.v,o.bt,o.bg,o.bk,o.z,o.tp,...o.s,ARTEN[o.art]?.n,RAEUME[o.r-1].n].join(' '))]);
function suche(){const w=norm($('q').value).split(/\s+/).filter(Boolean);let n=0;
 SUCH.forEach(([id,t])=>{const z=w.every(x=>t.includes(x));$(id).hidden=!z;n+=z});
 document.querySelectorAll('.raum').forEach(r=>{r.hidden=!r.querySelector('.ort:not([hidden])')});
 $('treffer').textContent=!w.length?'':n?`${n} ${n===1?'Station':'Stationen'} gefunden`:'Nichts gefunden. Versuch ein kürzeres Wort.'}
$('q').addEventListener('input',suche);
const frei=()=>{if($('q').value){$('q').value='';suche()}};
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(a){frei();return}
 const b=e.target.closest('[data-t]');if(b){const c=document.querySelector(`[data-k="${b.dataset.t}"]`);c.checked=!c.checked;c.dispatchEvent(new Event('change',{bubbles:true}))}});
window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});

const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',!!P[b.dataset.t]));
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 rechne();
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();sichern()});
$('weiter').addEventListener('click',()=>{frei();$((naechster()||ORTE.at(-1)).id).scrollIntoView()});
(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
zeige();
// Ausschnitt des Titelbilds auf dem Handy
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'560 60 520 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
