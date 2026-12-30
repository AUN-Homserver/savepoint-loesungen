{
const $=i=>document.getElementById(i),KEY='crashnk-fortschritt-v1',HKEY='crashnk-hilfen-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let H={};try{H=JSON.parse(localStorage.getItem(HKEY))||{}}catch{}
const hilfe=()=>{try{localStorage.setItem(HKEY,JSON.stringify(H))}catch{}};
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t,c='')=>`<label class="ck ${c}"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const mz=s=>s==null?'?':Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const li=a=>a.map(s=>`<li>${s}</li>`).join('');
const nr=id=>ORTE.findIndex(o=>o.id===id)+1,ort=id=>ORTE.find(o=>o.id===id);

// ---------- Stationen ----------
const medaillen=k=>{const z=STRECKEN[k].z;return `<dl class="zeiten">${['Saphir','Gold','Platin'].map((n,i)=>`<div class="zt${i}"><dt>${n}</dt><dd>${mz(z[i])}</dd></div>`).join('')}</dl>`};
const kasten={
 r:o=>`<ol>${li(o.s)}</ol>${o.ab?`<div class="ab"><h4>Abkürzungen</h4><ul>${li(o.ab)}</ul></div>`:''}${o.tipp?`<p class="tipp">${o.tipp}</p>`:''}<p class="hin"><a href="#${o.id}marke">Buchstaben und Relikt auf dieser Strecke</a></p>`,
 b:o=>`<div class="duell">${o.kisten?`<figure>${GRAFIK.kisten(o)}<figcaption>Mehrfachkisten in einer Runde. Nur Reihenfolge und Seite, nicht maßstäblich.</figcaption></figure>`:''}<ol>${li(o.s)}</ol>${o.ab?`<div class="ab"><h4>Abkürzung</h4><ul>${li(o.ab)}</ul></div>`:''}<p class="lohn"><b>Lohn:</b> ${o.lohn}</p>${o.ende?`<details><summary>Beide Enden (verrät die Geschichte)</summary><p>Nach der Niederlage explodiert Velo vor Wut. Er war nur ein Anzug, in dem ein winziger echter Velo sitzt.</p><p><b>Team Bandicoot:</b> Velo überlässt ihnen sein Reich. Crash überlegt kurz, selbst Kaiser zu werden, gibt es dann aber zurück. Dafür schickt Velo sie zur Erde.</p><p><b>Team Cortex:</b> Cortex und Velo streiten um das Zepter, dabei geht es kaputt. Das Team strandet auf Terra, wo Tiny zum König erklärt wird.</p></details>`:''}</div>`,
 m:o=>`<div class="zwei"><figure>${GRAFIK.buchstaben(o)}<figcaption>Eine Runde, von Start bis Ziel. Nur Reihenfolge und Seite, nicht maßstäblich.</figcaption></figure><dl class="cnk">${o.bu.map((b,i)=>`<div><dt class="b${i}">${'CNK'[i]}</dt><dd>${b[1]}</dd></div>`).join('')}</dl></div>${o.zw?`<p class="tipp">${o.zw}</p>`:''}<div class="relikt"><h4>Relikt-Rennen</h4>${medaillen(o.str)}<p class="anz"><b>${STRECKEN[o.str].k}</b> Zeitkisten in drei Runden. Alle zerstört: 10 Sekunden Abzug.</p><ul>${li(o.ki)}</ul>${STRECKEN[o.str].zweifel?`<p class="tipp">${STRECKEN[o.str].zweifel}</p>`:''}<p class="hin"><button type="button" data-rechne="${o.str}">Zeit ausrechnen</button><a href="#${o.str}">Strecke und Abkürzungen</a></p></div>`,
 a:o=>`<div class="arena"><p class="uhr"><b>${o.zeit}</b><span>Minuten auf ${o.wo}</span></p>${GRAFIK.kristall()}</div><ol>${li(o.s)}</ol><p class="lohn"><b>Lohn:</b> eine lila Marke.</p>`,
 c:o=>`<div class="cup ${o.farbe}">${GRAFIK.edelstein()}<ol class="folge">${li(o.cup)}</ol></div><ul>${li(o.s)}</ul><p class="lohn"><b>Lohn:</b> ${o.preis}.</p>`,
 x:o=>`${o.str==='hyper'?medaillen('hyper'):''}<ol>${li(o.s)}</ol>${o.str==='hyper'?`<p class="tipp">${STRECKEN.hyper.zweifel}</p>`:''}`
};
const artname={r:'Trophäe',b:'Bossrennen',m:'Marke und Relikt',a:'Kristallarena',c:'Cup mit drei Rennen',x:'Extra'};
$('orte').innerHTML=WELTEN.map(w=>`<div class="welt w-${w.id}" id="w-${w.id}"><header>${GRAFIK.planet(w.id)}<div><p class="weltart">${w.art}</p><p class="weltname" role="heading" aria-level="3">${w.n}</p></div><p class="weltstand" data-welt="${w.id}"></p><p class="weltt">${w.t}</p></header>${ORTE.filter(o=>o.w===w.id).map(o=>`<article class="ort a-${o.art}" id="${o.id}"><div class="kopf"><div><p class="art">${o.auf?'Bossrennen auf '+o.auf:artname[o.art]}</p><h3>${nr(o.id)}. ${o.n}</h3></div>${ck('o:'+o.id,'Erledigt','fertigk')}</div>${o.acht?`<p class="acht"><b>Vorher wissen:</b> ${o.acht}</p>`:''}${kasten[o.art](o)}</article>`).join('')}</div>`).join('');
$('route').innerHTML=WELTEN.map(w=>`<li><a href="#w-${w.id}" class="w-${w.id}">${GRAFIK.planet(w.id)}<span>${w.id==='rueckreise'?'Rückreise':w.id==='tresor'?'Tresor':w.id==='zitadelle'?'Zitadelle':w.n}<small data-welt="${w.id}"></small></span></a></li>`).join('');

// ---------- Übrige Abschnitte ----------
$('g-ablauf').innerHTML=GRAFIK.ablauf();$('g-rutschen').innerHTML=GRAFIK.rutschen();$('g-schwere').innerHTML=GRAFIK.schwere;
const balken=v=>`<span class="balken" role="img" aria-label="${['','','','mittel','gut','sehr gut'][v]}">${[1,2,3,4,5].map(i=>`<i class="${i<=v?'an':''}"></i>`).join('')}</span>`;
$('fahrer').innerHTML=['bandicoot','cortex'].map(t=>`<div class="team ${t}"><h4>Team ${t==='bandicoot'?'Bandicoot':'Cortex'}</h4><table><thead><tr><th>Fahrer</th><th>Antritt</th><th>Spitze</th><th>Lenkung</th></tr></thead><tbody>${FAHRER.filter(f=>f.t===t).map(f=>`<tr><th scope="row">${f.n}<small>${f.k}</small></th><td>${balken(f.b)}</td><td>${balken(f.v)}</td><td>${balken(f.l)}</td></tr>`).join('')}</tbody></table></div>`).join('');
$('extras').innerHTML=EXTRAS.map(e=>`<div><dt>${e[0]}</dt><dd>${e[1]}<span>Mit 10 Wumpas: ${e[2]}.</span></dd></div>`).join('');
$('bossliste').innerHTML=ORTE.filter(o=>o.art==='b').map(o=>`<li><a href="#${o.id}">${o.n.replace('Boss: ','')}</a><span class="wo">${o.auf}</span><p>${o.kurz}</p></li>`).join('');
$('leute').innerHTML=PERSONEN.map(p=>`<li>${ck('s:fahrer-'+p[0],`<b>${p[1]}</b> ${p[2]}`)}</li>`).join('');
$('ortfrei').innerHTML=ORTFREI.map(p=>`<li>${ck('s:frei-'+p[0],`<b>${p[1]}</b> ${p[2]}`)}</li>`).join('');
$('quellliste').innerHTML=QUELLEN.map(q=>`<li><a href="${q[1]}" rel="noopener">${q[0]}</a><span>${q[2]}</span></li>`).join('');
$('unsicher').innerHTML=li(UNSICHER);

// ---------- Sammelliste, je Team eigene Haken ----------
const ARENEN=ORTE.filter(o=>o.art==='a'),zelle=(k,t)=>`<td>${ck(k,`<span class="nurvor">${t}</span>`,'nur')}</td>`;
const TEAMS=[['bandicoot','Team Bandicoot'],['cortex','Team Cortex']];
$('listen').innerHTML=TEAMS.map(([t,tn])=>`<div class="liste" id="liste-${t}"><table class="matrix"><caption>${tn}</caption><thead><tr><th>Strecke</th><th>Pokal</th><th>Marke</th><th>Relikt</th><th>Platin</th></tr></thead><tbody>${Object.entries(STRECKEN).map(([k,s])=>`<tr><th scope="row">${s.n}</th>${k==='hyper'?'<td></td><td></td>':zelle(`s:${t}-trophaee-${k}`,'Trophäe '+s.n)+zelle(`s:${t}-marke-${k}`,'Marke '+s.n)}${zelle(`s:${t}-relikt-${k}`,'Relikt '+s.n)}${zelle(`s:${t}-platin-${k}`,'Platin '+s.n)}</tr>`).join('')}${ARENEN.map(a=>`<tr><th scope="row">${a.n.replace('Arena: ','')}</th><td></td>${zelle(`s:${t}-marke-${a.id}`,'Marke '+a.n)}<td></td><td></td></tr>`).join('')}</tbody></table>
 <div class="rest"><h4>Schlüssel und Edelsteine</h4><ul>${[['krunk','Schlüssel von Krunk'],['nash','Schlüssel von Nash'],['norm','Schlüssel von Norm'],['geary','Schlüssel von Geary']].map(([k,n])=>`<li>${ck(`s:${t}-schluessel-${k}`,n)}</li>`).join('')}${[['rot','Roter Edelstein'],['gruen','Grüner Edelstein'],['blau','Blauer Edelstein'],['lila','Lila Edelstein']].map(([k,n])=>`<li>${ck(`s:${t}-edelstein-${k}`,n)}</li>`).join('')}<li>${ck(`s:${t}-velo-eins`,'Velo besiegt, erstes Mal')}</li><li>${ck(`s:${t}-zepter`,'Zepter: Velo besiegt, zweites Mal')}</li></ul></div></div>`).join('');
$('teamwahl').innerHTML=TEAMS.map(([t,n])=>`<button type="button" data-team="${t}">${n}<small></small></button>`).join('');
const team=t=>{H.team=t;TEAMS.forEach(([x])=>{$('liste-'+x).hidden=x!==t;document.querySelector(`[data-team=${x}]`).setAttribute('aria-pressed',x===t)});hilfe()};
$('teamwahl').addEventListener('click',e=>{const b=e.target.closest('[data-team]');if(b)team(b.dataset.team)});team(H.team==='cortex'?'cortex':'bandicoot');

// ---------- Suche ----------
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss');
const texte=ORTE.map(o=>[o.id,norm($(o.id).textContent+' '+WELTEN.find(w=>w.id===o.w).n)]);
function suche(){const w=norm($('q').value).split(/\s+/).filter(Boolean);let n=0;
 texte.forEach(([id,t])=>{const da=w.every(x=>t.includes(x));$(id).hidden=!da;if(da)n++});
 document.querySelectorAll('.welt').forEach(x=>{x.hidden=![...x.querySelectorAll('.ort')].some(a=>!a.hidden)});
 $('treffer').textContent=!w.length?'':n?`${n} ${n===1?'Station':'Stationen'} gefunden`:'Nichts gefunden. Versuch es mit einem Streckennamen oder „Turbo“.'}
$('q').addEventListener('input',suche);
const leeren=()=>{if($('q').value){$('q').value='';suche()}};
const zu=id=>{const e=$(id);if(!e)return;if(e.closest('#orte'))leeren();e.scrollIntoView();history.replaceState(null,'','#'+id)};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();zu(a.getAttribute('href').slice(1));return}
 const r=e.target.closest('[data-rechne]');if(r){$('r-strecke').value=r.dataset.rechne;H.strecke=r.dataset.rechne;hilfe();[1,2,3].forEach(i=>anz[i]=0);rechne();zu('rechner')}});

// ---------- Relikt-Rechner ----------
const anz={1:0,2:0,3:0};
$('r-strecke').innerHTML=Object.entries(STRECKEN).map(([k,s])=>`<option value="${k}">${s.n}</option>`).join('');
if(STRECKEN[H.strecke])$('r-strecke').value=H.strecke;if(H.zeit)$('r-zeit').value=H.zeit;
$('r-kisten').innerHTML=[1,2,3].map(i=>`<div class="zaehler"><span class="tk">${i}</span><button type="button" data-z="-${i}" aria-label="Eine ${i}-Sekunden-Kiste weniger">−</button><output id="r-n${i}" aria-label="${i}-Sekunden-Kisten">0</output><button type="button" data-z="${i}" aria-label="Eine ${i}-Sekunden-Kiste mehr">+</button></div>`).join('');
const lies=t=>{const m=t.trim().match(/^(?:(\d{1,2})[:.])?(\d{1,3})(?:[,.:](\d{1,2}))?$/);if(!m)return null;const s=+m[2];if(m[1]&&s>59)return null;return (+m[1]||0)*60+s+(m[3]?+m[3].padEnd(2,'0')/100:0)};
const zf=s=>{const h=Math.round(Math.abs(s)*100),m=Math.floor(h/6000);return (s<0?'−':'')+m+':'+String(Math.floor(h%6000/100)).padStart(2,'0')+','+String(h%100).padStart(2,'0')};
const kom=x=>x.toFixed(2).replace('.',',');
function rechne(){const k=$('r-strecke').value,s=STRECKEN[k],uhr=document.querySelector('[name=r-art]:checked').value==='uhr',summe=anz[1]+anz[2]+anz[3],voll=!!s.k&&summe===s.k;
 $('r-kistenfeld').hidden=uhr;[1,2,3].forEach(i=>$('r-n'+i).textContent=anz[i]);
 if(!uhr&&voll)$('r-alle').checked=true;
 $('r-summe').textContent=s.k?`${summe} von ${s.k} Kisten, ${anz[1]+2*anz[2]+3*anz[3]} s angehalten`:`${summe} Kisten, ${anz[1]+2*anz[2]+3*anz[3]} s angehalten`;
 const roh=lies($('r-zeit').value),aus=$('r-aus');
 if(roh==null){aus.innerHTML=`<p class="r-leer">${$('r-zeit').value.trim()?'Diese Zeit kann ich nicht lesen. Schreib sie so: 2:04,50':'Trag oben eine Zeit ein, etwa 1:42,30.'}</p>`;return}
 const ab=uhr?0:anz[1]+2*anz[2]+3*anz[3],bonus=$('r-alle').checked?10:0,end=Math.max(0,roh-ab-bonus),namen=['Saphir','Gold','Platin'];
 let st=-1;s.z.forEach((z,i)=>{if(z!=null&&end<=z)st=i});
 const kann=s.z.map((z,i)=>[z,i]).filter(([z,i])=>z!=null&&i>st),naechst=kann[0];
 let rat='';if(naechst){const f=end-naechst[0],d=Math.ceil(f/3-1e-9);rat=`Bis ${namen[naechst[1]]} fehlen <b>${kom(f)} s</b>. Das schaffst du mit ${d===1?'einer Kiste':d+' Kisten'} zu 3 Sekunden mehr${bonus?'':f<=10?' oder mit dem Abzug für alle Kisten':''}.`}else rat=s.z[0]==null?'Das reicht, falls die unsichere Grenze stimmt.':'Besser geht es nicht. Dieses Relikt gehört dir.';
 const werte=s.z.filter(z=>z!=null),lo=Math.min(...werte,end)-8,hi=Math.max(...werte,end)+8,x=t=>4+92*(hi-t)/(hi-lo);
 aus.innerHTML=`<p class="r-rechnung">${zf(roh)}${ab?` − ${ab} s Kisten`:''}${bonus?' − 10 s Abzug':''}</p><p class="r-end st${st}"><b>${zf(end)}</b><span>${st<0?(s.z[0]==null?'Einstufung unklar':'Noch kein Relikt'):namen[st]}</span></p><div class="skala" aria-hidden="true">${s.z.map((z,i)=>z==null?'':`<i class="zt${i}" style="left:${x(z)}%"></i>`).join('')}<b style="left:${x(end)}%"></b></div><p>${rat}</p>${s.zweifel?`<p class="tipp">${s.zweifel}</p>`:''}`}
$('rechner').addEventListener('input',e=>{if(e.target.id==='r-strecke'){[1,2,3].forEach(i=>anz[i]=0);$('r-alle').checked=false}H.strecke=$('r-strecke').value;H.zeit=$('r-zeit').value;hilfe();rechne()});
$('rechner').addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(b){const v=+b.dataset.z,i=Math.abs(v),max=STRECKEN[$('r-strecke').value].k||99,s=anz[1]+anz[2]+anz[3];if(v>0?s<max:anz[i]>0)anz[i]+=Math.sign(v);if(v<0)$('r-alle').checked=false;rechne()}
 if(e.target.id==='r-null'){[1,2,3].forEach(i=>anz[i]=0);$('r-alle').checked=false;rechne()}});
rechne();

// ---------- Startturbo-Trainer: Drehzahl pumpen, bis die Ampel umspringt ----------
{let v=0,phase='ruhe',steigt=0,t0=0,letzt=0,lauf=0,serie=0,stufe=0;
 const teiler=62,nadel=$('t-nadel'),knopf=$('t-gas'),satz=$('t-satz'),lampen=[...document.querySelectorAll('#t-ampel i')];
 const mal=()=>{nadel.setAttribute('transform',`rotate(${-90+v*1.8} 110 110)`)};
 const sag=(t,c='')=>{satz.textContent=t;satz.className=c};
 const tempo=()=>$('t-langsam').checked?.55:1;
 function bild(t){const dt=Math.min(.05,(t-letzt)/1000)*tempo();letzt=t;t0+=dt;
  if(v<steigt)v=Math.min(steigt,v+dt*190);else{steigt=0;v=Math.max(0,v-dt*(stufe===2?22:34))}
  if(stufe===1&&!steigt&&v<teiler-14)stufe=3;if(v===0)stufe=0;
  const an=Math.min(3,Math.floor(t0/1.1));lampen.forEach((l,i)=>l.className=i<an?'rot':'');mal();
  if(t0>=4.4){phase='ruhe';lampen.forEach(l=>l.className='gruen');knopf.textContent='Neuer Start';
   if(v>=80){serie++;sag(`Voller Startturbo. ${serie} in Folge.`,'gut')}else if(v>=teiler){serie=0;sag('Kleiner Startturbo. Du warst etwas zu früh dran, die Nadel fiel schon wieder. Fang später an.','mittel')}else{serie=0;sag(stufe===3?'Kein Turbo: Der zweite Druck lag neben der Grenze zwischen Grün und Rot.':'Kein Turbo: Als die Ampel umsprang, stand die Nadel im grünen Bereich.','schlecht')}
   H.start=Math.max(H.start||0,serie);hilfe();$('t-best').textContent=H.start?`Beste Serie: ${H.start}`:'';return}
  lauf=requestAnimationFrame(bild)}
 const druck=()=>{if(phase==='ruhe'){phase='lauf';v=0;steigt=0;stufe=0;t0=0;letzt=performance.now();knopf.textContent='Gas (X)';sag('Ampel läuft. Erst antippen, dann noch einmal genau an der Grenze.');lauf=requestAnimationFrame(bild);return}
  if(stufe===0){stufe=1;steigt=84}else if(stufe===1&&!steigt){if(Math.abs(v-teiler)<=9){stufe=2;steigt=100}else stufe=3}};
 knopf.addEventListener('pointerdown',e=>{e.preventDefault();knopf.focus({preventScroll:true});druck()});
 knopf.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')){e.preventDefault();if(!e.repeat)druck()}});
 $('t-best').textContent=H.start?`Beste Serie: ${H.start}`:'';mal()}

// ---------- Fortschritt ----------
const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 document.querySelectorAll('[data-welt]').forEach(e=>{const a=ORTE.filter(o=>o.w===e.dataset.welt);e.textContent=`${a.filter(o=>P['o:'+o.id]).length} / ${a.length}`});
 TEAMS.forEach(([t])=>{const a=[...$('liste-'+t).querySelectorAll('[data-k]')];document.querySelector(`[data-team=${t}] small`).textContent=`${a.filter(c=>c.checked).length} / ${a.length}`});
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
(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
zeige();
window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});
// Ausschnitt des Titelbilds auf dem Handy
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'620 40 520 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
