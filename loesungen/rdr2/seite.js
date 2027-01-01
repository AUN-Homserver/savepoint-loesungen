{
const $=i=>document.getElementById(i),KEY='red-dead-redemption-2-fortschritt-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const ort=id=>ORTE.find(o=>o.id===id),ehre=i=>EHRE.find(e=>e[0]===i);

// Stationen
const ehreck=e=>ck('e:'+e[0],`<b>${e[1]}</b><small>Letzte Gelegenheit: ${e[2]}</small>`);
const stueck=([i,n,o,m])=>ck('s:'+i,`<b>${n}</b>${m==='v'?' <em>verpassbar</em>':m==='e'?' <em>erst im Epilog</em>':''}<small>${o}</small>`);
const kampf=k=>`<dl class="kampf"><div><dt>Schwachpunkt</dt><dd>${k.s}</dd></div><div><dt>Taktik</dt><dd>${k.t}</dd></div></dl>`;
const beiOrt=id=>SAMMELN.flatMap(g=>g.l).filter(x=>x[4]===id);
let kap=0;
$('orte').innerHTML=ORTE.map((o,i)=>{let h='';if(o.k!==kap){kap=o.k;const[a,b,c]=KAPITEL[kap];h=`<header class="kapitel" id="kapitel${kap}"><svg class="hz" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">${HORIZONT[kap]}</svg><div><h2><small>${a}</small>${b}</h2><p>${c}</p></div></header>`}
 const st=beiOrt(o.id);
 return`${h}<article class="ort" id="${o.id}"><h3>${i+1}. ${o.n}</h3><ul class="missionen">${o.m.map(m=>`<li><b>${m[0]}</b> <span>(${m[1]})</span></li>`).join('')}</ul>${o.w?`<p class="warn"><b>Vorher lesen</b>${o.w}</p>`:''}<div class="inhalt${o.g?' mitbild':''}"><div><ol>${o.s.map(s=>`<li>${s}</li>`).join('')}</ol>${o.t?`<p class="tipp"><b>Tipp:</b> ${o.t}</p>`:''}${o.l?`<h4>Mitnehmen</h4><ul>${o.l.map(l=>`<li>${l}</li>`).join('')}</ul>`:''}</div>${o.g?`<figure>${G[o.g]()}</figure>`:''}</div>${o.b?`<h4>Kampf: ${KAEMPFE[o.b].n}</h4>${kampf(KAEMPFE[o.b])}`:''}${o.e?`<h4>Ehrenmissionen</h4><div class="liste">${o.e.map(e=>ehreck(ehre(e))).join('')}</div>`:''}${st.length?`<h4>Für die Sammelliste</h4><div class="liste">${st.map(stueck).join('')}</div>`:''}<div class="erledigt">${ck('o:'+o.id,'Erledigt')}</div></article>`}).join('');
$('kapitelwahl').innerHTML=Object.entries(KAPITEL).map(([k,[a,b]])=>`<a href="#kapitel${k}">${a.replace('Kapitel ','')}: ${b}</a>`).join('');

// Fristen, Ehre, Sammelliste, Kämpfe, Quellen
$('fristliste').innerHTML=FRISTEN.map(f=>`<li data-f="${f[0]}"><a href="#${f[0]}">${f[1]}</a><span>${f[2]}</span></li>`).join('');
$('ehreliste').innerHTML=EHRE.map(ehreck).join('');
$('sammelbox').innerHTML=SAMMELN.map(g=>`<details class="${g.l.some(x=>x[3]==='v')?'hatv':''}"><summary><b>${g.n}</b><span data-z="${g.i}"></span></summary><p>${g.x}</p><div class="liste">${g.l.map(x=>`<div class="fach${x[3]==='v'?' v':''}">${stueck(x)}${x[4]?`<a href="#${x[4]}" aria-label="Zur Station von ${x[1]}">Station</a>`:''}</div>`).join('')}</div></details>`).join('');
$('nurv').addEventListener('change',e=>$('sammelbox').classList.toggle('nurv',e.target.checked));
$('kampfliste').innerHTML=Object.values(KAEMPFE).map(k=>`<div class="gegner"><h3><a href="#${k.o}">${k.n}</a></h3><p class="klein">${KAPITEL[ort(k.o).k][0]}, ${ort(k.o).n}</p>${kampf(k)}</div>`).join('');
$('qliste').innerHTML=QUELLEN.map(q=>`<li><a href="${q[1]}" rel="noopener">${q[0]}</a><small>${q[2]}</small></li>`).join('');
$('uliste').innerHTML=UNSICHER.map(u=>`<li>${u}</li>`).join('');
$('z-duell').innerHTML=G.duell();

// Lageruhr
let uk=2;const offen=(w,h)=>w[4]<w[5]?h>=w[4]&&h<w[5]:h>=w[4]||h<w[5];
const zeit=w=>`${w[4]} bis ${w[5]} Uhr`;
$('wunschliste').innerHTML=WUENSCHE.map(w=>`<div data-wunsch="${w[0]}">${ck('l:'+w[0],`<b>${w[1]}: ${w[6]}</b><small>${w[7]}. ${w[8]}. ${zeit(w)}.</small>`)}</div>`).join('');
$('blatt').innerHTML=`<circle cx="100" cy="100" r="92" class="uz"/><path d="M100 100L8 100A92 92 0 0 0 192 100Z" class="uz-n" transform="rotate(180 100 100)" id="nacht"/>`+Array.from({length:8},(_,i)=>{const a=i*45*Math.PI/180;return`<text x="${(100+75*Math.sin(a)).toFixed(1)}" y="${(105-75*Math.cos(a)).toFixed(1)}" text-anchor="middle" class="uz-t">${i*3}</text>`}).join('')+`<path d="M100 100V44" class="uz-h" id="zeiger"/><circle cx="100" cy="100" r="7" class="g-rot-fl"/>`;
function uhr(){const h=+$('stunde').value;$('zeiger').setAttribute('transform',`rotate(${h*15} 100 100)`);$('stundentext').textContent=`${h} Uhr`;$('stunde').setAttribute('aria-valuetext',`${h} Uhr`);
 document.querySelectorAll('[data-uk]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.uk===uk));
 const box=$('wunschliste'),da=WUENSCHE.filter(w=>uk>=w[2]&&uk<=w[3]),jetzt=da.filter(w=>offen(w,h)&&!P['l:'+w[0]]);
 WUENSCHE.forEach(w=>{const e=box.querySelector(`[data-wunsch="${w[0]}"]`);e.hidden=!da.includes(w);e.classList.toggle('zu',!offen(w,h))});
 const n=WUENSCHE.filter(w=>P['l:'+w[0]]).length,namen=[...new Set(jetzt.map(w=>w[1]))];
 $('jetzt').textContent=namen.length?`Jetzt ansprechen: ${namen.join(', ')}`:'Um diese Zeit ist kein Wunsch offen.';
 $('fuenf').textContent=n>=5?`${n} Wünsche erfüllt. Das reicht für den Erfolg „Errand Boy“.`:`${n} von 5 Wünschen für den Erfolg „Errand Boy“ erfüllt.`}
$('stunde').addEventListener('input',uhr);document.querySelectorAll('[data-uk]').forEach(b=>b.addEventListener('click',()=>{uk=+b.dataset.uk;uhr()}));

// Lagerkasse
$('kassenliste').innerHTML=KASSE.map(k=>`<div data-kasse="${k[0]}">${ck('k:'+k[0],`<b>${k[1]}, ${k[2]} $</b><small>${k[3]}${k[4]?`. Braucht: ${KASSE.find(x=>x[0]===k[4])[1]}`:''}</small>`)}</div>`).join('');
const WEG=['leder','dutch','karte','med1','pro1','mun1','huhn','med2','pro2','mun2','med3','pro3','mun3','pferd','rest','boot'];
function kasse(){const hat=i=>P['k:'+i],g=Math.max(0,+$('geld').value||0),summe=KASSE.filter(k=>hat(k[0])).reduce((a,k)=>a+k[2],0),alle=KASSE.reduce((a,k)=>a+k[2],0);
 KASSE.forEach(k=>$('kassenliste').querySelector(`[data-kasse="${k[0]}"]`).classList.toggle('zu',!!k[4]&&!hat(k[4])&&!hat(k[0])));
 $('kbalken').style.width=summe/alle*100+'%';$('ksumme').textContent=summe===alle?'Alles ausgebaut.':`Ausgebaut für ${summe} $, es fehlen ${alle-summe} $.`;
 let r=g;const kauf=[];for(const i of WEG){const k=KASSE.find(x=>x[0]===i);if(hat(i)||k[4]&&!hat(k[4])&&!kauf.includes(k[4]))continue;if(k[2]>r)break;r-=k[2];kauf.push(i)}
 const n=WEG.find(i=>!hat(i)&&!kauf.includes(i)),name=i=>KASSE.find(x=>x[0]===i)[1],reise=['dutch','karte'].filter(i=>!hat(i)).reduce((a,i)=>a+KASSE.find(x=>x[0]===i)[2],0);
 $('krat').textContent=!n&&!kauf.length?'Nichts mehr zu kaufen.':kauf.length?`Mit ${g} $ jetzt kaufen: ${kauf.map(name).join(', ')}.${n?` Danach fehlen ${KASSE.find(x=>x[0]===n)[2]-r} $ für: ${name(n)}.`:''}`:`Als Nächstes: ${name(n)}. Es fehlen ${KASSE.find(x=>x[0]===n)[2]-r} $.`;
 $('kreise').textContent=reise?`Bis zur Schnellreise brauchst du noch ${reise} $.`:'Die Schnellreise ist frei.'}
$('geld').addEventListener('input',kasse);

// Duelltrainer: halten füllt den Ring, loslassen zieht, dann die Waffenhand treffen
let D=null,sieg=0,runden=0;
const ruf=t=>{$('ruf').textContent=t},fuell=v=>{$('ziehen').firstElementChild.style.width=v*100+'%'};
function fertig(gut,t){cancelAnimationFrame(D.raf);clearTimeout(D.uhr);$('hand').hidden=true;D=null;runden++;if(gut)sieg++;fuell(0);ruf(gut?'Entwaffnet!':'Getroffen. Du liegst am Boden.');$('urteil').textContent=`${t} ${sieg} von ${runden} gewonnen.`}
function halten(){if(D)return;D={ab:performance.now(),voll:1700+Math.random()*500,zieht:2500+Math.random()*1600,phase:1};$('urteil').textContent='';ruf('Ruhig halten …');
 const lauf=n=>{if(!D||D.phase!==1)return;const d=n-D.ab;D.v=Math.min(1,d/D.voll);fuell(D.v);if(D.v===1)ruf('Voll! Loslassen!');if(d>D.zieht)return fertig(false,'Zu lange gewartet.');D.raf=requestAnimationFrame(lauf)};D.raf=requestAnimationFrame(lauf)}
function ziehen(){if(!D||D.phase!==1)return;if(!(D.v>.15))return fertig(false,'Viel zu hastig gezogen.');D.phase=2;const ms=450+D.v*D.v*1500,h=$('hand');D.los=performance.now();h.style.left=54+Math.random()*26+'%';h.style.top=46+Math.random()*16+'%';h.hidden=false;h.focus({preventScroll:true});ruf('Auf die Waffenhand!');D.uhr=setTimeout(()=>fertig(false,D.v<1?'Der Ring war nicht voll, darum blieb kaum Zeit.':'Zu langsam gezielt.'),ms)}
const zk=$('ziehen');
zk.addEventListener('pointerdown',e=>{e.preventDefault();zk.focus({preventScroll:true});zk.setPointerCapture?.(e.pointerId);halten()});
['pointerup','pointercancel'].forEach(n=>zk.addEventListener(n,ziehen));zk.addEventListener('contextmenu',e=>e.preventDefault());
zk.addEventListener('keydown',e=>{if(e.key!==' '&&e.key!=='Enter')return;e.preventDefault();if(!e.repeat)halten()});
zk.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();ziehen()}});zk.addEventListener('blur',()=>{if(D?.phase===1)ziehen()});
const treffer=()=>{if(D?.phase===2)fertig(true,`Getroffen nach ${((performance.now()-D.los)/1000).toLocaleString('de-DE',{maximumFractionDigits:2})} Sekunden.`)};
$('hand').addEventListener('pointerdown',e=>{e.preventDefault();treffer()});$('hand').addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();treffer();zk.focus({preventScroll:true})}});$('hand').addEventListener('click',treffer);

const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 document.querySelectorAll('[data-f]').forEach(l=>l.classList.toggle('vorbei',!!P['o:'+l.dataset.f]));
 SAMMELN.forEach(g=>{document.querySelector(`[data-z="${g.i}"]`).textContent=`${g.l.filter(x=>P['s:'+x[0]]).length} von ${g.l.length}`});
 $('ehrezahl').textContent=`${EHRE.filter(e=>P['e:'+e[0]]).length} von ${EHRE.length} erledigt`;
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 uhr();kasse();
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();sichern()});

// Suche. Ein Sprung leert sie, damit das Ziel sichtbar ist
const texte=ORTE.map(o=>[$(o.id),$(o.id).textContent.toLowerCase().replace(/’/g,"'")]);
function suche(){const q=$('q').value.trim().toLowerCase().replace(/’/g,"'"),w=q.split(/\s+/).filter(Boolean);let n=0;
 texte.forEach(([e,t])=>{const j=w.every(x=>t.includes(x));e.hidden=!j;n+=j});
 document.querySelectorAll('.kapitel').forEach(e=>{e.hidden=!!q});
 $('treffer').textContent=q?(n?`${n} ${n===1?'Station':'Stationen'}`:'Nichts gefunden. Versuch einen Namen, einen Ort oder den englischen Titel.'):''}
$('q').addEventListener('input',suche);
const hin=id=>{if($('q').value){$('q').value='';suche()}$(id).scrollIntoView()};
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(!a)return;const id=a.getAttribute('href').slice(1);if($(id)){e.preventDefault();hin(id);history.replaceState(null,'','#'+id)}});
$('weiter').addEventListener('click',()=>hin((naechster()||ORTE.at(-1)).id));

window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});
(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
zeige();
// Ausschnitt des Titelbilds auf dem Handy: Reiter vor der Sonne
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'560 60 560 600':'0 0 1200 680');bild();addEventListener('resize',bild);
}
