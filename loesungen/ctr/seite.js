{
const $=i=>document.getElementById(i),KEY='ctr-fortschritt-v1',HILF='ctr-hilfen-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
let H={};try{H=JSON.parse(localStorage.getItem(HILF))||{}}catch{}
H.zeit=H.zeit||{};
const hilfen=()=>{try{localStorage.setItem(HILF,JSON.stringify(H))}catch{}};
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
// zweite Anzeige eines Hakens, der woanders steht
const sp=(k,t)=>`<label class="ck"><input type="checkbox" data-sp="${k}"><span>${t}</span></label>`;
const nur=(k,t)=>`<label class="ck knapp"><input type="checkbox" ${k.startsWith('o:')?'data-sp':'data-k'}="${k}" aria-label="${t}"></label>`;
const li=a=>a.map(s=>`<li>${s}</li>`).join('');
const name=id=>ORTE.find(o=>o.id===id).n;
const MED=['Saphir','Gold','Platin'];
const relKey=o=>o.nurRelikt?'o:'+o.id:'s:relikt-'+o.id;

// Stationen
const ART={start:'Vorbereitung',strecke:'Strecke',boss:'Bossrennen',arena:'Kristallarena',cup:'Edelstein-Cup',plan:'Plan',extra:'Extra'};
const schluessel={nsanity:1,lostruins:2,glacier:3,citadel:4};
const marke=o=>{const m=o.marke;return `<section class="lauf"><h4>CTR-Marke <i class="chip f-${m.f}">${FARBEN[m.f]}</i></h4><p class="ab">Ab ${schluessel[o.hub]} Bossschlüssel${schluessel[o.hub]>1?'n':''}. C, T und R sammeln und Erster werden.</p>
<dl class="ctr">${['c','t','r'].map(b=>`<div><dt class="f-${m.f}">${b.toUpperCase()}</dt><dd>${m[b]}</dd></div>`).join('')}</dl>${sp('s:marke-'+o.id,'Marke geholt')}</section>`};
const relikt=o=>{const r=o.relikt,[g,a,b,c]=r.k;return `<section class="lauf"><h4>Reliktrennen</h4>${o.nurRelikt?'':`<p class="ab">Ab ${schluessel[o.hub]} Bossschlüssel${schluessel[o.hub]>1?'n':''}. Allein gegen die Uhr.</p>`}
<div class="uhr">${r.z.map((z,i)=>`<span class="m${i}"><b>${z}</b>${MED[i]}</span>`).join('')}</div>
<p class="kisten"><b>${g} Zeitkisten</b> (${a} × 1 s, ${b} × 2 s, ${c} × 3 s). Alle zerbrochen: 10 s Abzug.</p><ul>${li(r.s)}</ul>${o.nurRelikt?'':sp('s:relikt-'+o.id,'Relikt geholt')}</section>`};
const station=o=>{
 const tor=o.auf||(o.tor?`${o.tor} ${o.tor>1?'Trophäen':'Trophäe'}`:'Von Anfang an offen');
 return `<article class="ort a-${o.art}${o.f?' cup-'+o.f:''}" id="${o.id}"><header><p class="art">${ART[o.art]}</p><h3>${o.n}</h3><p class="tor">${o.art==='start'||o.art==='extra'||o.art==='plan'?'Wo':'Voraussetzung'}: ${tor}</p>${ck('o:'+o.id,o.haken||'Trophäe geholt')}</header>
<div class="koerper"><div>${o.zeit?`<p class="gross"><b>20</b> Kristalle in <b>${o.zeit}</b></p>`:''}${o.folge?`<ol class="folge">${o.folge.map(f=>`<li><a href="#${f}">${name(f)}</a></li>`).join('')}</ol>`:''}${o.ort?`<dl class="steck"><div><dt>Strecke</dt><dd>${o.ort}</dd></div><div><dt>Waffen</dt><dd>${o.waffe}</dd></div></dl>`:''}
${o.marke?'<h4>Trophäenrennen</h4>':''}<ol class="schritte">${li(o.s)}</ol>${o.lohn?`<p class="lohn"><b>Belohnung:</b> ${o.lohn}</p>`:''}</div>${o.marke?GRAFIK.runde(o):''}</div>
${o.relikt?`<div class="laeufe">${o.marke?marke(o):''}${relikt(o)}</div>`:''}</article>`};
$('legende').innerHTML=GRAFIK.legende();
$('orte').innerHTML=HUBS.map(h=>`<div class="hub" data-hub="${h.id}"><div class="hubkopf"><p class="hubname">${h.n}</p><p>${h.t}</p></div>${ORTE.filter(o=>o.hub===h.id).map(station).join('')}</div>`).join('');

// Vor dem Start
$('grundlagen').innerHTML=`<p class="vor">Diese Lösung gilt für das Original von 1999. In Nitro-Fueled sind Zeiten, Strecken und Figuren teils anders.</p>
<div class="themen">${GRUNDLAGEN.map(([t,p])=>`<div><h3>${t}</h3><ul>${li(p)}</ul></div>`).join('')}</div>
<div class="zeichnung"><figure>${GRAFIK.drift()}</figure><div><h3>So geht der Drift</h3><ol><li>Hüpf mit L1 oder R1, lenke dabei und <b>halte die Taste</b>. Bei der Landung rutscht das Kart.</li><li>Unten rechts füllt sich eine Leiste. Warte, bis sie <b>rot</b> ist und schwarzer Rauch kommt.</li><li>Drück jetzt kurz die <b>andere</b> Schultertaste. Das ist der erste Turbo.</li><li>Wiederhole das noch zweimal. Der dritte Turbo ist der stärkste.</li><li>Lass los und beginne sofort den nächsten Drift. Auf Geraden wechselst du links und rechts ab.</li></ol><p>Ist die Leiste ganz voll, gibt es eine Fehlzündung. Dann bringt dieser Drift nichts mehr. Driftest du ewig weiter, drehst du dich.</p></div></div>
<div class="zeichnung"><figure>${GRAFIK.sprung()}</figure><div><h3>Sprungturbo nach Flugzeit</h3><p>Hüpf im letzten Moment vor der Kante. Ab etwa zwei Drittel Sekunden in der Luft gibt es bei der Landung einen Turbo, ab 1,5 Sekunden den stärksten.</p><p>In der PAL-Fassung sind kleine Hüpfer etwas kürzer. Deshalb zählt der richtige Punkt an der Kante dort noch mehr.</p></div></div>
<h3>Typische Fehler</h3><ul class="fehler">${li(FEHLER)}</ul>`;
$('weltfeld').innerHTML=`<div class="zeichnung"><figure>${GRAFIK.welt()}</figure><div><h3>Hubwelten und Türen</h3><p>Die gelbe Zahl nennt, wie viele Bossschlüssel die Tür verlangt. Vom Strand kommst du zuerst nach Gem Stone Valley, von dort in die Lost Ruins.</p><p>Ist eine Trophäe geholt, bleibt das Tor dieser Strecke zu. Erst der Schlüssel des Bosses in dieser Welt öffnet es wieder, dann für Marke und Relikt.</p><p>Edelsteine, Relikte und Marken brauchst du nicht für das erste Rennen gegen Oxide. Dafür reichen 16 Trophäen und 4 Schlüssel.</p></div></div>
<div class="zeichnung"><figure>${GRAFIK.baum()}</figure><div><h3>Was schaltet was frei?</h3><p>Für das letzte Rennen brauchst du alle 18 Relikte. Eins davon liegt auf Turbo Track, und der öffnet erst mit allen fünf Edelsteinen. Du brauchst also auch alle 20 Marken.</p><p><b>Sinnvolle Reihenfolge:</b></p><ol><li>16 Trophäen und 4 Schlüssel, dann Oxide.</li><li>Marken und Relikte der 16 Strecken, Kristallarenen.</li><li>Slide Coliseum ab 10 Relikten.</li><li>Fünf Edelstein-Cups, dann Turbo Track.</li><li>Oxide zum zweiten Mal.</li></ol></div></div>`;

// Relikt-Zeiten
const sek=t=>{const m=String(t).trim().replace(',','.').match(/^(?:(\d+):)?(\d{1,3}(?:\.\d+)?)$/);if(!m)return null;const s=+m[2];if(m[1]&&s>=60)return null;return(+m[1]||0)*60+s};
const zahl=n=>n.toFixed(1).replace('.',',');
const urteil=o=>{const t=H.zeit[o.id];if(!t)return'';const s=sek(t);if(s===null)return'Bitte so eintragen: 1:05,3';const z=o.relikt.z.map(sek);let i=-1;z.forEach((g,n)=>{if(s<=g)i=n});
 return i===2?'Platin':i<0?`Noch ${zahl(s-z[0])} s bis Saphir`:`${MED[i]}, noch ${zahl(s-z[i+1])} s bis ${MED[i+1]}`};
$('zeitenfeld').innerHTML=`<p class="vor">Trag deine Endzeit nach allen Abzügen ein, zum Beispiel 1:05,3. Du siehst sofort, welches Relikt das ist und wie viel zum nächsten fehlt. Für 101 % muss überall mindestens Gold stehen.</p>
<div class="zeiten"><div class="zz zk" aria-hidden="true"><span>Strecke</span><span>Kisten</span>${MED.map(m=>`<span>${m}</span>`).join('')}<span>Deine Zeit</span><span></span></div>${STRECKEN.map(o=>`<div class="zz"><a href="#${o.id}">${o.n}</a><span class="zkis"><em>Kisten </em>${o.relikt.k[0]}</span>${o.relikt.z.map((z,i)=>`<span class="zt m${i}"><em>${MED[i]} </em>${z}</span>`).join('')}<input type="text" maxlength="8" data-zeit="${o.id}" aria-label="Deine Zeit auf ${o.n}" placeholder="0:00,0"><output id="u-${o.id}"></output></div>`).join('')}</div><p id="zeitstand" class="summe"></p><p>Deine Zeiten bleiben in diesem Browser gespeichert. Ein leeres Feld zählt nicht als Gold.</p>`;
const zeigeZeiten=()=>{let n=0,g=0;STRECKEN.forEach(o=>{const u=urteil(o);$('u-'+o.id).textContent=u;const s=sek(H.zeit[o.id]||'');if(s!==null){n++;if(s<=sek(o.relikt.z[1]))g++}});$('zeitstand').textContent=`${n} von 18 Zeiten eingetragen, ${g} davon mindestens Gold.`};
document.querySelectorAll('[data-zeit]').forEach(e=>{e.value=H.zeit[e.dataset.zeit]||'';e.addEventListener('input',()=>{const v=e.value.trim();if(v)H.zeit[e.dataset.zeit]=v;else delete H.zeit[e.dataset.zeit];hilfen();zeigeZeiten()})});zeigeZeiten();

// Bosse
$('bossfeld').innerHTML=`<p class="vor">Alle Bossrennen gehen über drei Runden, eins gegen eins. Bosse werfen nur nach hinten.</p><div class="bosse">${ORTE.filter(o=>o.art==='boss').map(o=>`<div><h3><a href="#${o.id}">${o.n}</a></h3><p><b>${o.ort}</b></p><p>Waffen: ${o.waffe}</p><p>Taktik: ${o.taktik}</p></div>`).join('')}</div>`;

// Sammelliste
$('sammelfeld').innerHTML=`<p class="vor">Haken hier und in den Stationen gehören zusammen. „Gold+“ setzt du, wenn das Relikt Gold oder Platin ist.</p>
<div class="liste"><div class="lz lk" aria-hidden="true"><span>Strecke</span><span>Marke</span><span>Relikt</span><span>Gold+</span></div>${STRECKEN.map(o=>`<div class="lz"><a href="#${o.id}">${o.marke?`<i class="punkt f-${o.marke.f}"></i>`:''}${o.n}</a>${o.marke?nur('s:marke-'+o.id,'Marke '+o.n):'<span class="leer">keine</span>'}${nur(relKey(o),'Relikt '+o.n)}${nur('s:gold-'+o.id,'Gold oder Platin '+o.n)}</div>`).join('')}</div>
<div class="zwei"><div><h3>Fahrer freischalten</h3>${FIGUREN.map(([k,n,w,e])=>ck('s:figur-'+k,`<b>${n}</b><small>${w}. Fahrweise: ${e}.</small>`)).join('')}</div><div><h3>Sonstiges</h3>${EXTRAS.map(([k,n,w])=>ck('s:extra-'+k,`<b>${n}</b><small>${w}</small>`)).join('')}<p>Neue Fahrer kannst du nicht im Abenteuer einsetzen, nur in den anderen Spielarten.</p></div></div>`;

// Geister, Codes, Quellen
$('geisterfeld').innerHTML=`<p class="vor">Zeiten der US-Fassung aus einer einzigen Quelle. Auf PAL können sie abweichen.</p><div class="liste geist"><div class="lz lk" aria-hidden="true"><span>Strecke</span><span>N. Tropy</span><span>Oxide</span></div>${STRECKEN.map(o=>`<div class="lz"><a href="#${o.id}">${o.n}</a>${['tropy','oxide'].map((g,i)=>`<label class="ck knapp"><input type="checkbox" data-k="g:${g}-${o.id}" aria-label="Geist von ${i?'Oxide':'N. Tropy'} auf ${o.n} geschlagen"><span>${GEISTER[o.id][i]}</span></label>`).join('')}</div>`).join('')}</div>`;
$('codefeld').innerHTML=`<p class="vor">Im Hauptmenü <b>L1 und R1 halten</b> und die Folge drücken. Gilt für die US- und die PAL-Fassung. Penta Penguin hat in Europa Bestwerte, in den USA nur Anfängerwerte.</p><dl class="codes">${CODES.map(([n,c])=>`<div><dt>${n}</dt><dd>${c}</dd></div>`).join('')}</dl>`;
$('quellenfeld').innerHTML=`<p>Diese Lösung ist aus mehreren Quellen zusammengestellt und nicht selbst durchgespielt. Freischaltungen, Relikt-Zeiten und Prozente sind mit dem nachgebauten Programmcode abgeglichen.</p><ul class="links">${QUELLEN.map(([n,u,w])=>`<li>${u?`<a href="${u}" rel="noopener">${n}</a>`:`<b>${n}</b>`}<span>${w}</span></li>`).join('')}</ul><h3>Unsichere Stellen</h3><ul class="unsicher">${li(UNSICHER)}</ul>`;

// Prozentrechner, folgt den Regeln im Programmcode
const zaehl=(a,k)=>a.filter(o=>P[k(o)]).length;
function prozent(){
 const st=STRECKEN.filter(o=>o.marke),v=a=>ORTE.filter(o=>o.art===a),o1=k=>'o:'+k.id;
 const z=[['Trophäen',zaehl(st,o1),16,2],['Bossschlüssel',zaehl(v('boss').filter(o=>!o.id.startsWith('oxide')),o1),4,1],['CTR-Marken der Strecken',zaehl(st,o=>'s:marke-'+o.id),16,1],['Lila Marken',zaehl(v('arena'),o1),4,1],['Edelsteine',zaehl(v('cup'),o1),5,1],['Relikte',zaehl(STRECKEN,relKey),18,2],['Oxide, erstes Rennen',+!!P['o:oxide1'],1,2],['Oxide, letztes Rennen',+!!P['o:oxide2'],1,1]];
 const g=zaehl(STRECKEN,o=>'s:gold-'+o.id),r=z[5][1];let s=z.reduce((a,x)=>a+x[1]*x[3],0);if(g===18&&r===18)s++;
 $('rechnerfeld').innerHTML=`<div class="tafel"><p class="anzeige"><b>${s}</b> %</p><p>von 101. Rechnet mit deinen Haken aus Rennkalender und Sammelliste.</p></div><table><thead><tr><th>Was</th><th>Stand</th><th>Prozent</th></tr></thead><tbody>${z.map(([n,a,b,p])=>`<tr><td>${n}</td><td>${a} von ${b}</td><td>${a*p} von ${b*p}</td></tr>`).join('')}<tr><td>Alle Relikte mindestens Gold</td><td>${g} von 18</td><td>${g===18&&r===18?1:0} von 1</td></tr></tbody></table>`;
}

const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 document.querySelectorAll('[data-sp]').forEach(c=>{c.checked=!!P[c.dataset.sp]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 prozent();
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
document.addEventListener('change',e=>{const k=e.target.dataset?.k||e.target.dataset?.sp;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();sichern()});

// Suche
const flach=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'');
const TEXT=new Map(ORTE.map(o=>[o.id,flach($(o.id).textContent)]));
function suche(){
 const w=flach($('q').value).split(/\s+/).filter(Boolean);let n=0;
 ORTE.forEach(o=>{const ja=w.every(x=>TEXT.get(o.id).includes(x));$(o.id).hidden=!ja;if(ja)n++});
 document.querySelectorAll('.hub').forEach(h=>{h.hidden=!h.querySelector('article:not([hidden])')});
 $('treffer').textContent=!w.length?'':n?`${n} ${n===1?'Station':'Stationen'} gefunden`:'Nichts gefunden. Versuch es mit einem englischen Streckennamen.';
}
const springe=id=>{const z=$(id);if(z?.closest('#orte')&&$('q').value){$('q').value='';suche()}z?.scrollIntoView()};
$('q').addEventListener('input',suche);$('leeren').addEventListener('click',()=>{$('q').value='';suche();$('q').focus()});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const id=a.getAttribute('href').slice(1);springe(id);try{history.replaceState(null,'','#'+id)}catch{}});
$('weiter').addEventListener('click',()=>springe((naechster()||ORTE.at(-1)).id));
window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});

// Drift-Trainer: Leiste 0,96 s, rot ab der Hälfte, Reserve wächst im roten Teil bis 1,9 s
{
 $('trainerfeld').innerHTML=`<p class="vor">Triff dreimal den roten Bereich, so spät wie möglich, aber bevor die Leiste voll ist. Das ist ein vereinfachtes Modell mit Werten aus dem Spielcode, kein Nachbau der Fahrphysik.</p>
<div class="trainer"><div class="leiste" id="leiste" aria-hidden="true"><i class="gruen"></i><i class="rot"></i><b id="nadel"></b></div>
<ol class="dreier" id="dreier"><li>1</li><li>2</li><li>3</li></ol>
<p id="ansage" role="status">Bereit.</p>
<button id="drift" type="button">Drift beginnen</button>
<div class="neben"><label class="ck"><input type="checkbox" id="langsam"><span>Halbes Tempo zum Üben</span></label><p id="rekord"></p></div></div>`;
 let an=false,start=0,runde=0,summe=0,raf=0;const VOLL=960;
 const tempo=()=>$('langsam').checked?2:1,punkte=[...$('dreier').children];
 const rekord=()=>{$('rekord').textContent=H.drift?`Bester Drift: ${zahl(H.drift)} s Reserve von höchstens 5,8 s`:'Noch kein Bestwert. Er zählt nur bei vollem Tempo.'};
 const ende=t=>{an=false;cancelAnimationFrame(raf);$('drift').textContent='Neuer Drift';if(tempo()===1&&summe>(H.drift||0)){H.drift=summe;hilfen();t+=' Neuer Bestwert!'}$('ansage').textContent=t;$('langsam').disabled=false;rekord()};
 const bild=jetzt=>{if(!an)return;const a=(jetzt-start)/(VOLL*tempo());$('nadel').style.left=Math.min(100,Math.max(0,a)*100)+'%';
  if(a>=1){punkte[runde].className='aus';punkte[runde].textContent='Aus';ende(`Fehlzündung. Der Drift ist vorbei, Reserve ${zahl(summe)} s.`);return}raf=requestAnimationFrame(bild)};
 const druck=()=>{
  if(!an){an=true;runde=0;summe=0;punkte.forEach((p,i)=>{p.className='';p.textContent=i+1});$('langsam').disabled=true;$('drift').textContent='Zünden!';$('ansage').textContent='Warte auf Rot …';start=performance.now();raf=requestAnimationFrame(bild);return}
  const jetzt=performance.now(),a=(jetzt-start)/(VOLL*tempo());if(a>=1)return;
  const p=punkte[runde];if(a<.5){p.className='frueh';p.textContent='Zu früh';$('ansage').textContent='Zu früh. Dieser Versuch ist weg.'}
  else{const g=(a-.5)*2*1.92;summe+=g;p.className='gut';p.textContent='+'+zahl(g)+' s';$('ansage').textContent=a>.9?'Perfekt!':a>.7?'Gut. Es geht noch später.':'Sicher, aber wenig Reserve.'}
  runde++;if(runde===3)ende(`Drift beendet: ${zahl(summe)} s Reserve.`);else start=jetzt;
 };
 $('drift').addEventListener('pointerdown',e=>{if(e.button)return;druck()});
 $('drift').addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();druck()}});
 $('drift').addEventListener('keyup',e=>{if(e.key===' ')e.preventDefault()});
 // Vorlesehilfen lösen nur einen Klick ohne Zeigergerät aus
 $('drift').addEventListener('click',e=>{if(e.detail===0&&!e.pointerType)druck()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&an)ende('Abgebrochen.')});rekord();
}

(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
zeige();
// Ausschnitt des Titelbilds auf dem Handy
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'590 70 530 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
