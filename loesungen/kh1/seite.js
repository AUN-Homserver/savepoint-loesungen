{
const $=i=>document.getElementById(i),KEY='kingdom-hearts-fortschritt-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const setze=(i,h)=>{$(i).innerHTML=h},liste=a=>a.map(x=>`<li>${x}</li>`).join(''),nr=id=>ORTE.findIndex(o=>o.id===id)+1;
const zurStation=(id,w='Station')=>`<a href="#${id}">${w} ${nr(id)}</a>`;

// Stationen
const HILFE={start:['startplan','Zum Startplaner'],uhr:['uhr','Zur Uhrturm-Uhr'],buch:['buch','Zum Bücherlotsen']};
const boss=b=>`<div class="boss"><h4>${b[0]}</h4><dl><div><dt>HP</dt><dd>${b[1]}</dd></div><div><dt>Angriffspunkt</dt><dd>${b[2]}</dd></div></dl><p>${b[3]}</p></div>`;
const station=(o,i)=>`<article class="ort" id="${o.id}"><h3>${i+1}. ${o.n}</h3>${ck('o:'+o.id,'Erledigt')}
${o.w?`<div class="warn"><h4>Vorher wissen</h4>${o.w.map(x=>`<p>${x}</p>`).join('')}</div>`:''}
<div class="kern"><div><ol>${liste(o.s)}</ol>${o.x?`<a class="hin" href="#${HILFE[o.x][0]}">${HILFE[o.x][1]}</a>`:''}${o.c?`<div><h4>Schätze und Lohn</h4><ul>${liste(o.c)}</ul></div>`:''}${o.t?`<div><h4>Tipps</h4><ul>${liste(o.t)}</ul></div>`:''}</div>
<div>${(o.b||[]).map(boss).join('')}${(o.g||[]).map(g=>GRAFIK[g]).join('')}</div></div></article>`;
setze('orte',WELTEN.map(([id,n,u,f])=>`<div class="welt" id="${id}" style="--f:${f}"><div>${tuer(id,f)}<p role="heading" aria-level="2">${n}<span>${u}</span></p></div></div>`+ORTE.map((o,i)=>o.z===id?station(o,i):'').join('')).join(''));

// Feste Abschnitte
setze('hinweise',START.map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join(''));
setze('fehler',liste(FEHLER));
setze('verpasst',liste(VERPASST.map(([a,b,c])=>`<b>${a}</b>: ${c} (${zurStation(b)})`)));
setze('tueren',WELTEN.map(([id,n,u,f])=>{const a=ORTE.filter(o=>o.z===id),v=nr(a[0].id),b=nr(a.at(-1).id);return `<li data-w="${id}"><a href="#${id}">${tuer(id,f)}${n}<small>Station ${v}${b>v?' bis '+b:''}</small></a></li>`}).join(''));
const eintrag=([k,n,t,o])=>`<div class="ein">${ck(k,`<b>${n}</b><small>${t}</small>`)}${zurStation(o)}</div>`;
setze('sammlung',SAMMLUNG.map(([n,a])=>`<div class="gruppe"><h3>${n}</h3><div class="haken">${a.map(eintrag).join('')}</div></div>`).join(''));
const TF={blau:'#2f7fd0',rot:'#c8323c',gruen:'#3f9a4c',gelb:'#e3b21c',weiss:'#fff'};
setze('trio',TRIO.map(([f,n,w,a])=>`<div class="gruppe"><h3><span class="punkt" style="--f:${TF[f]}"></span>${n}, ${w}</h3><div class="haken">${a.map(([k,t])=>`<div class="ein">${ck(`s:trio-${f}-${k}`,t)}</div>`).join('')}</div></div>`).join(''));
setze('endliste',ck('e:welpen',ENDE[0])+ck('e:schloesser',ENDE[1])+ck('e:hades',ENDE[2]));
setze('bossliste',ORTE.flatMap(o=>(o.b||[]).map(b=>`<tr><td><b>${b[0]}</b></td><td data-n="HP">${b[1]}</td><td data-n="Angriffspunkt">${b[2]}</td><td>${zurStation(o.id)}</td></tr>`)).join(''));
setze('quellliste',QUELLEN.map(([n,u,t])=>`<li><a href="${u}">${n}</a>: ${t}</li>`).join(''));
setze('unsicher',liste(UNSICHER));
setze('uhrliste',UHR.map((_,i)=>(i+1)%12).map(h=>`<div class="ein">${ck('s:uhr-'+(h||12),`<b>Tür ${h||12}</b><small>${UHR[h]}</small>`)}</div>`).join(''));
const wk=n=>`s:welpen-${n}-${n+2}`;
setze('wliste',WELPEN.map(([n,w,t,b,o])=>`<div class="ein" data-n="${n}">${ck(wk(n),`<b>${n} bis ${n+2}: ${w}</b><small>${t}${b?` (${b})`:''}</small>`)}${zurStation(o)}</div>`).join(''));
setze('wwelt','<option value="">Alle Welten</option>'+[...new Set(WELPEN.map(w=>w[1]))].map(w=>`<option>${w}</option>`).join(''));

const SK=[...SAMMLUNG.flatMap(g=>g[1].map(x=>x[0])),...TRIO.flatMap(([f,,,a])=>a.map(x=>`s:trio-${f}-${x[0]}`))];
const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 document.querySelectorAll('[data-w]').forEach(l=>l.classList.toggle('zu',ORTE.every(o=>o.z!==l.dataset.w||P['o:'+o.id])));
 $('szahl').textContent=`${SK.filter(k=>P[k]).length} von ${SK.length} abgehakt. Welpen und Uhrturm zählen in ihren eigenen Abschnitten.`;
 welpen();uhr();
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
const glatt=s=>s.toLowerCase().replace(/[’']/g,''),texte=ORTE.map(o=>glatt($(o.id).textContent+' '+WELTEN.find(w=>w[0]===o.z)[1]+' '+(o.e||'')));
function suche(){
 const w=glatt($('q').value).split(/\s+/).filter(Boolean);let n=0;
 ORTE.forEach((o,i)=>{const da=w.every(x=>texte[i].includes(x));$(o.id).hidden=!da;if(da)n++});
 document.querySelectorAll('.welt').forEach(a=>{a.hidden=w.length>0});
 $('qn').textContent=!w.length?'':n?`${n} ${n===1?'Station':'Stationen'} gefunden`:'Nichts gefunden. Versuch einen kürzeren Begriff.';
}
function leeren(){if($('q').value){$('q').value='';suche()}}
$('q').addEventListener('input',suche);
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))leeren()},true);

// Welpen
function welpen(){
 const da=WELPEN.filter(w=>P[wk(w[0])]).length*3,l=LOHN.find(x=>x[0]>da);
 setze('wstand',`<b>${da} von 99 Welpen</b><progress max="99" value="${da}" aria-label="Gerettete Welpen"></progress>${l?`Noch ${l[0]-da} bis ${l[1]}.`:'Alle sind zu Hause.'}`);
 setze('lohn',LOHN.map(([n,t])=>`<li class="${da>=n?'da':''}"><b>${n}</b>${t}</li>`).join(''));
 const ort=$('wwelt').value,offen=$('woffen').checked;
 WELPEN.forEach(([n,w])=>{document.querySelector(`#wliste [data-n="${n}"]`).hidden=(ort&&w!==ort)||(offen&&!!P[wk(n)])});
}
$('wwelt').addEventListener('change',welpen);$('woffen').addEventListener('change',welpen);

// Hilfen merken ihren Stand nur in diesem Browser
const HKEY='kingdom-hearts-hilfen-v1';
let H={n:'schild',v:'stab',f:[1,1,1],std:20,min:0,b:0};try{H={...H,...JSON.parse(localStorage.getItem(HKEY))}}catch{}
const merke=()=>{try{localStorage.setItem(HKEY,JSON.stringify(H))}catch{}};

function uhr(){
 const h=H.std%12,pol=(g,r)=>[200+r*Math.sin(g*Math.PI/180),200-r*Math.cos(g*Math.PI/180)].map(x=>x.toFixed(1)).join(' ');
 const zeiger=(g,r)=>`<path class="zeiger" d="M200 200L${pol(g,r)}"/>`;
 setze('blatt',`<svg viewBox="0 0 400 400" role="img" aria-label="Zifferblatt, Tür ${h||12} ist offen"><circle class="rand" cx="200" cy="200" r="198"/><circle class="scheibe" cx="200" cy="200" r="184"/>${UHR.map((_,i)=>{const [x,y]=pol(i*30,144).split(' ').map(Number);return `<path class="${i===h?'offen':P['s:uhr-'+(i||12)]?'leer':'feldt'}" d="M${x-22} ${y+27}V${y-7}A22 22 0 0 1 ${x+22} ${y-7}V${y+27}Z"/><text x="${x}" y="${y+12}">${i||12}</text>`}).join('')}${zeiger(h*30+H.min/2,66)}${zeiger(H.min*6,96)}<circle cx="200" cy="200" r="10"/></svg>`);
 let n=0;while(n<12&&P['s:uhr-'+(((h+n)%12)||12)])n++;
 const z=(h+n)%12,rest=n*60-H.min;
 setze('uhrtext',`<strong>Tür ${h||12}: ${UHR[h]}</strong><p>${P['s:uhr-'+(h||12)]?'Schon geholt.':`Noch ${60-H.min} Minuten offen.`}</p>${n===12?'<p>Alle zwölf Kisten sind abgehakt.</p>':n?`<p>Nächste offene Belohnung: Tür ${z||12}, ${UHR[z]}, in ${rest>=60?`${Math.floor(rest/60)} Std. `:''}${rest%60} Min.</p>`:''}`);
}
for(const [i,m] of [['std',999],['min',59]]){$(i).value=H[i];$(i).addEventListener('input',e=>{H[i]=Math.min(m,Math.max(0,Math.floor(+e.target.value)||0));merke();uhr()})}

// Startplaner
const opt=(a,w)=>a.map(([k,n])=>`<option value="${k}"${String(k)===String(w)?' selected':''}>${n}</option>`).join('');
setze('fragen',FRAGEN.map(([f,a],i)=>`<div><label for="frage${i}">${f}</label><select id="frage${i}">${opt(a.map((x,j)=>[j,x]),H.f[i])}</select></div>`).join(''));
function planung(){
 const W=Object.entries(WAFFEN);if(H.v===H.n)H.v=W.find(([k])=>k!==H.n)[0];
 setze('nimm',opt(W,H.n));setze('opfer',opt(W.filter(([k])=>k!==H.n),H.v));
 const z=[0,1,2].map(j=>H.f.filter(x=>x===j).length),m=z.findIndex(x=>x>1);
 const tempo=['Du steigst am Anfang schnell auf und später langsamer.','Du steigst gleichmäßig auf.','Du steigst am Anfang langsam auf und später schneller.'][m<0?1:m];
 setze('planung',`<dl class="werte">${['Stärke','Abwehr','AP','MP','Tasche'].map((n,i)=>`<div><dt>${n}</dt><dd>${WERTE[H.n+'-'+H.v][i]}</dd></div>`).join('')}</dl><p><b>${tempo}</b></p><h4>Wann Sora wichtige Fähigkeiten lernt</h4><ul class="stufen">${[...LERNEN].sort((a,b)=>a[2][H.n]-b[2][H.n]).map(([n,t,s])=>`<li><b>Stufe ${s[H.n]}</b><span>${n}: ${t}</span></li>`).join('')}</ul>`);
}
$('startplan').addEventListener('change',e=>{const i=e.target.id;if(i==='nimm')H.n=e.target.value;else if(i==='opfer')H.v=e.target.value;else H.f[+i.slice(5)]=+e.target.value;merke();planung();$(i).focus({preventScroll:true})});

// Bücherlotse
function buch(){
 const n=BUECHER.length,i=Math.min(n,Math.max(0,H.b)),b=BUECHER[i];
 setze('bkarte',b?`Schritt ${i+1} von ${n}<strong>${b[0]}</strong><p><b>Woher:</b> ${b[1]}</p><p><b>Wohin:</b> ${b[2]}</p><p>${b[3]}</p>`:'Fertig<strong>Alle Bücher stehen</strong><p>Geh durch den Extraausgang zum Liftschacht. Senke dort zwei Plattformen mit Gravitas für Tornado-G und ganz oben Ultima-G.</p>');
 setze('bliste',BUECHER.map((x,j)=>`<li class="${j===i?'jetzt':j<i?'war':''}">${x[0]}</li>`).join(''));
 $('bzur').disabled=!i;$('bvor').textContent=b?'Weiter':'Von vorn';
}
const bgeh=d=>{H.b=d>0&&H.b>=BUECHER.length?0:Math.max(0,H.b+d);merke();buch()};
$('bvor').addEventListener('click',()=>bgeh(1));$('bzur').addEventListener('click',()=>bgeh(-1));

// Suchtext über eine neue Fassung der Seite retten
window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));
window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});

(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
planung();buch();
zeige();
// Ausschnitt des Titelbilds auf dem Handy
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'590 60 540 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
