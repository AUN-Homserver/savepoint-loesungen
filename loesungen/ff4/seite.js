{
const $=i=>document.getElementById(i),KEY='ff4-fortschritt-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const zahl=n=>typeof n==='number'?n.toLocaleString('de-DE'):n;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const TEILE=['',['Der dunkle Ritter','Von Baron bis zur Schlacht um Fabul'],['Der Paladin','Von Mysidia bis zum Turm von Zot'],['Die Unterwelt','Zwerge, Türme und Esper'],['Zum Mond','Vom Wal des Mondes bis Zeromus']];
$('orte').innerHTML=[1,2,3,4].map(a=>`<section id="teil${a}"><div class="band kap rot"><div class="in"><h2>${TEILE[a][0]}</h2><p>${TEILE[a][1]}</p></div></div>${ORTE.filter(o=>o.a===a).map(o=>`<article class="ort" id="${o.id}"><div class="in"><div class="oh"><h3>${ORTE.indexOf(o)+1}. ${o.n}${o.q?' <i>Optional</i>':''}</h3>${ck('o:'+o.id,'Erledigt')}</div><ul class="team" aria-label="Team">${o.p.split(' ').map(n=>`<li>${n}</li>`).join('')}</ul><div>${o.x?`<p class="x"><b>Ausrüstung abnehmen:</b> ${o.x}.</p>`:''}<ol>${o.s.map(s=>`<li>${s}</li>`).join('')}</ol>${o.t?`<p class="t"><b>Tipp:</b> ${o.t}</p>`:''}${o.w?`<p class="w"><b>Achtung:</b> ${o.w}</p>`:''}</div><div><h4>Schätze</h4><ul>${o.l.map(x=>`<li>${x}</li>`).join('')}</ul></div>${(o.b||[]).map(b=>`<div class="boss fen"><h4>${b[0]}</h4>${b[1]==='–'?'':`<span>${zahl(b[1])} HP${b[2]?', schwach gegen '+b[2]:''}</span>`}<p>${b[3]}</p></div>`).join('')}${(o.g||[]).map(g=>`<div class="gr">${GRAFIK[g]}</div>`).join('')}</div></article>`).join('')}</section>`).join('');
$('zeit').innerHTML=`<table><thead><tr><th scope="col">Figur</th>${ORTE.map((o,i)=>`<td><a href="#${o.id}" title="${o.n}" aria-label="${i+1}. ${o.n}">${i+1}</a></td>`).join('')}</tr></thead><tbody>${Object.entries(FIGUREN).map(([n,r])=>`<tr><th scope="row" title="${r}">${n}</th>${ORTE.map((o,i)=>{const d=o.p.split(' ').includes(n);return `<td class="${d?'da hell':''}" title="${d?n+': '+o.n:''}"></td>`}).join('')}</tr>`).join('')}</tbody></table>`;
$('zz').addEventListener('click',()=>{const h=$('zeit').hidden=!$('zeit').hidden;$('zz').textContent=h?'Übersicht zeigen':'Übersicht verbergen'});
$('sg').textContent=SAMMELN.length;
$('sam').innerHTML=SAMMELN.map(([n,t,o])=>ck('s:'+n,`<b>${n}</b> <a href="#${o}" style="color:#ffd95e">zum Fundort</a><small>${t}</small>`)).join('');
$('bl').tBodies[0].innerHTML=ORTE.flatMap(o=>(o.b||[]).filter(b=>b[1]!=='–').map(b=>`<tr><td><a href="#${o.id}">${b[0]}</a></td><td class="z">${zahl(b[1])}</td><td>${b[2]||'keine'}</td><td>${o.n}</td></tr>`)).join('');
const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]&&!$('q').value.trim()));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,s=SAMMELN.filter(x=>P['s:'+x[0]]).length,w=naechster();
 $('sn').textContent=s;$('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'In Baron beginnen';
 $('stand').textContent=f||s?`${f} von ${ORTE.length} Stationen, ${s} von ${SAMMELN.length} gesammelt`:'';
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();if(k[0]==='o'&&e.target.checked)$(k.slice(2)).scrollIntoView({block:'nearest'});sichern()});
$('weiter').addEventListener('click',()=>$((naechster()||ORTE.at(-1)).id).scrollIntoView());
(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
function suche(){const q=$('q').value.trim().toLowerCase();let n=0;ORTE.forEach(o=>{const t=!q||$(o.id).textContent.toLowerCase().includes(q);$(o.id).hidden=!t;if(t)n++});document.querySelectorAll('.kap').forEach(k=>k.hidden=!!q);$('qn').textContent=q?(n?n+(n===1?' Station':' Stationen')+' gefunden':'Nichts gefunden. Versuch den englischen Namen.'):'';zeige()}
$('q').addEventListener('input',()=>{suche();window.claude?.hot?.snapshot?.(()=>({q:$('q').value}))});
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]')&&$('q').value){$('q').value='';suche()}});
window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});
zeige();
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'600 40 520 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
