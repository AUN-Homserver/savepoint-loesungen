{
const $=i=>document.getElementById(i),KEY='grandia-2-fortschritt-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const setze=(i,h)=>{$(i).innerHTML=h},liste=a=>a.map(x=>`<li>${x}</li>`).join(''),nr=id=>ORTE.findIndex(o=>o.id===id)+1;
const zurStation=(id,w='Station')=>`<a href="#${id}">${w} ${nr(id)}</a>`,zahl=n=>n.toLocaleString('de-DE');

// Stationen
const HILFE={poff:'Zum Poff-Nut-Zähler'};
const boss=b=>`<div class="boss"><h4>${b[0]}</h4><dl><div><dt>HP</dt><dd>${b[1]}</dd></div><div><dt>Schwäche</dt><dd>${b[2]}</dd></div></dl><p>${b[3]}</p>${b[4]?`<p class="beute"><b>Beute:</b> ${b[4]}</p>`:''}</div>`;
const station=(o,i)=>{
 const rechts=(o.b||[]).map(boss).join('')+(o.g||[]).map(g=>GRAFIK[g]).join(''),mehr=(o.c?`<div><h4>Schätze</h4><ul>${liste(o.c)}</ul></div>`:'')+(o.t?`<div><h4>Tipps</h4><ul>${liste(o.t)}</ul></div>`:'');
 return `<article class="ort" id="${o.id}"><h3>${i+1}. ${o.n}</h3>${ck('o:'+o.id,'Erledigt')}${o.l?`<p class="stufe">Richtstufe: ${o.l}</p>`:''}
${o.w?`<div class="warn"><h4>Vorher wissen</h4>${o.w.map(x=>`<p>${x}</p>`).join('')}</div>`:''}
<div class="kern"><div><ol>${liste(o.s)}</ol>${o.x?`<a class="hin" href="#${o.x}">${HILFE[o.x]}</a>`:''}${rechts?mehr:''}</div>${rechts||mehr?`<div>${rechts||mehr}</div>`:''}</div></article>`};
const bahn=id=>`<div class="bahn" data-b="${id}" aria-hidden="true"><i></i></div>`;
setze('orte',KAPITEL.map(([id,n,u])=>`<div class="kap" id="${id}"><div><p role="heading" aria-level="2">${n}<span>${u}</span></p>${bahn(id)}</div></div>`+ORTE.map((o,i)=>o.z===id?station(o,i):'').join('')).join(''));

// Feste Abschnitte
setze('hinweise',START.map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join(''));
setze('fehler',liste(FEHLER));
setze('verpasst',liste(VERPASST.map(([a,b,c])=>`<b>${a}</b>: ${c} (${zurStation(b)})`)));
setze('leistenbild',GRAFIK.leiste);
setze('kapitel',KAPITEL.map(([id,n])=>{const a=ORTE.filter(o=>o.z===id);return `<li><a href="#${id}"><b>${n}</b><small>Station ${nr(a[0].id)} bis ${nr(a.at(-1).id)}</small>${bahn(id)}</a></li>`}).join(''));
const eintrag=([k,n,t,o])=>`<div class="ein">${ck(k,`<b>${n}</b><small>${t}</small>`)}${zurStation(o)}</div>`;
setze('sammlung',SAMMLUNG.map(([n,a])=>`<div class="gruppe"><h3>${n}</h3><div class="haken">${a.map(eintrag).join('')}</div></div>`).join(''));
setze('pliste',POFF.map(eintrag).join(''));
setze('bossliste',ORTE.flatMap(o=>(o.b||[]).map(b=>`<tr><td><b>${b[0]}</b></td><td data-n="HP">${b[1]}</td><td data-n="Schwäche">${b[2]}</td><td>${zurStation(o.id)}</td></tr>`)).join(''));
setze('quellliste',QUELLEN.map(([n,u,t])=>`<li><a href="${u}">${n}</a>: ${t}</li>`).join(''));
setze('unsicher',liste(UNSICHER));

const SK=SAMMLUNG.flatMap(g=>g[1].map(x=>x[0]));
const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 document.querySelectorAll('[data-b]').forEach(b=>{const a=ORTE.filter(o=>o.z===b.dataset.b);b.style.setProperty('--p',a.filter(o=>P['o:'+o.id]).length/a.length)});
 $('szahl').textContent=`${SK.filter(k=>P[k]).length} von ${SK.length} abgehakt. Poff Nuts zählen in ihrem eigenen Abschnitt.`;
 const p=POFF.filter(x=>P[x[0]]).length,n=POFF.find(x=>!P[x[0]]);
 setze('pstand',`<b>${p} von ${POFF.length} Poff Nuts</b><progress max="${POFF.length}" value="${p}" aria-label="Gesammelte Poff Nuts"></progress>${p>=3?'Genug für Carro.':`Noch ${3-p} bis zu den drei für Carro.`}${n?` Nächste: ${n[1]}.`:''}`);
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();sichern()});
$('weiter').addEventListener('click',()=>{leeren();$((naechster()||ORTE.at(-1)).id).scrollIntoView()});

// Suche
const glatt=s=>s.toLowerCase().replace(/[’']/g,''),texte=ORTE.map(o=>glatt([o.n,o.e,KAPITEL.find(k=>k[0]===o.z)[1],$(o.id).textContent].join(' ')));
function suche(){
 const w=glatt($('q').value).split(/\s+/).filter(Boolean);let n=0;
 ORTE.forEach((o,i)=>{const da=w.every(x=>texte[i].includes(x));$(o.id).hidden=!da;if(da)n++});
 document.querySelectorAll('.kap').forEach(a=>{a.hidden=w.length>0});
 $('qn').textContent=!w.length?'':n?`${n} ${n===1?'Station':'Stationen'} gefunden`:'Nichts gefunden. Versuch einen kürzeren Begriff.';
}
function leeren(){if($('q').value){$('q').value='';suche()}}
$('q').addEventListener('input',suche);
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))leeren()},true);

// Hilfen merken ihren Stand nur in diesem Browser
const HKEY='grandia-2-hilfen-v1';
let H={figur:'Ryudo',sc:1000,m:{},best:0};try{H={...H,...JSON.parse(localStorage.getItem(HKEY))}}catch{}
const merke=()=>{try{localStorage.setItem(HKEY,JSON.stringify(H))}catch{}};

// Münzplaner: Stufen 1 bis 5 kosten 2u, u, 2u, 4u, 8u
const FAKTOR=[2,1,2,4,8],stufe=(f,i)=>H.m[f+i]??MOVES[f][i][3];
const kosten=(u,von,bis)=>FAKTOR.slice(von,bis).reduce((a,x)=>a+x*u,0);
setze('mfigur',Object.keys(MOVES).map(f=>`<option>${f}</option>`).join(''));$('mfigur').value=H.figur;$('msc').value=H.sc;
function muenzliste(){
 const f=H.figur;
 setze('mliste',MOVES[f].map(([n,sp,,min,t,frei],i)=>`<div class="move"><div><b>${n}</b><small>${t}. ${sp} SP${frei?', erst '+frei:''}</small></div><div><label for="mv${i}">Stufe</label><select id="mv${i}" data-m="${i}">${[0,1,2,3,4,5].slice(min).map(s=>`<option value="${s}"${s===stufe(f,i)?' selected':''}>${s||'nicht gelernt'}</option>`).join('')}</select></div><p id="mk${i}"></p></div>`).join(''));
 muenzen();
}
function muenzen(){
 const f=H.figur;let rest=0;
 MOVES[f].forEach(([,,u],i)=>{const s=stufe(f,i);rest+=kosten(u,s,5);
  let z=s;while(z<5&&kosten(u,s,z+1)<=H.sc)z++;
  $('mk'+i).innerHTML=s===5?'<b>Voll ausgebaut</b>':`Stufe ${s+1}: <b>${zahl(kosten(u,s,s+1))} SC</b>, bis 5: ${zahl(kosten(u,s,5))} SC<span class="${z>s?'reicht':''}">${z>s?`Dein Vorrat reicht bis Stufe ${z}.`:`Es fehlen ${zahl(kosten(u,s,s+1)-H.sc)} SC.`}</span>`});
 $('msumme').textContent=rest?`Alle Moves von ${f} voll auszubauen kostet noch ${zahl(rest)} SC.`:`Alle Moves von ${f} sind voll ausgebaut.`;
}
$('mfigur').addEventListener('change',e=>{H.figur=e.target.value;merke();muenzliste()});
$('msc').addEventListener('input',e=>{H.sc=Math.min(999999,Math.max(0,Math.floor(+e.target.value)||0));merke();muenzen()});
$('mliste').addEventListener('change',e=>{const i=e.target.dataset.m;if(i===undefined)return;H.m[H.figur+i]=+e.target.value;merke();muenzen()});
muenzliste();

// IP-Trainer: Leiste von 0 bis 100, COM bei 68, ACT bei 100. Zeiten in Sekunden
const COM=68,ruhig=matchMedia('(prefers-reduced-motion:reduce)');
const LAGEN=[['Gegner ganz nah',.35,34],['Gegner in mittlerer Entfernung',.8,58],['Gegner weit weg',1.3,84]];
let T=null,serie=0;
const tserie=()=>{$('tserie').textContent=`Serie ${serie}, Bestwert ${H.best}`};
const stelle=()=>{$('tgegner').style.left=Math.min(100,T.pos)+'%';$('theld').style.left=4+(T.lage[2]-10)*(T.schlag===null?0:Math.min(1,(T.zeit-T.schlag)/T.lage[1]))+'%'};
function ende(gut,text){
 T.laeuft=false;serie=gut?serie+1:0;if(serie>H.best){H.best=serie;merke()}
 $('ttext').textContent=text;$('ttext').className=gut?'gut':'schlecht';tserie();
 if(gut)$('tgegner').style.left='18%';
 $('tschlag').disabled=true;$('tstart').disabled=false;$('tstart').textContent='Nächste Runde';$('tstart').focus({preventScroll:true});
}
function schritt(dt){
 T.zeit+=dt;T.pos+=dt*(T.pos<COM?T.lauf:T.laden);stelle();
 if(T.pos>=100)return ende(false,T.schlag===null?'Zu lange gewartet. Der Gegner hat ausgeführt.':'Zu spät losgelaufen. Der Gegner war schneller.');
 if(T.schlag!==null&&T.zeit-T.schlag>=T.lage[1])return ende(T.pos>=COM,T.pos>=COM?'Abgebrochen! Der Gegner fällt weit zurück.':'Zu früh. Der Gegner war noch vor COM, da gibt es nichts abzubrechen.');
}
$('tstart').addEventListener('click',()=>{
 const lage=LAGEN[Math.floor(Math.random()*3)],t={lage,pos:Math.random()*22,zeit:0,schlag:null,lauf:20+Math.random()*12,laden:32/(1.5+Math.random()*1.3),laeuft:true};T=t;
 $('tlage').textContent=lage[0];$('tziel').style.left=lage[2]+'%';$('ttext').textContent='Die Leiste läuft.';$('ttext').className='';$('tstart').disabled=true;$('tschlag').disabled=false;$('tschlag').focus({preventScroll:true});stelle();
 let alt=performance.now(),rest=0;const takt=ruhig.matches?.2:0;
 const bild=jetzt=>{if(T!==t||!t.laeuft)return;const dt=Math.min(.1,(jetzt-alt)/1000);alt=jetzt;rest+=dt;if(rest>=takt){schritt(rest);rest=0}if(t.laeuft)requestAnimationFrame(bild)};
 requestAnimationFrame(bild);
});
$('tschlag').addEventListener('click',()=>{if(T?.laeuft&&T.schlag===null){T.schlag=T.zeit;$('tschlag').disabled=true;$('ttext').textContent='Ryudo läuft los.'}});
$('tziel').style.left='58%';$('tgegner').style.left='20%';$('theld').style.left='4%';tserie();

// Suchtext über eine neue Fassung der Seite retten
window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));
window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});

(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
zeige();
// Ausschnitt des Titelbilds auf dem Handy
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'576 40 548 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
