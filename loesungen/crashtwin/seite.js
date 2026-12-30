{
const $=i=>document.getElementById(i),KEY='crashtwin-fortschritt-v1',HKEY='crashtwin-hilfen-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let H={};try{H=JSON.parse(localStorage.getItem(HKEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const liste=(a,t='ul',k='')=>`<${t}${k?` class="${k}"`:''}>${a.map(x=>`<li>${x}</li>`).join('')}</${t}>`;
const sk=(l,f)=>`s:${l}-${f}`;
const ort=id=>ORTE.find(o=>o.id===id),lev=id=>LEVEL.find(l=>l.id===id);
// Alle Edelsteine in Laufreihenfolge
const STEINE=ORTE.flatMap(o=>(o.e||[]).map(([l,f,t])=>({l,f,t,o:o.id,k:sk(l,f)})));

// Vor dem Start
$('startinhalt').innerHTML=`<p class="vorspann">Der Weg ist fast überall vorgegeben. Knifflig sind die Sprünge, die weiten Wege zwischen den Speicherkisten und die Edelsteine abseits der Strecke.</p>
<div class="paar"><div class="insel"><h3>Das solltest du wissen</h3>${liste([
'<b>Explosionen töten immer.</b> Aku Aku schützt vor Gegnern, nicht vor TNT oder Nitro, auch nicht mit drei Masken.',
'<b>Tiefe Stürze kosten ein Leben.</b> Bei normaler Fallhöhe im Landen Quadrat drücken, dann fällt Crash nicht auf den Rücken.',
'<b>Kisten mit Weltkugel speichern</b>, wenn Autospeichern an ist. Kisten mit C sind nur Kontrollpunkte bis zum Ausschalten.',
'<b>Extraleben gibt es einmal.</b> Aufgebrochene Lebenskisten bleiben auf diesem Spielstand normale Kisten. 100 Wumpa-Früchte geben ebenfalls ein Leben.',
'<b>Edelsteine sind freiwillig.</b> Sechs je Level, insgesamt 96. Für die Geschichte brauchst du nur die Kristalle, und die liegen auf dem Weg.',
'<b>Ein Punkt ohne Rückkehr:</b> das Psychetron. Danach kommst du bis zum Abspann nicht mehr zu Insel, Eisberg und Akademie. <a href="#letzterhalt">Zum letzten Halt</a>'])}</div>
<div class="riss" aria-hidden="true"></div>
<div class="eis"><h3>Steuerung</h3><div class="tasten">
<h4>Crash</h4><dl><dt>X</dt><dd>springen, zweimal für Doppelsprung</dd><dt>Quadrat</dt><dd>drehen</dd><dt>Kreis</dt><dd>ducken und kriechen, im Laufen Slide</dd><dt>X, dann Kreis</dt><dd>Bauchklatscher</dd></dl>
<h4>Crash mit Cortex</h4><dl><dt>Quadrat an Cortex</dt><dd>greifen</dd><dt>X, dann Kreis</dt><dd>Cortex werfen</dd><dt>Kreis</dt><dd>mit Cortex zuschlagen</dd></dl>
<h4>Cortex</h4><dl><dt>Quadrat</dt><dd>schießen, halten lädt auf</dd><dt>L1 und R1</dt><dd>seitwärts laufen</dd></dl>
<h4>Nina</h4><dl><dt>Kreis</dt><dd>Greifarm</dd><dt>Quadrat</dt><dd>drehen</dd></dl>
<p>Der rechte Stick dreht die Kamera, L2 oder R2 stellt sie hinter die Figur.</p></div></div></div>
<h3>Fehler im Spiel, die du kennen solltest</h3><div class="fehler">${FEHLER.map(([n,t,w],i)=>`<details${i?'':' open'}><summary>${n}<span>${w}</span></summary><p>${t}</p></details>`).join('')}</div>`;

// Stationen, nach Gebieten gruppiert
const steinzeile=([l,f,t])=>`<li class="stein">${ck(sk(l,f),`${steinbild(f)}<b>${FARBEN[f]}</b>`)}<p>${t}</p></li>`;
const zeichnung=z=>`<figure><figcaption>${ZEICHNUNG[z][0]}</figcaption>${ZEICHNUNG[z][1]()}</figure>`;
function station(o,i){
 const rueck=[...new Set((o.e||[]).map(x=>x[0]))].map(l=>lev(l).r);
 const boss=o.h,rechts=o.e?`<h4>Edelsteine</h4><ul class="steine">${o.e.map(steinzeile).join('')}</ul>`:o.t?`<h4>${boss?'Taktik':'Gut zu wissen'}</h4>${liste(o.t)}`:'';
 const tipps=o.e&&o.t?`<h4>Gut zu wissen</h4>${liste(o.t)}`:'',bild=o.z?zeichnung(o.z):'';
 const links=`<h4>${boss?'Ablauf':'Weg'}</h4>${liste(o.s,'ol')}`;
 // Zeichnung in die kürzere Hälfte
 const lang=a=>a.reduce((n,x)=>n+x.length+40,0),kl=lang(o.s),kr=lang((o.e||[]).map(x=>x[2]+x[1]))+90*(o.e||[]).length+(o.e?0:lang(o.t||[]));
 const L=[links],R=rechts?[rechts]:[];if(bild)(kl<=kr?L:R).push(bild);if(tipps)(kl+(bild&&kl<=kr?600:0)<=kr+(bild&&kl>kr?600:0)?L:R).push(tipps);
 return `<article class="ort${boss?' boss':''}" id="${o.id}"><div class="kopf"><p class="art">${o.a}</p><h3>${i+1}. ${o.n}</h3>${boss?`<p class="treffer" aria-label="${boss} Treffer nötig"><span aria-hidden="true">${'<i></i>'.repeat(boss)}</span>${boss} Treffer</p>`:''}${ck('o:'+o.id,'Erledigt')}</div>
${o.w?`<div class="warn"><b>Zuerst lesen</b>${o.w.map(x=>`<p>${x}</p>`).join('')}</div>`:''}
<div class="paar${R.length?'':' allein'}"><div class="insel">${L.join('')}</div>${R.length?`<div class="riss" aria-hidden="true"></div><div class="eis">${R.join('')}</div>`:''}</div>
${rueck.length?`<p class="rueck"><b>Später zurück:</b> ${rueck.join(' ')}</p>`:''}</article>`}
$('orte').innerHTML=GEBIETE.map(g=>`<section class="gebiet" id="${g.id}"><div class="gkopf"><div><h2>${g.n}</h2><p>${g.t}</p><p class="gstand" data-g="${g.id}"></p></div>${karte(g.id)}</div>${ORTE.map((o,i)=>o.g===g.id?station(o,i):'').join('')}</section>`).join('');

// Kompass
const levelwahl=GEBIETE.map(g=>`<optgroup label="${g.n}">${LEVEL.filter(l=>l.g===g.id).map(l=>`<option value="${l.id}">${l.n}</option>`).join('')}</optgroup>`).join('');
$('kompassinhalt').innerHTML=`<p class="vorspann">Wähle dein Level und tippe an, welche Farben du schon hast. Das Pausenmenü zeigt sie dir. Übrig bleiben nur die fehlenden Fundorte in Laufreihenfolge.</p>
<div class="paar"><div class="insel"><label class="feld" for="klevel">Wo bist du?</label><select id="klevel">${levelwahl}</select>
<p class="feld" id="kfl">Schon gefunden</p><div class="farben" id="kfarben" role="group" aria-labelledby="kfl"></div>
<label class="feld" for="kpos">Zuletzt vorbeigekommen an</label><select id="kpos"></select><p class="klein" id="kinfo"></p></div>
<div class="riss" aria-hidden="true"></div><div class="eis" id="kaus" aria-live="polite"></div></div>`;
const hsichern=()=>{try{localStorage.setItem(HKEY,JSON.stringify(H))}catch{}};
const kzeile=s=>`<li>${steinbild(s.f)}<div><b>${FARBEN[s.f]}</b><p>${s.t}</p><a href="#${s.o}">${ort(s.o).n}</a></div></li>`;
function kompass(){
 const w=naechster(),l=H.level||(STEINE.find(s=>ORTE.findIndex(o=>o.id===s.o)>=ORTE.indexOf(w))||STEINE[0]).l,S=STEINE.filter(s=>s.l===l),pos=H.pos&&H.pos[l]||0;
 $('klevel').value=l;
 $('kfarben').innerHTML=Object.keys(FARBEN).map(f=>`<button type="button" data-s="${sk(l,f)}" aria-pressed="${!!P[sk(l,f)]}">${steinbild(f)}${FARBEN[f]}</button>`).join('');
 $('kpos').innerHTML=`<option value="0">noch am Anfang</option>`+S.map((s,i)=>`<option value="${i+1}">Stelle von ${FARBEN[s.f]}</option>`).join('');$('kpos').value=pos;
 const fehlt=S.map((s,i)=>({...s,i})).filter(s=>!P[s.k]),vor=fehlt.filter(s=>s.i>=pos),hin=fehlt.filter(s=>s.i<pos);
 $('kinfo').textContent=fehlt.length?`Es fehlen ${fehlt.length} von 6. Freigeschaltet werden damit: ${fehlt.map(s=>EXTRAS[s.f]).join(', ')}.`:'Alle sechs gefunden.';
 $('kaus').innerHTML=!fehlt.length?`<h3>Komplett</h3><p>In ${lev(l).n} fehlt nichts mehr.</p>`:
 (vor.length?`<h3>Kommt noch</h3><ol class="kliste">${vor.map(kzeile).join('')}</ol>`:'')+(hin.length?`<h3>Schon vorbei</h3><p class="klein">So kommst du wieder her: ${lev(l).r}</p><ol class="kliste">${hin.map(kzeile).join('')}</ol>`:'')}
$('klevel').addEventListener('change',e=>{H.level=e.target.value;hsichern();kompass()});
$('kpos').addEventListener('change',e=>{const l=$('klevel').value;H.level=l;(H.pos??={})[l]=+e.target.value;hsichern();kompass()});

// Bosse, Sammelliste, Quellen
$('bosseinhalt').innerHTML=`<ul class="bosse">${BOSSE.map(([id,a,b])=>`<li><a href="#${id}">${ort(id).n}</a><span class="punkte" aria-hidden="true">${'<i></i>'.repeat(ort(id).h)}</span><span class="zahl">${ort(id).h} Treffer</span><p><b>So triffst du:</b> ${a}</p><p><b>Wichtig:</b> ${b}</p></li>`).join('')}</ul>`;
$('sammelninhalt').innerHTML=`<p class="vorspann" id="gesamt"></p><p>Tippe einen Stein an, um ihn als gefunden zu merken. Der Name führt zur ersten Station des Levels.</p>
<div class="tafel"><div class="tkopf" aria-hidden="true"><span></span>${Object.values(FARBEN).map(f=>`<span>${f}</span>`).join('')}</div>${LEVEL.map(l=>`<div class="tz"><a href="#${STEINE.find(s=>s.l===l.id).o}">${l.n}</a>${Object.keys(FARBEN).map(f=>`<button type="button" data-s="${sk(l.id,f)}" aria-label="${l.n}, ${FARBEN[f]}">${steinbild(f)}</button>`).join('')}</div>`).join('')}</div>
<div class="paar"><div class="insel"><h3>Was die Farben freischalten</h3><dl class="extras">${Object.keys(EXTRAS).map(f=>`<dt>${steinbild(f)}${FARBEN[f]}</dt><dd>${EXTRAS[f]}</dd>`).join('')}</dl><p>Jeder Stein öffnet im Pausenmenü unter Extras den Eintrag seines Levels.</p></div><div class="riss" aria-hidden="true"></div>
<div class="eis"><h3>100 Prozent</h3>${ck('s:abspann','Zwillinge besiegt, Abspann gesehen')}${ck('s:alle-edelsteine','Alle 96 Edelsteine im Pausenmenü geprüft')}${ck('s:bonusfilm','Bonusfilm in den Extras angesehen')}<p>Mehr als 100 Prozent gibt es nach den Quellen nicht. Tastencodes nennen sie auch keine.</p></div></div>`;
$('quelleninhalt').innerHTML=`<p class="vorspann">Diese Lösung ist aus Quellen zusammengestellt und nicht selbst durchgespielt. Alle Wege und Fundorte beziehen sich auf das Original von 2004.</p><h3>Benutzte Quellen</h3><ul class="quellen">${QUELLEN.map(([n,u,t])=>`<li><a href="${u}" rel="noopener">${n}</a><span>${t}</span></li>`).join('')}</ul><h3>Unsichere Stellen</h3>${liste(UNSICHER,'ul','unsicher')}`;

const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster(),g=STEINE.filter(s=>P[s.k]).length;
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f||g?`${f} von ${ORTE.length} Stationen, ${g} von 96 Edelsteinen`:'';
 $('gesamt').textContent=`${g} von 96 Edelsteinen gefunden.`;
 document.querySelectorAll('.gstand').forEach(e=>{const L=LEVEL.filter(l=>l.g===e.dataset.g).map(l=>l.id),S=STEINE.filter(s=>L.includes(s.l));e.textContent=`${S.filter(s=>P[s.k]).length} von ${S.length} Edelsteinen`});
 document.querySelectorAll('.tafel [data-s]').forEach(b=>b.setAttribute('aria-pressed',!!P[b.dataset.s]));
 kompass();
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();sichern()});
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-s]');if(!b)return;const k=b.dataset.s,imK=!!b.closest('#kfarben');P[k]=!P[k];beruehrt.add(k);if(imK){H.level=$('klevel').value;hsichern()}zeige();sichern();if(imK)document.querySelector(`#kfarben [data-s="${k}"]`).focus()});

// Suche
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss');
const TEXT=new Map(ORTE.map(o=>[o.id,norm([o.n,o.a,...o.s,...(o.w||[]),...(o.t||[]),...(o.e||[]).map(([l,f,t])=>lev(l).n+' '+FARBEN[f]+' '+t)].join(' '))]));
function suche(){const w=norm($('q').value).split(/\s+/).filter(Boolean);let n=0;
 ORTE.forEach(o=>{const ja=w.every(x=>TEXT.get(o.id).includes(x));$(o.id).hidden=!ja;n+=ja});
 document.querySelectorAll('.gebiet').forEach(g=>{g.hidden=!!w.length&&!g.querySelector('.ort:not([hidden])');g.classList.toggle('gesucht',!!w.length)});
 $('treffer').textContent=w.length?(n?`${n} ${n===1?'Station':'Stationen'} gefunden`:'Nichts gefunden. Versuch ein kürzeres Wort.'):''}
$('q').addEventListener('input',suche);
const leeren=()=>{if($('q').value){$('q').value='';suche()}};
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(a)leeren()});
$('weiter').addEventListener('click',()=>{leeren();$((naechster()||ORTE.at(-1)).id).scrollIntoView()});
window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});

(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
zeige();
// Ausschnitt des Titelbilds auf dem Handy
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'590 50 540 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
