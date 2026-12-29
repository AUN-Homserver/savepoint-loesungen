{
const $=i=>document.getElementById(i),KEY='ff5-fortschritt-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const zahl=n=>typeof n==='number'?n.toLocaleString('de-DE'):n;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const kri=(a,b)=>`<svg viewBox="0 0 60 90" aria-hidden="true"><path fill="${a}" d="M30 0l26 24v42L30 90 4 66V24z"/><path fill="${b}" d="M30 0v90L4 66V24zM30 26l26-2-26 66z" opacity=".55"/></svg>`;
const TEILE=['',['Wind und Wasser','Von Tycoon bis zum Kristall von Walz','#7be0b4','#fff'],['Feuer und Erde','Karnak, das weite Meer und die Ruinen von Ronka','#ffc36b','#fff'],['Galufs Welt','Von der Großen Brücke bis in X-Deaths Schloss','#cbb8ff','#fff'],['Die vereinte Welt','Vier Tafeln, zwölf Waffen, viele Geheimnisse','#9fd8ff','#fff'],['Die N-Zone','Der Riss zwischen den Welten','#ff9fb0','#fff']];
const boss=b=>`<div class="boss voll"><div><h4>${b[0]}</h4>${b[1]==='–'?'':`<span>${zahl(b[1])} HP</span>`}${b[2]?`<br><span>Schwach: ${b[2]}</span>`:''}</div><p>${b[3]}</p></div>`;
const flucht=`<div id="flucht" class="voll"><h4>Fluchtplaner</h4><p>Starte die Uhr mit dem Countdown im Spiel und hak die Truhen ab. Die Reihenfolge folgt dem Weg.</p><div class="kn"><span id="uhr" role="timer">10:00</span><button id="us">Uhr starten</button><button id="ur">Zurücksetzen</button></div><div id="kl">${KARNAK.map(([o,i,k],n)=>ck('k:'+n,`<b>${i}</b><small>${o}${k?'. Kampf: '+k:''}</small>`)).join('')}</div></div>`;
$('orte').innerHTML=[1,2,3,4,5].map(a=>`<section id="teil${a}"><div class="band kap"><div class="in">${kri(TEILE[a][2],TEILE[a][3])}<div><h2>${TEILE[a][0]}</h2><p>${TEILE[a][1]}</p></div></div></div>${ORTE.filter(o=>o.a===a).map(o=>`<article class="ort" id="${o.id}"><div class="in"><div class="nr"><b>${ORTE.indexOf(o)+1}</b></div><div class="oh"><h3>${o.n}${o.q?' <i>Optional</i>':''}</h3>${ck('o:'+o.id,'Erledigt')}</div><p class="ei">${o.p.split(' ').join(', ')}${o.v?`. Empfohlen: etwa Level ${o.v}`:''}</p><div class="haupt"><ol>${o.s.map(s=>`<li>${s}</li>`).join('')}</ol>${o.t?`<p class="t"><b>Tipp:</b> ${o.t}</p>`:''}${o.w?`<p class="w"><b>Achtung:</b> ${o.w}</p>`:''}</div><div class="neb"><h4>Schätze</h4><ul>${o.l.map(x=>`<li>${x}</li>`).join('')}</ul>${o.j?`<p class="job"><b>Neue Jobs:</b> ${o.j}</p>`:''}</div>${o.id==='karnak'?flucht:''}${(o.b||[]).map(boss).join('')}${(o.g||[]).map(g=>`<div class="gr voll">${GRAFIK[g]}</div>`).join('')}</div></article>`).join('')}</section>`).join('');
const KF={wind:'#35a878',wasser:'#2b86c5',feuer:'#e4572e',erde:'#b8842f'};
$('jl').innerHTML=Object.entries(KRISTALL).map(([k,[n,o]])=>`<div class="jk"><h3>${kri(KF[k],'#fff')}${n}: ${o}</h3><div class="g">${JOBS.filter(j=>j[2]===k).map(j=>ck('j:'+j[0],`<b>${j[0]}</b>${j[1]?` (auch ${j[1]})`:''}, gemeistert mit ${zahl(j[6])} ABP<small>${j[3]}. <b>Lohnt sich:</b> ${j[4]}, ab ${zahl(j[5])} ABP</small>`)).join('')}</div></div>`).join('');
$('sg').textContent=SAMMELN.length;
$('sam').innerHTML=[...new Set(SAMMELN.map(s=>s[0]))].map(g=>`<section><h3>${g}</h3>${SAMMELN.filter(s=>s[0]===g).map(s=>ck('s:'+s[0]+s[1],`<b>${s[1]}</b><small>${s[3]?`<a href="#${s[3]}">${s[2]}</a>`:s[2]}</small>`)).join('')}</section>`).join('');
$('bm').innerHTML=BLAU.map(b=>`<tr><td><b>${b[0]}</b></td><td class="z">${b[1]}</td><td>${b[2]}</td><td>${b[3]}</td></tr>`).join('');
$('bl').innerHTML=ORTE.flatMap(o=>(o.b||[]).filter(b=>b[1]!=='–').map(b=>`<tr><td><a href="#${o.id}">${b[0]}</a></td><td class="z">${zahl(b[1])}</td><td>${b[2]||'keine'}</td><td>${o.n}</td></tr>`)).join('');
// Karnak-Uhr
let ende=0,rest=600,takt=0;
const uhr=()=>{if(ende)rest=Math.max(0,(ende-Date.now())/1000);const r=Math.ceil(rest);$('uhr').textContent=Math.floor(r/60)+':'+String(r%60).padStart(2,'0');$('uhr').classList.toggle('eng',r<=180);if(ende&&!r)halt()};
function halt(){clearInterval(takt);ende=0;$('us').textContent=rest>0&&rest<600?'Weiter':'Uhr starten'}
$('us').addEventListener('click',()=>{if(ende){uhr();halt();return}if(rest<=0)rest=600;ende=Date.now()+rest*1000;takt=setInterval(uhr,250);$('us').textContent='Anhalten';uhr()});
$('ur').addEventListener('click',()=>{rest=600;halt();uhr();KARNAK.forEach((_,i)=>{P['k:'+i]=false;beruehrt.add('k:'+i)});zeige();sichern()});
const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]&&!$('q').value.trim()));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,s=SAMMELN.filter(x=>P['s:'+x[0]+x[1]]).length,w=naechster();
 $('sn').textContent=s;$('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Beim Meteor beginnen';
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
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'520 90 560 540':'0 0 1200 680');bild();addEventListener('resize',bild);
}
