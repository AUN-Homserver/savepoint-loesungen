{
const $=i=>document.getElementById(i),KEY='legaia-fortschritt-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const zahl=n=>typeof n==='number'?n.toLocaleString('de-DE'):n;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const TEILE=['',['Königreich Drake','Der Nebel kommt, drei Ra-Seru erwachen'],['Sebucus-Inseln','Von Jeremi bis zu Dohatis Schloss'],['Königreich Karisto','Der Turm Sol, die Delilas und Jettes Festung'],['Das Finale','Juggernaut und die Heimat']];
const EL=Object.fromEntries(SERU.map(s=>[s[0],s[1]]));EL.Licht='#8a6400';
const el=e=>e?`<span class="el" style="background:${EL[e]}">Schwach: ${e}</span>`:'';
const boss=b=>`<div class="boss"><header><h4>${b[0]}</h4><span>${zahl(b[1])} HP</span>${el(b[2])}</header><p>${b[3]}</p></div>`;
$('orte').innerHTML=[1,2,3,4].map(a=>`<section id="teil${a}"><div class="band kap"><div class="in"><h2>${TEILE[a][0]}</h2><p>${TEILE[a][1]}</p></div></div>${ORTE.filter(o=>o.a===a).map(o=>`<article class="ort" id="${o.id}"><div class="in"><div class="kopf"><h3>${ORTE.indexOf(o)+1}. ${o.n}</h3>${o.q?'<span class="opt">Optional</span>':''}${o.v||o.p?`<p>${[o.p,o.v?'etwa Level '+o.v:''].filter(Boolean).join(', ')}</p>`:''}${ck('o:'+o.id,'Erledigt')}</div><div class="rest"><ol>${o.s.map(s=>`<li>${s}</li>`).join('')}</ol>${o.t?`<p class="t"><b>Tipp:</b> ${o.t}</p>`:''}${o.w?`<p class="w"><b>Achtung:</b> ${o.w}</p>`:''}<div class="beute"><h4>Schätze</h4><ul>${o.l.map(x=>`<li>${x}</li>`).join('')}</ul></div>${(o.g||[]).map(g=>`<div class="gr">${GRAFIK[g]}</div>`).join('')}${(o.b||[]).map(boss).join('')}</div></div></article>`).join('')}</section>`).join('');
$('sg').textContent=GEHEIM.length;
$('sam').innerHTML=[...new Set(GEHEIM.map(s=>s[0]))].map(g=>`<section><h3>${g}</h3>${GEHEIM.filter(s=>s[0]===g).map(s=>ck('s:'+s[0]+s[1],`<b>${s[1]}</b><small><a href="#${s[3]}">${s[2]}</a></small>`)).join('')}</section>`).join('');
$('sl').innerHTML=SERU.map(([e,f,z])=>`<div style="--e:${f}"><h3>${e}</h3><table><tbody>${z.map(x=>`<tr><td><b>${x[0]}</b></td><td class="z">${x[1]}</td><td>${x[2]}</td></tr>`).join('')}</tbody></table></div>`).join('');
$('baka').innerHTML=BAKA.map((b,i)=>`<li><b>${i+1}</b>${tasten(b,28)}</li>`).join('');
$('bl').innerHTML=ORTE.flatMap(o=>(o.b||[]).map(b=>`<tr><td><a href="#${o.id}">${b[0]}</a></td><td class="z">${zahl(b[1])}</td><td>${b[2]||'keine'}</td><td>${o.n}</td></tr>`)).join('');
// Arts-Trainer
let figur='Vahn',combo='trhthtl';
const ART={H:['Hyper Arts','Einfach eingeben, dann gelernt'],B:['Aus Büchern','Erst nach dem Lesen des Buchs'],S:['Super Arts','Mehrere Arts greifen ineinander'],M:['Miracle Art','Neun Blöcke, 99 AP']};
$('kreuz').innerHTML=['','h','','l','x','r','','t','c'].map(c=>c===''?'<span></span>':c==='x'?'<button data-p="x" aria-label="Letzte Eingabe löschen">Zurück</button>':c==='c'?'<button data-p="c">Leeren</button>':`<button data-p="${c}" aria-label="${WEG[c][0]}">${pfeil(c)}</button>`).join('');
function liste(){$('liste').innerHTML=['H','S','B','M'].map(t=>`<div><h3>${ART[t][0]} <small>${ART[t][1]}</small></h3>${ARTS[figur].filter(a=>a[3]===t).map(a=>`<div class="art"><label><input type="checkbox" data-k="a:${figur}:${a[2]}" aria-label="${a[0]} gelernt"></label><button data-c="${a[2]}"><b>${a[0]}</b><span>${[...a[2]].map(pfeil).join('')}</span><i>${a[1]} AP</i></button></div>`).join('')}</div>`).join('');zeige()}
function trainer(){
 $('leiste').innerHTML=combo?[...combo].map(pfeil).join(''):'Noch keine Eingabe';
 const alle=ARTS[figur].filter(a=>a[3]==='M'?combo===a[2]:combo.includes(a[2])),m=alle.find(a=>a[3]==='M');
 const ganz=alle.find(a=>a[2]===combo);let ap=0;if(ganz)ap=ganz[1];else alle.filter(a=>a[3]==='H'||a[3]==='B').forEach(a=>{for(let i=combo.indexOf(a[2]);i>=0;i=combo.indexOf(a[2],i+1))ap+=a[1]});
 const zeig=ganz&&ganz[3]!=='S'?[ganz]:[...alle].sort((a,b)=>(b[3]==='S')-(a[3]==='S'));
 $('treffer').innerHTML=zeig.length?`<p>${combo.length} Blöcke, zusammen ${ap} AP</p><ul>${zeig.map(a=>`<li class="${a[3]}"><b>${a[0]}</b>${a[3]==='S'?' (Super Art)':a[3]==='M'?' (Miracle Art)':''}</li>`).join('')}</ul>`:combo?`<p>${combo.length} Blöcke. Noch keine Art erkannt.</p>`:'';
}
$('wahl').addEventListener('click',e=>{const f=e.target.dataset.f;if(!f)return;figur=f;document.querySelectorAll('#wahl button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));combo=ARTS[f].find(a=>a[3]==='S')[2];liste();trainer()});
$('kreuz').addEventListener('click',e=>{const p=e.target.closest('[data-p]')?.dataset.p;if(!p)return;combo=p==='x'?combo.slice(0,-1):p==='c'?'':(combo+p).slice(0,12);trainer()});
$('liste').addEventListener('click',e=>{const c=e.target.closest('[data-c]')?.dataset.c;if(!c)return;combo=c;trainer();$('pad').scrollIntoView({block:'nearest'})});
const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]&&!$('q').value.trim()));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,s=GEHEIM.filter(x=>P['s:'+x[0]+x[1]]).length,w=naechster();
 $('sn').textContent=s;$('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'In Rim Elm beginnen';
 $('stand').textContent=f||s?`${f} von ${ORTE.length} Stationen, ${s} von ${GEHEIM.length} gesammelt`:'';
 document.documentElement.style.setProperty('--nebel',Math.max(0,1-f/ORTE.length).toFixed(2));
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
liste();trainer();
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'440 0 560 700':'0 0 1200 700');bild();addEventListener('resize',bild);
}
