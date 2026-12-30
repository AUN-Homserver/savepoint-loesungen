{
const $=i=>document.getElementById(i),KEY='crashmom-fortschritt-v1',HKEY='crashmom-hilfen-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let H={a:'rhino',b:'tk',stufen:{},ziel:'crash',mal:20,mischen:0};try{const h=JSON.parse(localStorage.getItem(HKEY));if(h)H={...H,...h,stufen:h.stufen||{}}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const merke=()=>{try{localStorage.setItem(HKEY,JSON.stringify(H))}catch{}};
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const zahl=n=>n.toLocaleString('de-DE'),o=id=>ORTE.find(x=>x.id===id),tn=t=>t.split('|').map(x=>TITANEN[x].n).join(' oder ');
const chips=t=>t.map(x=>`<a class="tchip" href="#t-${x}">${TITANEN[x].n}</a>`).join('');

$('grossekarte').innerHTML=G.karte([],'Schema der Welt: links das Eis, in der Mitte Wumpa Island, rechts Wüste, Junkyard und Mount Grimly');
$('ortwahl').innerHTML=Object.keys(PLAETZE).map(k=>`<button type="button" data-ort="${k}" aria-pressed="false">${PLAETZE[k].n}</button>`).join('');
$('z-kampf').innerHTML=G.kampf();$('z-tasche').innerHTML=G.tasche();$('z-kombo').innerHTML=G.kombo();

const fundknopf=f=>`<li><button type="button" class="fund ${f.a==='gold'?'gold':''}" data-f="${f.i}" aria-pressed="false"><i aria-hidden="true"></i><span><b>${f.a==='gold'?'Goldene Frucht':ARTEN[f.a][0].replace('Puppen','Puppe')}: ${f.n}</b>${f.t.length?`<em>${f.t.map(tn).join(' und ')}</em>`:''} ${f.h}</span></button></li>`;
const bossblock=k=>{const b=BOSSE[k];return`<div class="boss"><h4>Kampf: ${b.n}</h4><p class="klein">${b.i}</p><div class="bossrein">${G.bossbild[k]?`<figure>${G.bossbild[k]()}</figure>`:''}<dl>${b.ph.map(p=>`<div><dt>${p[0]}</dt><dd>${p[1]}</dd></div>`).join('')}</dl></div></div>`};
let akt='';
$('orte').innerHTML=ORTE.map(x=>{const f=FUNDE.filter(y=>y.o===x.id);let k='';if(akt!==x.akt){akt=x.akt;k=`<header class="akt" id="akt-${akt}"><h2>${AKTE[akt][0]}</h2><p>${AKTE[akt][1]}</p></header>`}
 return`${k}<article class="ort" id="${x.id}"><p class="funk">${x.m}</p><h3>${x.n}</h3><p class="ziel">${x.ziel}</p><p class="route" aria-label="Weg">${x.r.map(r=>`<span>${PLAETZE[r].n}</span>`).join('<b aria-hidden="true">→</b>')}</p>${x.t.length?`<p class="brauch"><span>Titan:</span> ${chips(x.t)}</p>`:''}${x.v?`<p class="vorab"><b>Vorher wissen</b> ${x.v}</p>`:''}<ol>${x.s.map(s=>`<li>${s}</li>`).join('')}</ol>${x.b?bossblock(x.b):''}${f.length?`<div class="fbox"><h4>Hier einsammeln</h4><ul>${f.map(fundknopf).join('')}</ul></div>`:''}${x.x?`<p class="tipp">${x.x}</p>`:''}${ck('o:'+x.id,'Erledigt')}</article>`}).join('');

$('titanen').insertAdjacentHTML('beforeend',`<div class="tliste">${Object.entries(TITANEN).map(([k,t])=>`<details id="t-${k}"><summary><b>${t.n}</b><span>${t.de&&t.de!==t.n?'deutsch: '+t.de+'. ':''}${t.kann.length?t.kann.map(q=>HINDERNISSE.find(h=>h[0]===q)[1]).join('. '):'Nur für den Kampf'}</span></summary><dl><div><dt>Fundort</dt><dd>${t.wo}</dd></div><div><dt>Angriffe</dt><dd>${t.an}</dd></div><div><dt>Spezial</dt><dd>${t.sp}</dd></div><div><dt>So geht’s</dt><dd>${t.ge}</dd></div><div><dt>Ausbau</dt><dd>${zahl(t.mojo.reduce((a,b)=>a+b))} Mojo für fünf Stufen${t.tasche?'':'. Lässt sich nicht einstecken'}</dd></div></dl></details>`).join('')}</div>`);

$('fundliste').innerHTML=Object.entries(ARTEN).map(([a,[n,z]])=>{const f=FUNDE.filter(x=>x.a===a);return`<details class="sgr"${a==='gold'?' open':''}><summary><b>${n}</b><span data-z="${a}"></span></summary><p class="klein">${a==='gold'?z:'Vollständig: '+z}</p>${f.map(x=>`<div class="szeile">${ck('s:'+x.i,`${x.n}<small>${PLAETZE[x.p].n}${x.t.length?' · '+x.t.map(tn).join(' + '):''}</small>`)}<a href="#${x.o}" aria-label="Zur Station ${o(x.o).n}">Weg</a></div>`).join('')}</details>`}).join('')+`<details class="sgr"><summary><b>Freiwillige Missionen</b><span data-z="neben"></span></summary><p class="klein">Alle 50 zählen für 100 Prozent.</p>${NEBEN.map(x=>`<div class="szeile">${ck('s:mission-'+x[0],`${x[1]}<small>${x[2]}</small>`)}<a href="#${x[3]}" aria-label="Zur Station ${o(x[3]).n}">Wo</a></div>`).join('')}</details>`;

$('bossliste').innerHTML=Object.values(BOSSE).map(b=>`<tr><th scope="row"><a href="#${b.o}">${b.n}</a></th><td>${b.i}</td><td>${b.ph.map(p=>p[0]).join(', ')}</td></tr>`).join('');
$('kostueme').innerHTML=KOSTUEME.map(k=>`<div><dt>${k[0]}</dt><dd>${k[1]}</dd></div>`).join('');
$('cheatliste').innerHTML=CHEATS.map(c=>`<div><dt>${c[1]}</dt><dd>${c[0]}</dd></div>`).join('');
$('qliste').innerHTML=QUELLEN.map(q=>`<li>${q[1]?`<a href="${q[1]}" rel="noopener">${q[0]}</a>`:`<b>${q[0]}</b>`}<span>${q[2]}</span></li>`).join('');
$('uliste').innerHTML=UNSICHER.map(u=>`<li>${u}</li>`).join('');

// Titanen-Tasche
const taschbar=Object.keys(TITANEN).filter(k=>TITANEN[k].tasche);
const geht=(f,p)=>f.t.every(x=>x.split('|').some(y=>p.includes(y)));
const mitTitan=FUNDE.filter(f=>f.t.length),offen=()=>mitTitan.filter(f=>!P['s:'+f.i]);
for(const s of ['a','b']){$('w-'+s).innerHTML=taschbar.map(k=>`<option value="${k}">${TITANEN[k].n}</option>`).join('');$('w-'+s).addEventListener('change',e=>{H[s]=e.target.value;merke();tasche()})}
function tasche(){
 $('w-a').value=H.a;$('w-b').value=H.b;const p=[H.a,H.b],kann=new Set(p.flatMap(k=>TITANEN[k].kann)),off=offen(),ja=off.filter(f=>geht(f,p)),nein=off.filter(f=>!geht(f,p));
 $('hindernisse').innerHTML=HINDERNISSE.map(([k,t])=>{const wer=Object.keys(TITANEN).filter(x=>TITANEN[x].kann.includes(k)),hat=p.filter(x=>wer.includes(x)),nur=wer.some(x=>!TITANEN[x].tasche);
  return`<li class="${hat.length?'ja':'nein'}"><b>${hat.length?'Geht':'Fehlt'}</b><span>${t}<small>${hat.length?'mit '+[...new Set(hat)].map(x=>TITANEN[x].n).join(' und '):nur?TITANEN[wer[0]].n+' vor Ort übernehmen, passt nicht in die Tasche':'wechseln zu '+wer.map(x=>TITANEN[x].n).join(', ')}</small></span></li>`}).join('');
 $('paarkopf').textContent=!off.length?'Alle Fundstücke, für die du einen Titanen brauchst, sind abgehakt.':H.a===H.b?`Zweimal derselbe Titan: ${ja.length} von ${off.length} offenen Verstecken erreichbar.`:`${ja.length} von ${off.length} offenen Verstecken sind mit diesem Paar erreichbar.`;
 $('paarliste').innerHTML=ja.map(f=>`<li><a href="#${f.o}">${f.n}</a> <small>${PLAETZE[f.p].n}</small></li>`).join('');
 const w={};nein.forEach(f=>{const x=f.t.filter(y=>!y.split('|').some(z=>p.includes(z))).map(tn).join(' + ');(w[x]=w[x]||[]).push(f)});
 $('wechsel').innerHTML=Object.entries(w).sort((a,b)=>b[1].length-a[1].length).map(([k,f])=>`<li><b>${k}</b> für ${f.map(x=>`<a href="#${x.o}">${x.n}</a>`).join(', ')}</li>`).join('')||'<li>Kein Wechsel nötig.</li>';
}
$('bestes').addEventListener('click',()=>{const f=offen();let m=-1;for(let i=0;i<taschbar.length;i++)for(let j=i+1;j<taschbar.length;j++){const n=f.filter(x=>geht(x,[taschbar[i],taschbar[j]])).length;if(n>m){m=n;H.a=taschbar[i];H.b=taschbar[j]}}merke();tasche()});

// Mojo-Rechner und Prozentzähler
const STUFEN={crash:CRASHSTUFEN,...Object.fromEntries(Object.entries(TITANEN).map(([k,t])=>[k,t.mojo]))},sname=k=>k==='crash'?'Crash':TITANEN[k].n,stand=k=>Math.min(STUFEN[k].length,H.stufen[k]||0);
$('m-wer').innerHTML=Object.keys(STUFEN).map(k=>`<option value="${k}">${sname(k)}</option>`).join('');
$('m-wer').addEventListener('change',e=>{H.ziel=e.target.value;merke();mojo()});
$('m-mal').addEventListener('change',e=>{H.mal=+e.target.value;merke();mojo()});
const schritt=d=>{const k=H.ziel;H.stufen[k]=Math.max(0,Math.min(STUFEN[k].length,stand(k)+d));merke();mojo();prozent()};
$('m-weniger').addEventListener('click',()=>schritt(-1));$('m-mehr').addEventListener('click',()=>schritt(1));
function mojo(){const k=H.ziel,s=STUFEN[k],n=stand(k),rest=s.slice(n).reduce((a,b)=>a+b,0),r=Math.ceil(rest/(400*H.mal));
 $('m-wer').value=k;$('m-mal').value=H.mal;$('m-stand').textContent=`${n} von ${s.length}`;$('m-weniger').disabled=!n;$('m-mehr').disabled=n===s.length;
 $('m-aus').innerHTML=!rest?`<b>${sname(k)} ist voll verbessert.</b>`:`<b>Noch ${zahl(rest)} Mojo.</b> Nächste Stufe: ${zahl(s[n])}. ${k==='yuktopus'?'Yuktopus kommt nicht ins Kolosseum. Sammle mit ihm vor der Schule.':`Das sind ${zahl(r)} ${r===1?'Runde':'Runden'} im Kolosseum zu je ${zahl(400*H.mal)} Mojo.`}`}
const zaehl=(l,f)=>l.filter(f).length;
function prozent(){const ms=new Set(ORTE.filter(x=>P['o:'+x.id]).flatMap(x=>x.me)).size,nb=zaehl(NEBEN,x=>P['s:mission-'+x[0]]),g=zaehl(FUNDE,f=>f.a==='gold'&&P['s:'+f.i]),c=stand('crash'),t=Object.keys(TITANEN).reduce((a,k)=>a+stand(k),0),s=ms+nb+g+c+t;
 $('proz').textContent=(s/165*100).toLocaleString('de-DE',{maximumFractionDigits:1})+' %';$('punkte').textContent=`${s} von 165 Punkten`;
 $('teile165').innerHTML=[['Missionen',ms,23],['Freiwillige',nb,50],['Goldene Früchte',g,14],['Crash-Stufen',c,18],['Titanen-Stufen',t,60]].map(([n,a,b])=>`<div><dt>${n}</dt><dd><progress max="${b}" value="${a}" aria-label="${n}"></progress><span>${a}/${b}</span></dd></div>`).join('')}

const naechster=()=>ORTE.find(x=>!P['o:'+x.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 document.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',!!P['s:'+b.dataset.f]));
 document.querySelectorAll('[data-z]').forEach(z=>{const a=z.dataset.z,l=a==='neben'?NEBEN.map(x=>'s:mission-'+x[0]):FUNDE.filter(f=>f.a===a).map(f=>'s:'+f.i);z.textContent=`${zaehl(l,k=>P[k])} von ${l.length}`});
 ORTE.forEach(x=>$(x.id).classList.toggle('fertig',!!P['o:'+x.id]));
 const f=zaehl(ORTE,x=>P['o:'+x.id]),w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 tasche();mojo();prozent();
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
const setze=(k,v)=>{P[k]=v;beruehrt.add(k);zeige();sichern()};
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;setze(k,e.target.checked)});
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-f]');if(b)setze('s:'+b.dataset.f,!P['s:'+b.dataset.f])});

// Suche. Sprünge leeren sie zuerst, damit das Ziel sichtbar ist
const texte=ORTE.map(x=>[$(x.id),$(x.id).textContent.toLowerCase()]);
function suche(){const q=$('q').value.trim().toLowerCase(),w=q.split(/\s+/).filter(Boolean);let n=0;
 texte.forEach(([e,t])=>{const j=w.every(y=>t.includes(y));e.hidden=!j;n+=j});
 document.querySelectorAll('.akt').forEach(a=>a.hidden=!!q);$('treffer').textContent=q?(n?`${n} ${n===1?'Station':'Stationen'}`:'Nichts gefunden. Probier einen Titanen oder Ort.'):''}
const leere=()=>{if($('q').value){$('q').value='';suche()}};
$('q').addEventListener('input',suche);
const zeig=id=>{const z=$(id);if(!z)return;leere();for(let d=z.closest('details');d;d=d.parentElement.closest('details'))d.open=true;z.scrollIntoView()};
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1);if($(id)){e.preventDefault();zeig(id);history.replaceState(null,'','#'+id)}});
$('weiter').addEventListener('click',()=>zeig((naechster()||ORTE.at(-1)).id));

// Weltkarte: Ort antippen zeigt seine Stationen in Reihenfolge
let gewaehlt='';
function ort(k){gewaehlt=gewaehlt===k?'':k;document.querySelectorAll('[data-ort]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ort===gewaehlt));
 document.querySelectorAll('#grossekarte .k-ort').forEach(g=>g.classList.toggle('ziel',g.dataset.p===gewaehlt));
 const p=PLAETZE[gewaehlt],l=p?ORTE.filter(x=>x.r.includes(gewaehlt)):[],f=FUNDE.filter(x=>x.p===gewaehlt&&!P['s:'+x.i]).length;
 $('ortinfo').innerHTML=p?`<h3>${p.n}</h3><p class="klein">${p.k}. ${f?f+' offene Fundstücke':'Keine offenen Fundstücke'}</p><ol>${l.map(x=>`<li><a href="#${x.id}">${x.n}</a> <small>${x.m}</small></li>`).join('')}</ol>`:'<p>Tippe einen Ort an. Du siehst dann, wann dich die Handlung dorthin führt.</p>'}
$('ortwahl').addEventListener('click',e=>{const b=e.target.closest('button');if(b)ort(b.dataset.ort)});
$('grossekarte').addEventListener('click',e=>{const g=e.target.closest('.k-ort');if(g)ort(g.dataset.p)});
gewaehlt='x';ort('x');

// Mitlaufende Karte am PC
const mit=id=>{const x=o(id);if(!x||$('mitkarte').dataset.o===id)return;$('mitkarte').dataset.o=id;$('mitkarte').innerHTML=`<p class="funk">${x.m}</p>${G.karte(x.r,'Weg der Station '+x.n)}<p class="klein">${x.r.map(r=>PLAETZE[r].n).join(' → ')}</p>`};
mit((naechster()||ORTE[0]).id);
const sicht=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&mit(e.target.id)),{rootMargin:'-30% 0px -60% 0px'});ORTE.forEach(x=>sicht.observe($(x.id)));

window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});
(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
zeige();
// Ausschnitt des Titelbilds auf dem Handy, Zahlen an das eigene Bild anpassen (etwa quadratisch, Hauptmotiv in der Mitte)
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'600 60 520 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
