{
const $=i=>document.getElementById(i),KEY='medievil-fortschritt-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ru=n=>`<span class="ru" style="--c:${RUNE[n][0]};--t:${RUNE[n][1]}">${n}</span>`,R=s=>s.replace(/\[(\w+)\]/g,(m,n)=>RUNE[n]?ru(n):m);
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const TEILE=['','Aus dem Totenreich','Felder, Kürbisse und das Dorf','Durch Wald, Sumpf und Höhle','Zaroks Reich'];
$('rl').innerHTML=Object.keys(RUNE).map(ru).join(' ');
$('karte').innerHTML=karte();LEVEL.forEach(l=>{if(l.b)document.querySelector(`[data-m=${l.id}]`).classList.add('kb')});
$('level').innerHTML=[1,2,3,4].map(a=>{const ls=LEVEL.filter(l=>l.a===a),i0=LEVEL.indexOf(ls[0])+1;return `<section id="teil${a}" class="teil"><div class="band kap ${a%2?'orange':'gruen'}"><div class="in"><h2>${TEILE[a]}</h2><p>Level ${i0} bis ${i0+ls.length-1}</p></div></div>${ls.map(l=>`<article class="lv" id="${l.id}"><div class="in"><div class="oh"><h3>${LEVEL.indexOf(l)+1}. ${l.n} <small>${l.e}</small></h3><div class="cks">${l.k?ck('k:'+l.id,'Kelch'):''}${ck('o:'+l.id,'Erledigt')}</div></div><div><ol>${l.s.map(s=>`<li>${R(s)}</li>`).join('')}</ol>${l.t?`<p class="t">${l.t}</p>`:''}${l.w?`<p class="w"><b>Achtung:</b> ${l.w}</p>`:''}</div><div>${l.k?`<h4>Kelch</h4><p>${l.k}</p>`:''}${l.f?`<h4>Lebensflasche</h4>${l.f.map(n=>ck('f:'+n,FLASCHEN[n-1][0])).join('')}`:''}<h4>Beute</h4><ul>${l.l.map(x=>`<li>${x}</li>`).join('')}</ul></div>${(l.g||[]).map(g=>`<div class="gr">${GRAFIK[g]}</div>`+(g==='clown'?'<div class="gr" id="uebung"></div>':'')).join('')}${l.b?`<div class="boss"><h4>${l.b[0]}</h4><p>${l.b[1]}</p></div>`:''}</div></article>`).join('')}</section>`}).join('');
$('lohn').innerHTML=LOHN.map((x,i)=>{const[a,b]=x.split('|');return `<li><b>${i+1}</b>${a}<small>${b}</small></li>`}).join('');
$('fl').innerHTML=FLASCHEN.map(([t,o],i)=>`<div>${ck('f:'+(i+1),t+(o?` <a href="#${o}">zum Level</a>`:''))}</div>`).join('');
const zeile=w=>`<tr><td><b>${w[0]}</b></td><td>${w[2]}</td><td>${w[3]}</td></tr>`;
$('wn').innerHTML=WAFFEN.filter(w=>w[1]!=='fern').map(zeile).join('');$('wf').innerHTML=WAFFEN.filter(w=>w[1]==='fern').map(zeile).join('');

const naechster=()=>LEVEL.find(l=>!P['o:'+l.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 LEVEL.forEach(l=>$(l.id).classList.toggle('fertig',!!P['o:'+l.id]&&!$('q').value.trim()));
 document.querySelectorAll('[data-m]').forEach(a=>a.classList.toggle('ok',!!P['o:'+a.dataset.m]));
 const k=LEVEL.filter(l=>P['k:'+l.id]).length,f=LEVEL.filter(l=>P['o:'+l.id]).length,b=FLASCHEN.filter((_,i)=>P['f:'+(i+1)]).length,w=naechster();
 $('kn').textContent=k;[...$('lohn').children].forEach((x,i)=>{x.className=i<k?'ok':i===k?'dran':''});
 $('weiter').textContent=!w?'Zarok ist besiegt!':f?'Weiter: '+w.n:'Aus der Gruft steigen';
 $('stand').textContent=f||k||b?`${f} von 22 Leveln, ${k} von 20 Kelchen, ${b} von 9 Flaschen`:'';
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();if(k[0]==='o'&&e.target.checked)$(k.slice(2)).scrollIntoView({block:'nearest'});sichern()});
$('weiter').addEventListener('click',()=>$((naechster()||LEVEL.at(-1)).id).scrollIntoView());
(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
function suche(){const q=$('q').value.trim().toLowerCase();let n=0;LEVEL.forEach(l=>{const t=!q||$(l.id).textContent.toLowerCase().includes(q);$(l.id).hidden=!t;if(t)n++});document.querySelectorAll('.kap').forEach(k=>k.hidden=!!q);$('qn').textContent=q?(n?n+' Level gefunden':'Nichts gefunden. Versuch ein kürzeres Wort.'):'';zeige()}
$('q').addEventListener('input',()=>{suche();window.claude?.hot?.snapshot?.(()=>({q:$('q').value}))});
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]')&&$('q').value){$('q').value='';suche()}});
window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});

// Clown-Übung: 0 traurig, 1 halb gedreht, 2 lacht und dreht nach Ablauf zurück
const ZT=[8,14,2,11,5],ORT=['oben links','oben rechts','Mitte','unten links','unten rechts'],PL=['1/1','1/3','2/2','3/1','3/3'];let G=[0,0,0,0,0],U=[];
$('uebung').innerHTML=`<h4>Üben: Bring den Clown zum Lachen</h4><p>Jedes Gesicht braucht zwei Schläge. Alle fünf müssen gleichzeitig lachen.</p><div id="feld">${PL.map((p,i)=>`<button data-c="${i}" style="grid-area:${p}"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" fill="#fff"/><circle cx="21" cy="24" r="4"/><circle cx="39" cy="24" r="4"/><path class="mu" d="M17 44q13-14 26 0" fill="none" stroke="#000" stroke-width="4"/></svg></button>`).join('')}</div><p id="ut" aria-live="polite">Schlag das erste Gesicht.</p><small style="color:var(--mo)">Nutzt die Zeiten aus der Quelle. Im Spiel kommt noch der Weg zwischen den Platten dazu.</small>`;
function clown(){document.querySelectorAll('[data-c]').forEach((b,i)=>{b.className=['','halb','an'][G[i]];b.setAttribute('aria-label','Gesicht '+ORT[i]+': '+['traurig','halb gedreht','lacht'][G[i]]);b.querySelector('.mu').setAttribute('d',G[i]===2?'M17 38q13 14 26 0':G[i]?'M18 41h24':'M17 44q13-14 26 0')})}
$('feld').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;const i=+b.dataset.c;if(G.every(x=>x===2)){U.forEach(clearTimeout);G=[0,0,0,0,0]}
 if(G[i]===2)return;G[i]++;if(G[i]===2){clearTimeout(U[i]);U[i]=setTimeout(()=>{G[i]=0;$('ut').textContent='Das Gesicht '+ORT[i]+' ist wieder traurig.';clown()},ZT[i]*1000);
 if(G.every(x=>x===2)){U.forEach(clearTimeout);$('ut').textContent='Geschafft, der Clown lacht! Nochmal? Einfach weiterschlagen.'}else $('ut').textContent=G.filter(x=>x===2).length+' von 5 lachen.'}clown()});
clown();zeige();
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'560 20 560 640':'0 0 1200 660');bild();addEventListener('resize',bild);
}
