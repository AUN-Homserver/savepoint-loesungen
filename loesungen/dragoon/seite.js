{
const $=i=>document.getElementById(i),KEY='lod-fortschritt-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const el=e=>`<span class="el" style="--c:${FARBE[e]||'#5b5360'}">${e}</span>`,zahl=n=>typeof n==='number'?n.toLocaleString('de-DE'):n;
const hp=b=>b[1]==='–'?'nur reden':zahl(b[1])+' HP';
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}" id="c-${k.replace(':','-')}"><span>${t}</span></label>`;
const NAMEN=['','Der Serdische Krieg','Platinschatten','Schicksal und Seele','Mond und Schicksal'],sOrt={};
ORTE.forEach(o=>(o.st||[]).forEach(n=>sOrt[n]=o.id));
$('discs').innerHTML=[1,2,3,4].map(d=>{const os=ORTE.filter(o=>o.d===d);return `<section id="disc${d}" class="disc"><div class="band kopf"><div class="in"><h2>Disc ${d}: ${NAMEN[d]}</h2><p>${os.length} Stationen. Gelb umrandet: Hier wartet ein Boss.</p><ul class="route">${os.map(o=>`<li><a href="#${o.id}" data-r="${o.id}" class="${o.b?'bk':''}">${o.n}</a></li>`).join('')}</ul></div></div>${os.map(o=>`<article class="ort" id="${o.id}"><div class="in"><div class="oh"><h3>${o.n}</h3>${ck('o:'+o.id,'Erledigt')}</div><div><ol>${o.s.map(s=>`<li>${s}</li>`).join('')}</ol>${o.t?`<p class="t">${o.t}</p>`:''}${o.w?`<p class="w"><b>Achtung:</b> ${o.w}</p>`:''}</div><div>${o.l?`<h4>Schätze</h4><ul>${o.l.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${o.st?`<h4>Stardust</h4>${o.st.map(n=>ck('s:'+n,`<b>${n}</b> ${STARS[n]}`)).join('')}`:''}</div>${o.g?`<div class="gr">${GRAFIK[o.g]}</div>`:''}${o.b?`<div class="gr"><h4>${o.b.length>1?'Bosse':'Boss'}</h4>${o.b.map(b=>`<div class="boss"><b>${b[0]}</b> · ${hp(b)}<br>${el(b[2])}${FARBE[b[3]]&&b[3]!=='verschieden'?'schwach gegen '+el(b[3]):''}<p>${b[4]}</p></div>`).join('')}</div>`:''}</div></article>`).join('')}</section>`}).join('');
$('g-element').innerHTML=GRAFIK.element;
$('sg').innerHTML=STARS.map((s,n)=>n?`<a href="#${sOrt[n]}" data-s="${n}" title="${s}" aria-label="Stardust ${n}: ${s}">${n}</a>`:'').join('');
const PREISE=[[10,'Physical Ring','+50 % HP'],[20,'Amulet','doppelte MP'],[30,'Wargod’s Sash','+50 % SP'],[40,'Rainbow Earring','Schutz vor allen Leiden'],[50,'Vanishing Stone','Zugang zu Faust']];
$('sr').innerHTML=PREISE.map(p=>`<div data-p="${p[0]}"><b>${p[0]}</b>${p[1]}<br>${p[2]}</div>`).join('');
$('bl').innerHTML=[1,2,3,4].map(d=>{const bs=ORTE.filter(o=>o.d===d).flatMap(o=>(o.b||[]).filter(b=>b[1]!=='–').map(b=>[...b,o.id])),m=Math.max(...bs.map(b=>b[1]));return `<div><h3>Disc ${d}</h3>${bs.map(b=>`<a class="br" href="#${b[5]}"><span>${b[0]}</span><span><i style="--c:${FARBE[b[2]]||'#5b5360'};width:${b[1]/m*100}%"></i></span><span>${zahl(b[1])}</span></a>`).join('')}</div>`}).join('');
$('fl2').innerHTML=FIG.map(f=>`<div class="fig"><h3>${f.n} ${el(f.e)}</h3><p>${f.r}</p><div>${f.add.length?`<table><thead><tr><th>Addition</th><th>Ab Level</th><th>Eingaben</th><th>Schaden</th><th>SP</th></tr></thead><tbody>${f.add.map(a=>`<tr><td>${a[0]}</td><td>${a[4]}</td><td>${a[1]}</td><td class="z">${a[3]} %<i style="width:${a[3]/6}%"></i></td><td class="z">${a[2]}<i class="sp" style="width:${a[2]/2.04}%"></i></td></tr>`).join('')}</tbody></table>`:'<p>Greift mit dem Bogen an. SP pro Schuss steigen mit dem Drachenlevel.</p>'}</div><div><table><thead><tr><th>Dragoon-Magie</th><th>Level</th><th>MP</th><th>Wirkung</th></tr></thead><tbody>${f.mag.map(m=>`<tr>${m.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('').replace(/<td>([^<]*)<\/td><td>(\d)<\/td>/g,'<td>$1</td><td>$2</td>')}</tbody></table></div><p><b>Waffen (Angriff):</b> ${f.w}</p></div>`).join('');

const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>{const x=!!P['o:'+o.id];$(o.id).classList.toggle('fertig',x&&!$('q').value.trim())});
 document.querySelectorAll('[data-r]').forEach(a=>a.classList.toggle('ok',!!P['o:'+a.dataset.r]));
 document.querySelectorAll('[data-s]').forEach(a=>a.classList.toggle('ok',!!P['s:'+a.dataset.s]));
 let n=0;for(let i=1;i<=50;i++)if(P['s:'+i])n++;$('sn').textContent=n;
 document.querySelectorAll('[data-p]').forEach(p=>p.classList.toggle('ok',n>=+p.dataset.p));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s in Seles';
 $('stand').textContent=f||n?`${f} von ${ORTE.length} Orten, ${n} von 50 Stardust`:'';
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();if(k[0]==='o'&&e.target.checked)$(k.slice(2)).scrollIntoView({block:'nearest'});sichern()});
$('weiter').addEventListener('click',()=>{const w=naechster()||ORTE.at(-1);$(w.id).scrollIntoView()});
(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;const neu=Object.keys(P).some(k=>P[k]!==fern[k]);if(neu)sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();

function suche(){const q=$('q').value.trim().toLowerCase();let n=0;ORTE.forEach(o=>{const t=!q||$(o.id).textContent.toLowerCase().includes(q);$(o.id).hidden=!t;if(t)n++});document.querySelectorAll('.disc .kopf').forEach(k=>k.hidden=!!q);$('qn').textContent=q?(n?n+(n===1?' Ort':' Orte')+' gefunden':'Nichts gefunden. Versuch den englischen Namen.'):'';zeige()}
$('q').addEventListener('input',()=>{suche();window.claude?.hot?.snapshot?.(()=>({q:$('q').value}))});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&$('q').value){$('q').value='';suche()}});
window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});

// Additions-Trainer
const cv=$('cv'),c=cv.getContext('2d'),alle=FIG.flatMap(f=>f.add.map(a=>({n:f.n.split(' /')[0]+': '+a[0],k:a[1],konter:f.n!=='Kongol'&&!/Madness|Blazing|5-Ring|Omni|Hammer Spin/.test(a[0]),name:a[0]})));
$('wahl').innerHTML=alle.map((a,i)=>`<option value="${i}">${a.n} (${a.k}×)</option>`).join('');
let sp=null,raf=0;const DAUER=950,FENSTER=85,ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
function quadrat(r,w,f,b){c.save();c.translate(320,200);c.rotate(w);c.strokeStyle=f;c.lineWidth=b;c.strokeRect(-r,-r,2*r,2*r);c.restore()}
function mal(t=0,rot=false,blitz=''){c.fillStyle=blitz||'#6d1226';c.fillRect(0,0,640,400);quadrat(44,0,'#fff3c4',7);if(sp){const f=1-t;quadrat(44+150*f,ruhig?0:f*2.6,rot?'#ff5a4a':'#7cc4ff',6)}c.fillStyle='#fff';c.font='700 24px "Alegreya Sans",sans-serif';c.textAlign='left';c.fillText(sp?`Treffer ${sp.i+1} von ${sp.a.k}`:'',20,36)}
function runde(now){sp.t0=now;sp.rot=sp.a.konter&&sp.i>0&&sp.i<sp.a.k-1&&Math.random()<.25}
function lauf(now){if(!sp)return;if(sp.t0===null)runde(now);const t=(now-sp.t0)/DAUER;if(t>1+FENSTER/DAUER)return ende('Zu spät! Addition abgebrochen.');mal(Math.min(t,1.05),sp.rot);raf=requestAnimationFrame(lauf)}
function ende(m){cancelAnimationFrame(raf);sp=null;mal();$('tm').textContent=m;$('los').textContent='Nochmal'}
function druck(o){if(!sp||sp.t0===null)return;const ab=performance.now()-sp.t0-DAUER;
 if(o!==sp.rot)return ende(sp.rot?'Konter! Bei Rot musst du Kreis drücken.':'Falsche Taste: Hier war X dran.');
 if(ab<-FENSTER)return ende('Zu früh! Addition abgebrochen.');if(ab>FENSTER)return ende('Zu spät! Addition abgebrochen.');
 $('tm').textContent=Math.abs(ab)<30?'Perfekt!':'Getroffen!';if(++sp.i>=sp.a.k)return ende(sp.a.name+'! Addition komplett.');sp.t0=null}
$('los').addEventListener('click',()=>{cancelAnimationFrame(raf);sp={a:alle[+$('wahl').value],i:0,t0:null,rot:false};$('tm').textContent='Achte nur auf die Quadrate …';$('los').textContent='Neu starten';raf=requestAnimationFrame(lauf)});
$('bx').addEventListener('pointerdown',()=>druck(false));$('bo').addEventListener('pointerdown',()=>druck(true));cv.addEventListener('pointerdown',()=>druck(false));
document.addEventListener('keydown',e=>{if(!sp||e.repeat||/INPUT|SELECT/.test(e.target.tagName))return;const k=e.key.toLowerCase();if(k==='x'||k===' '){e.preventDefault();druck(false)}else if(k==='o'){e.preventDefault();druck(true)}});
mal();zeige();
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'520 0 560 620':'0 0 1200 620');bild();addEventListener('resize',bild);
}
