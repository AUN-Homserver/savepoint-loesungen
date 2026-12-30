{
const $=i=>document.getElementById(i),KEY='baphomets-fluch-der-schlafende-drache-fortschritt-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const setze=(i,h)=>{$(i).innerHTML=h},liste=a=>a.map(x=>`<li>${x}</li>`).join(''),nummer=id=>ORTE.findIndex(o=>o.id===id)+1;

// Stationen
const wer=f=>f.split(' und ').map(x=>`<b class="${x.toLowerCase()}">${x}</b>`).join(' und ');
const station=(o,i)=>`<article class="ort" id="${o.id}"><h3>${i+1}. ${o.n}</h3>${ck('o:'+o.id,'Erledigt')}<p class="wer">Du spielst ${wer(o.f)}</p>
${o.w?`<div class="warn"><h4>Vorher wissen</h4>${o.w.map(x=>`<p>${x}</p>`).join('')}</div>`:''}
<div class="kern"><div><ol>${liste(o.s)}</ol>${o.k?`<div class="zug">${o.k.map(k=>`<button type="button" data-kiste="${k}">Kistenlotse: ${KISTEN.find(x=>x.id===k).n}</button>`).join('')}</div>`:''}</div>
<div class="neben">${(o.g||[]).map(g=>GRAFIK[g]).join('')}${o.m?`<div class="nimm"><h4>Mitnehmen</h4><ul>${o.m.map(m=>`<li>${m[1]}<small>${m[2]}</small></li>`).join('')}</ul></div>`:''}${o.t?`<div><h4>Tipps</h4><ul>${liste(o.t)}</ul></div>`:''}</div></div>
${o.a?`<div class="szenen">${o.a.map(a=>`<div class="szene"><h4>Aktionsszene: ${a[0]}</h4><p>${a[1]}</p><p>${a[2]}</p></div>`).join('')}</div>`:''}</article>`;
setze('orte',ETAPPEN.map(([id,n,u,f])=>`<div class="etappe" id="${id}" style="--farbe:${f}"><p role="heading" aria-level="2">${n}<span>${u}</span></p></div>`+ORTE.map((o,i)=>o.z===id?station(o,i):'').join('')).join(''));

// Feste Abschnitte
setze('hinweise',START.map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join(''));
setze('fehler',liste(FEHLER));
setze('etappen',ETAPPEN.map(([id,n,u,f])=>{const a=ORTE.filter(o=>o.z===id),v=nummer(a[0].id),b=nummer(a.at(-1).id);return `<li style="--farbe:${f}"><a href="#${id}">${n}<small>${u}</small><small>Station ${v} bis ${b}</small></a></li>`}).join(''));
const eintrag=(k,n,t,o)=>`<div class="ein">${ck(k,`<b>${n}</b><small>${t}</small>`)}<a href="#${o}" aria-label="Zu Station ${nummer(o)}">Station ${nummer(o)}</a></div>`;
setze('dingliste',ETAPPEN.map(([id,n,u])=>{const a=ORTE.filter(o=>o.z===id&&o.m);return a.length?`<div class="gruppe"><h3>${n}: ${u}</h3><div class="haken">${a.flatMap(o=>o.m.map(m=>eintrag(...m,o.id))).join('')}</div></div>`:''}).join(''));
setze('extraliste',EXTRAS.map(e=>eintrag(...e)).join(''));
setze('gefahrliste',ORTE.flatMap(o=>(o.a||[]).map(a=>`<tr><td><b>${a[0]}</b></td><td>${a[1]}</td><td>${a[2]}</td><td><a href="#${o.id}">Station ${nummer(o.id)}</a></td></tr>`)).join(''));
setze('quellliste',QUELLEN.map(([n,u,t])=>`<li><a href="${u}">${n}</a>: ${t}</li>`).join(''));
setze('unsicher',liste(UNSICHER));

const DINGE=ORTE.flatMap(o=>o.m||[]),naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 $('dzahl').textContent=`${DINGE.filter(d=>P[d[0]]).length} von ${DINGE.length} abgehakt.`;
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

// Suche, auch über englische Namen
const glatt=s=>s.toLowerCase().replace(/’/g,"'"),texte=ORTE.map(o=>glatt($(o.id).textContent+' '+(o.e||'')));
function suche(){
 const w=glatt($('q').value).split(/\s+/).filter(Boolean);let n=0;
 ORTE.forEach((o,i)=>{const da=w.every(x=>texte[i].includes(x));$(o.id).hidden=!da;if(da)n++});
 document.querySelectorAll('.etappe').forEach(a=>{a.hidden=w.length>0});
 $('qn').textContent=!w.length?'':n?`${n} ${n===1?'Station':'Stationen'} gefunden`:'Nichts gefunden. Versuch einen kürzeren Begriff.';
}
function leeren(){if($('q').value){$('q').value='';suche()}}
$('q').addEventListener('input',suche);
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))leeren()},true);

// Hilfen merken ihren Stand nur in diesem Browser: w Rätsel, z Zug je Rätsel, p Platte
const RKEY='baphomets-fluch-der-schlafende-drache-hilfen-v1';
let H={w:KISTEN[0].id,z:{},p:0};try{H={...H,...JSON.parse(localStorage.getItem(RKEY))}}catch{}
const merke=()=>{try{localStorage.setItem(RKEY,JSON.stringify(H))}catch{}};
const RICHT={h:['nach hinten',0],r:['nach vorn',180],re:['nach rechts',90],li:['nach links',270]};
const zuege=s=>s.startsWith('zu dir')?[['ziehen',180,s.slice(7)]]:s.split(' ').map(x=>{const [,r,n]=x.match(/^(re|li|h|r)(\d+)$/);return [...RICHT[r],n==='0'?'ganz':n]});
const inWorten=s=>zuege(s).map(([w,,n])=>w==='ziehen'?`${n} zu dir ziehen`:`${n} ${w}`).join(', ');
setze('kwahl',KISTEN.map(k=>`<option value="${k.id}">${nummer(k.o)}. ${k.n}</option>`).join(''));
function kiste(){
 const k=KISTEN.find(x=>x.id===H.w)||KISTEN[0],n=k.z.length,i=Math.min(n,Math.max(0,H.z[k.id]||0));
 $('kwahl').value=k.id;
 setze('kziel',`<b>Ziel:</b> ${k.ziel}. ${k.d||''} ${k.b>1?'Mehrere Quellen, Felderzahlen können abweichen.':'Genaue Züge nur aus einer Quelle.'} <a href="#${k.o}">Zur Station</a>`);
 setze('kliste',k.z.map((z,j)=>`<li class="${j===i?'da':j<i?'war':''}">${z[0]}: ${inWorten(z[1])}</li>`).join(''));
 $('kzahl').textContent=i<n?`Zug ${i+1} von ${n}`:'Fertig';
 setze('kzug',i<n?`<strong>${k.z[i][0]}</strong><div class="pfeile">${zuege(k.z[i][1]).map(([w,g,a])=>`<span class="pfeil"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3L36 21H26V37H14V21H4Z" transform="rotate(${g} 20 20)"/></svg>${a}<small>${w==='ziehen'?'zu dir ziehen':w}</small></span>`).join('')}</div><p>${k.z[i][2]}</p>`:`<strong>${k.ziel}</strong><p>Geschafft, wenn alles so steht.</p>`);
 $('kzur').disabled=!i;$('kvor').textContent=i<n?'Weiter':'Von vorn';
}
const kgeh=d=>{const k=KISTEN.find(x=>x.id===H.w),i=H.z[H.w]||0;H.z[H.w]=d>0&&i>=k.z.length?0:Math.max(0,i+d);merke();kiste()};
$('kvor').addEventListener('click',()=>kgeh(1));$('kzur').addEventListener('click',()=>kgeh(-1));
$('kwahl').addEventListener('change',e=>{H.w=e.target.value;merke();kiste()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-kiste]');if(!b)return;leeren();H.w=b.dataset.kiste;merke();kiste();$('kisten').scrollIntoView();$('kwahl').focus({preventScroll:true})});

function platte(){
 const n=PLATTEN.length,i=Math.min(n,Math.max(0,H.p));
 setze('pliste',PLATTEN.map(([t],j)=>`<li class="${j===i?'da':j<i?'war':''}">${t}</li>`).join(''));
 $('pzahl').textContent=i<n?`Ansage ${i+1} von ${n}`:'Geschafft';
 setze('pzug',i<n?`<svg class="tier" viewBox="0 0 100 100" aria-hidden="true">${TIER[PLATTEN[i][0]]}</svg><strong>${PLATTEN[i][0]}</strong><p>${PLATTEN[i][1]||'Bis zur nächsten leeren Platte'}</p>`:'<strong>Drüben!</strong><p>Hochklettern und durch die Tür.</p>');
 $('pzur').disabled=!i;$('pvor').textContent=i<n?'Weiter':'Von vorn';
}
const pgeh=d=>{H.p=d>0&&H.p>=PLATTEN.length?0:Math.max(0,H.p+d);merke();platte()};
$('pvor').addEventListener('click',()=>pgeh(1));$('pzur').addEventListener('click',()=>pgeh(-1));

// Horus-Fähre: Seite 0 Start, 1 Ziel. Reihenfolge Mörder, Bruder, Zeuge
const LEUTE=['Mörder','Bruder','Zeuge'];let F;
const lage=()=>F.s.join('')+F.h,gefahr=(s,h)=>s[0]!==h&&(s[1]===s[0]||s[2]===s[0]);
function loesung(){ // kürzester sicherer Weg, liefert den nächsten Zug
 const alle=[{s:F.s,h:F.h,erst:null,n:0}],da=new Set([lage()]);
 while(alle.length){const a=alle.shift();if(a.s.every(x=>x))return a;
  for(const i of [0,1,2,-1]){if(i>=0&&a.s[i]!==a.h)continue;const s=[...a.s],h=1-a.h;if(i>=0)s[i]=h;const k=s.join('')+h;if(gefahr(s,h)||da.has(k))continue;da.add(k);alle.push({s,h,erst:a.erst??i,n:a.n+1})}}
}
function faehre(t){
 [0,1].forEach(u=>setze('ufer'+u,(F.h===u?'<span>Horus</span>':'')+LEUTE.map((l,i)=>F.s[i]===u?`<button type="button" data-l="${i}"${F.h!==u||F.ende?' disabled':''}>${l}</button>`:'').join('')));
 $('fzahl').textContent=`${F.n} von 7`;$('fmeld').textContent=t;$('fleer').disabled=$('ftipp').disabled=F.ende;
}
function fneu(){F={s:[0,0,0],h:0,n:0,ende:false};faehre('Tippe auf die Person, die Horus tragen soll.')}
function fahre(i){
 if(F.ende)return;F.h=1-F.h;if(i>=0)F.s[i]=F.h;F.n++;
 if(gefahr(F.s,F.h)){F.ende=true;return faehre(`Der Mörder ist mit ${F.s[1]===F.s[0]&&F.s[2]===F.s[0]?'beiden':F.s[1]===F.s[0]?'dem Bruder':'dem Zeugen'} allein. Beginn neu.`)}
 if(F.s.every(x=>x)){F.ende=true;return faehre('Bestanden, alle sind drüben.')}
 if(F.n>=7){F.ende=true;return faehre('Sieben Fahrten sind verbraucht. Beginn neu.')}
 faehre(i<0?'Horus ist leer übergesetzt.':`${LEUTE[i]} ist ${F.h?'am Ziel':'zurück am Start'}.`);
}
$('fluss').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b){fahre(+b.dataset.l);$('fleer').focus({preventScroll:true})}});
$('fleer').addEventListener('click',()=>fahre(-1));$('fneu').addEventListener('click',fneu);
$('ftipp').addEventListener('click',()=>{const l=loesung();if(F.n+l.n>7){$('fmeld').textContent='Mit den übrigen Fahrten geht es nicht mehr auf. Beginn neu.'}else fahre(l.erst)});

// Suchtext über eine neue Fassung der Seite retten
window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));
window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});

(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
kiste();platte();fneu();
zeige();
// Ausschnitt des Titelbilds auf dem Handy
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'600 74 540 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
