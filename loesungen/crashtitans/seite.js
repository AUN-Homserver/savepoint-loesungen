{
const $=i=>document.getElementById(i),KEY='crashtitans-fortschritt-v1',HKEY='crashtitans-hilfen-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let H={};try{H=JSON.parse(localStorage.getItem(HKEY))||{}}catch{}
const merke=()=>{try{localStorage.setItem(HKEY,JSON.stringify(H))}catch{}};
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const T=Object.fromEntries(TITANEN.map(t=>[t.id,t])),STUFE=['','Normal','Zäh','Groß','Boss'],zahl=n=>n.toLocaleString('de-DE');
const stufe=t=>`<span class="stufe s${t.st}" aria-label="Stufe ${t.st} von 4: ${STUFE[t.st]}">${[1,2,3,4].map(i=>`<span class="${i<=t.st?'an':''}">${G.spur}</span>`).join('')}<b>${STUFE[t.st]}</b></span>`;

// Vor dem Start
$('vorinhalt').innerHTML=`<p class="einstieg">Crash allein ist schwach, mit einem Titanen unter sich räumt er auf. Darum dreht sich jede Episode: den passenden Titanen betäuben, aufsteigen, mit ihm den nächstgrößeren holen.</p>
${G.ablauf()}
<div class="spalten"><div><h3>Als Crash</h3><dl class="tasten"><dt>X</dt><dd>Springen, zweimal für Doppelsprung</dd><dt>Viereck</dt><dd>Leichter Angriff. In der Luft wiederholt: schweben</dd><dt>Dreieck</dt><dd>Schwerer Tritt, bricht Deckung. Halten lädt auf</dd><dt>R1</dt><dd>Blocken. Mit Stick ausweichen, in der Luft gleiten</dd><dt>Kreis</dt><dd>Betäubten Titanen übernehmen</dd><dt>Stick kreisen und Viereck</dt><dd>Drehangriff, ab 30.000 Mojo</dd></dl></div>
<div><h3>Als Titan</h3><dl class="tasten"><dt>Viereck</dt><dd>Leichter Angriff, bei Fernkämpfern Schuss</dd><dt>Dreieck</dt><dd>Schwerer Angriff</dd><dt>X</dt><dd>Spezialangriff, wenn die violette Leiste voll ist</dd><dt>R1</dt><dd>Blocken. Snipe, Stench und Ee-Lectric zielen damit</dd><dt>Kreis</dt><dd>Absteigen oder umsteigen</dd></dl></div></div>
<h3>Drei Ziele je Episode</h3>
<ul class="ziele"><li><b>Minion Master</b> Eine feste Zahl an Schergen besiegen.</li><li><b>Spybots</b> Drei Spionageroboter zerstören. Sie sehen aus wie Toiletten und wehren sich nicht.</li><li><b>Combo King</b> Genug Treffer am Stück. Danach drei Sekunden weder treffen noch getroffen werden, sonst zählt es nicht.</li></ul>
<p>Ohne Ziel gibt es ein Holzidol, mit einem Bronze, mit zwei Silber, mit allen drei Gold. Fertige Episoden kannst du jederzeit neu spielen. Dauerhaft verpassen kannst du also nichts.</p>
<h3>Was am meisten Ärger spart</h3>
<ul class="tipps"><li>Gegner, die schon am Boden liegen, zählen noch für die Kombo, bis sie verschwinden.</li><li>Dreh mit Pausen. Wird Crash schwindlig, ist die Kombo dahin. Am Titan zählt der Drehangriff besonders gut, weil er kaum Schaden macht.</li><li>Steig auf den nächsten betäubten Titanen um, sobald deiner schwach wird. Das füllt die Gesundheit, bringt Mojo und zählt für den Skin.</li><li>Die Freejack-Maske hält rund zwölf Sekunden und betäubt jeden Titanen mit einem Tritt. Heb sie für den größten auf.</li><li>Wumpa-Früchte heilen Crash. Alle 25.000 Mojo gibt es ein Leben, ebenso für goldene Wumpa-Früchte. Sind alle Leben weg, beginnt die Episode von vorn.</li><li>Such beim ersten Durchlauf Roboter, Puppe und Mojo-Raum. Hohe Kombos holst du später mit längerem Drehangriff.</li></ul>`;

// Berater
const eigene=['fuss','freejack',...TITANEN.filter(t=>t.st<4).map(t=>t.id)],nameE=i=>i==='fuss'?'Crash zu Fuß':i==='freejack'?'Crash mit Freejack-Maske':T[i].n;
function rat(g,e){const t=T[g];
 if(e==='freejack')return g==='arachnina'?[2,'Der freigeschaltete Freikick braucht hier zwei Treffer. Eine Maske in der Arena ist nicht belegt.',0]:t.st===4?[1,'Für diesen Kampf nicht belegt. Nimm den empfohlenen Titanen.',0]:[3,'Hinlaufen und Viereck. Ein Tritt betäubt ihn, danach ist die Maske verbraucht.',1];
 if(e==='fuss')return[t.st===1?3:t.st===2?2:0,t.fuss,1];
 const p=PAARE[g]?.[e];if(p)return[...p,1];const m=T[e];
 if(t.st===4)return[1,'Für diesen Boss nicht belegt. Nutz ihn höchstens, um den empfohlenen Titanen zu betäuben.',0];
 if(m.st>t.st)return[3,`Du bist stärker. ${m.x[0]} mit X in die Gruppe, danach Viereck.`,0];
 if(m.st<t.st)return[1,'Der Größenunterschied spricht gegen dich. Halte Abstand, nutz X bei voller Leiste und such einen besseren Titanen.',0];
 return[2,m.fern?'R1 halten, zielen und auf Abstand bleiben.':t.fern?'Schnell heran, sonst trifft er dich aus der Ferne. X, sobald die Leiste voll ist.':'Mit Dreieck Deckung brechen, mit Viereck nachsetzen, X für die Gruppe.',0]}
const URTEIL=['Lass es','Schlechte Wahl','Machbar','Gute Wahl'];
$('beraterinhalt').innerHTML=`<p>Wen hast du vor dir, und auf wem sitzt du?</p><div class="beraterfeld"><div class="wahl"><label for="gegner">Vor mir steht</label><select id="gegner">${[['Normal',1],['Zäh',2],['Groß',3],['Boss',4]].map(([n,s])=>`<optgroup label="${n}">${TITANEN.filter(t=>t.st===s).map(t=>`<option value="${t.id}">${t.n}</option>`).join('')}</optgroup>`).join('')}</select><label for="eigen">Ich bin</label><select id="eigen">${eigene.map(e=>`<option value="${e}">${nameE(e)}</option>`).join('')}</select></div><div id="rat" aria-live="polite"></div></div>${G.leiter()}`;
$('gegner').value=T[H.g]?H.g:'spike';$('eigen').value=eigene.includes(H.e)?H.e:'fuss';
function berate(){const g=$('gegner').value,e=$('eigen').value,t=T[g],[u,txt,beleg]=rat(g,e),besser=eigene.map(x=>[x,rat(g,x)]).filter(([x,r])=>x!==e&&r[0]===3&&r[2]).slice(0,6);H.g=g;H.e=e;merke();
 $('rat').innerHTML=`<div class="ratkopf">${G.icon(g)}<div><strong>${t.n}</strong>${stufe(t)}</div></div><p class="urteil u${u}">${URTEIL[u]}</p><p class="vorgehen">${txt}</p><p><b>Schwäche:</b> ${t.schwach}</p><p><b>Vorsicht:</b> ${t.x[0]}. ${t.x[1]}.</p>${besser.length?`<p><b>${u===3?'Geht auch gut':'Besser'}:</b></p><p class="besser">${besser.map(([x])=>`<button type="button" data-e="${x}">${nameE(x)}</button>`).join('')}</p>`:''}<p class="herkunft">${beleg?'Aus den Quellen.':'Abgeleitet aus Größe und Angriffen, nicht einzeln belegt.'}</p>`}
$('gegner').addEventListener('change',berate);$('eigen').addEventListener('change',berate);
$('rat').addEventListener('click',e=>{const x=e.target.dataset.e;if(x){$('eigen').value=x;berate();$('eigen').focus()}});berate();

// Stationen
const FUND={p:['pu','Konzeptpuppe'],m:['mo','Mojo-Raum'],1:['r1','Roboter 1'],2:['r2','Roboter 2'],3:['r3','Roboter 3']};
$('wegkopf').innerHTML=`${G.route()}<div class="hinweis"><p>Die Fundstücke stehen genau an der Stelle im Ablauf, an der du vorbeikommst. Hak sie dort ab, die Sammelliste zählt mit.</p><p class="legende"><span class="fundart r">Roboter</span><span class="fundart p">Puppe</span><span class="fundart m">Mojo-Raum</span></p></div>`;
const fundz=(o,[,a,t])=>`<li class="fund ${a>0?'r':a}">${ck('s:'+FUND[a][0]+'-'+o.id,`<b>${FUND[a][1]}.</b> ${t}${a==='m'?` <i>${o.bonus[0]} ${o.bonus[1]}.</i>`:''}`)}</li>`;
const station=(o,i)=>`<article class="ort" id="${o.id}"><header><span class="nr">${G.spur}<b>${i+1}</b></span><div><h3>${o.n}</h3><p class="de">${o.de}</p><p class="kurzziel">${o.mm} Schergen, ${o.ck} Treffer am Stück, 3 Roboter</p></div>${ck('o:'+o.id,'Erledigt')}</header>
<div class="blatt"><div class="haupt"><p class="warn"><b>Vorher wissen.</b> ${o.warn}</p><ol>${o.fund.filter(f=>f[0]<0).map(f=>fundz(o,f)).join('')}${o.s.map((s,j)=>`<li class="schritt">${s}</li>${o.fund.filter(f=>f[0]===j).map(f=>fundz(o,f)).join('')}`).join('')}</ol>${o.boss?`<p><a class="knopf" href="#${o.boss}">Zur Bosstaktik</a></p>`:''}${o.plan&&!BOSSE.some(b=>b.plan===o.plan)?G.plan(o.plan):''}</div>
<aside class="rand"><h4>Ziele für Gold</h4>${ck('s:mm-'+o.id,`<b class="gross">${o.mm}</b> Schergen`)}${ck('s:ck-'+o.id,`<b class="gross">${o.ck}</b> Treffer am Stück`)}<p class="idol" data-idol="${o.id}"></p><p class="ktipp"><b>Kombo:</b> ${o.kombo}</p><h4>Titanen hier</h4><ul class="titanliste">${o.t.map(t=>`<li><a href="#t-${t}">${G.icon(t)}<span>${T[t].n}<small>${T[t].st===4?'Boss':T[t].gut}</small></span></a></li>`).join('')}</ul></aside></div></article>`;
$('orte').innerHTML=Object.entries(REGIONEN).map(([k,[n,m]],r)=>`<div class="region" data-r="${k}"><div class="band b${r}"><p>${n}</p><span>${m}</span></div>${ORTE.map((o,i)=>o.reg===k?station(o,i):'').join('')}</div>`).join('');

// Steckbriefe
$('titaneninhalt').innerHTML=`<p>Tempo und Wucht sind grobe Einstufungen. Ein Titan, von dem du absteigst, zerfällt zu Mojo.</p><div class="steckbriefe">${TITANEN.map(t=>`<article class="steck st${t.st}" id="t-${t.id}"><div class="steckkopf">${G.icon(t.id)}<div><h3>${t.n}</h3><p>${t.mix}</p></div></div>${stufe(t)}<p class="wann">Episode ${t.ep.join(', ')}. Tempo ${t.tempo}, Wucht ${t.wucht}.${t.fern?' Fernkämpfer.':''}</p><dl><dt>Viereck</dt><dd>${t.l}</dd><dt>Dreieck</dt><dd>${t.h}</dd><dt>X</dt><dd><b>${t.x[0]}.</b> ${t.x[1]}</dd></dl><p><b>Schwäche:</b> ${t.schwach}</p><p><b>So kriegst du ihn:</b> ${t.fuss}</p><p><b>Gut für:</b> ${t.gut}</p></article>`).join('')}</div>`;

// Bosse
$('bosseinhalt').innerHTML=`<div class="tabrahmen"><table><thead><tr><th>Gegner</th><th>Episode</th><th>Du brauchst</th></tr></thead><tbody>${BOSSE.map(b=>`<tr><td><a href="#${b.id}">${b.n}</a></td><td>${ORTE.findIndex(o=>o.id===b.ort)+1}</td><td>${b.brauch}</td></tr>`).join('')}</tbody></table></div>${BOSSE.map(b=>`<article class="boss" id="${b.id}"><div><h3>${b.n}</h3><p class="bossart">${b.art}. ${b.leben}. <a href="#${b.ort}">Zur Episode</a></p><ol>${b.s.map(s=>`<li>${s}</li>`).join('')}</ol><p class="warn"><b>Achtung.</b> ${b.tipp}</p></div>${G.plan(b.plan)}</article>`).join('')}`;

// Mojo-Planer
$('mojoinhalt').innerHTML=`<p>Dein gesamtes Mojo steht in der Levelauswahl bei der Crash-Puppe. Verbesserungen kommen von selbst, sobald du die Schwelle erreichst.</p><div class="mojofeld"><div><label for="mojozahl">Mein Mojo bisher</label><input id="mojozahl" type="number" inputmode="numeric" min="0" max="9999999" step="1000"><p class="besser">${[5000,25000,100000].map(n=>`<button type="button" data-plus="${n}">+ ${zahl(n)}</button>`).join('')}</p></div><div id="mojorat" aria-live="polite"></div></div><ol class="stufen">${MOJO.map(([m,n,t])=>`<li data-m="${m}"><b>${zahl(m)}</b><span>${n}${t?`<small>${t}</small>`:''}</span></li>`).join('')}</ol>`;
$('mojozahl').value=H.mojo||0;
function plane(){const m=Math.min(9999999,Math.max(0,Math.floor(+$('mojozahl').value||0)));H.mojo=m;merke();const n=MOJO.find(x=>x[0]>m),i=MOJO.filter(x=>x[0]<=m).length,vor=i?MOJO[i-1][0]:0,l=25000-m%25000;
 $('mojorat').innerHTML=(n?`<p class="naechst">Noch <strong>${zahl(n[0]-m)}</strong> bis ${n[1]}</p><div class="balken"><i style="width:${((m-vor)/(n[0]-vor)*100).toFixed(1)}%"></i></div>${n[2]?`<p>${n[2]}.</p>`:''}`:'<p class="naechst">Alles freigeschaltet.</p>')+`<p>${i} von 24 Verbesserungen. ${n?`Bis zur letzten fehlen ${zahl(1205000-m)} Mojo. `:''}Zum nächsten Leben noch ${zahl(l)}, falls dabei das Gesamtmojo zählt.</p>`;
 document.querySelectorAll('.stufen li').forEach(e=>e.classList.toggle('hat',+e.dataset.m<=m));sammeln()}
$('mojozahl').addEventListener('input',plane);
document.querySelectorAll('[data-plus]').forEach(b=>b.addEventListener('click',()=>{$('mojozahl').value=(H.mojo||0)+ +b.dataset.plus;plane()}));

// Sammelliste
$('sammelinhalt').innerHTML=`<div class="prozent"><div><p class="grosszahl" id="prozahl"></p><div class="balken"><i id="probalken"></i></div></div><p>Gerechnet aus deinen Haken und dem Mojo-Planer. Mit allem zusammen kommst du auf genau 100.</p></div><div id="proteile"></div>
<h3>Je Episode</h3><p>Die Haken setzt du oben in der Episode. Hier siehst du, was fehlt.</p><div class="tabrahmen"><table class="matrix"><thead><tr><th>Episode</th><th>Idol</th><th>Offen</th></tr></thead><tbody id="matrix"></tbody></table></div>
<h3>Skins</h3><p>Ein Skin betäubt oder besiegt seinen Gegner mit einem Schlag. Bei Shellephant und Scorporilla muss es ein schwerer sein. Du ziehst ihn in der Levelauswahl bei der Episode an, in der der Gegner zuerst vorkommt. Er gilt dann überall.</p><div class="skins">${SKINS.map(([k,n,b,,w])=>ck('s:skin-'+k,`<b>${n}</b> ${b}${w?`. ${w}`:''}`)).join('')}</div>
<p>Für Titanen-Skins lohnt es sich, dauernd umzusteigen: Jede Übernahme zählt, auch wenn du schon auf einem Titanen sitzt.</p>`;
const da=k=>P[k]?1:0,ziele=o=>da('s:mm-'+o.id)+da('s:ck-'+o.id)+(da('s:r1-'+o.id)&&da('s:r2-'+o.id)&&da('s:r3-'+o.id)?1:0),IDOL=['Holz','Bronze','Silber','Gold'];
function sammeln(){if(!$('matrix'))return;const E=ORTE.map(o=>{const f=da('o:'+o.id),z=ziele(o);return{o,f,z}});
 E.forEach(({o,f,z})=>{document.querySelector(`[data-idol="${o.id}"]`).innerHTML=f||z?`<span class="idolform i${z}"></span>${f?'Idol: ':'Reicht für '}${IDOL[z]}`:'Noch kein Ziel geschafft'});
 $('matrix').innerHTML=E.map(({o,f,z},i)=>{const r=[1,2,3].filter(n=>!da(`s:r${n}-${o.id}`)),off=[da('s:mm-'+o.id)?'':o.mm+' Schergen',da('s:ck-'+o.id)?'':o.ck+'er Kombo',r.length?'Roboter '+r.join(', '):'',da('s:pu-'+o.id)?'':'Puppe',da('s:mo-'+o.id)?'':'Mojo-Raum'].filter(Boolean);return `<tr><td><a href="#${o.id}">${i+1}. ${o.n}</a></td><td>${f||z?`<span class="idolform i${z}"></span>${IDOL[z]}`:'offen'}</td><td>${off.join(', ')||'Nichts, alles da'}</td></tr>`}).join('');
 const up=MOJO.filter(x=>x[0]<=(H.mojo||0)).length,sk=a=>SKINS.filter(s=>s[3]===a).reduce((n,s)=>n+da('s:skin-'+s[0]),0),fert=t=>da('o:'+ORTE[t.ep[0]-1].id),S=a=>a.reduce((x,y)=>x+y,0);
 const teile=[['Startwert',1.5,1.5],['Idole',S(E.map(({f,z})=>f?.5+z*.5:0)),40],['Mojo-Räume',S(ORTE.map(o=>da('s:mo-'+o.id)))*.5,10],['Konzeptpuppen',S(ORTE.map(o=>da('s:pu-'+o.id)))*.5,10],['Titanen-Infos',S(TITANEN.filter(t=>t.st<4).map(fert))*.5,6],['Boss-Infos',S(TITANEN.filter(t=>t.st===4).map(fert)),3],['Schergen-Skins',sk('s')*.5,2.5],['Titanen-Skins',sk('t'),12],['Valentine-Skin',sk('v'),1],['Mojo-Verbesserungen',up*.5,12],['Blocken und Gleiten',da('o:'+ORTE[0].id)+da('o:'+ORTE[3].id),2]];
 const p=S(teile.map(x=>x[1]));$('prozahl').textContent=zahl(p)+' %';$('probalken').style.width=p+'%';
 $('proteile').innerHTML=`<dl class="teile">${teile.map(([n,a,b])=>`<div><dt>${n}</dt><dd>${zahl(a)} von ${zahl(b)}</dd></div>`).join('')}</dl>`}

$('extrainhalt').innerHTML=`<div class="spalten"><div><h3>Zu zweit</h3><p>Schließ einen zweiten Controller an und steig jederzeit ein. Spieler 2 ist Carbon Crash, ein weißer Crash. Moves, Mojo, Skin und Verbesserungen teilt ihr euch.</p><ul><li>Mit Kreis springst du in den Rucksack des anderen und bist dort sicher.</li><li>Leapfrog: Nach jedem Sprung wechselt, wer vorn ist. Piggyback: Niemand wechselt. Umstellen im Pausenmenü.</li><li>Beim Gleiten muss einer in den Rucksack, bis die Strecke endet.</li><li>Fällt einer aus, ist er nach fünf Sekunden zurück. Ein Leben kostet es erst, wenn beide weg sind oder der Rucksackträger fällt.</li><li>Ihr könnt euch gegenseitig treffen. Haltet im Bosskampf Abstand.</li></ul></div>
<div><h3>Cheats</h3><p>Pause drücken, R1 gedrückt halten und eingeben. Dieselbe Eingabe schaltet wieder ab.</p><dl class="tasten"><dt>Großer Kopf</dt><dd>Viereck, Viereck, Dreieck, X</dd><dt>Schatten</dt><dd>Dreieck, Viereck, Dreieck, X. Klappt das nicht: Dreieck, Viereck, Dreieck, Viereck, X</dd></dl><p>Beide ändern nur das Aussehen.</p><h3>Freikick</h3><p>Schaff das Spiel auf der Stufe Schwer. Danach tritt Crash wie mit Freejack-Maske, sooft du willst. Taste je nach Quelle L1 oder R2. Nur die Arachnina braucht zwei Tritte.</p></div></div>
<h3>Unterschiede zu anderen Fassungen</h3><ul><li><b>Xbox 360:</b> gleicher Aufbau mit schönerer Grafik und Erfolgen. Die gibt es auf PS2 nicht.</li><li><b>Wii:</b> gleiche Episoden, aber Bewegungssteuerung und Fadenkreuz für Mojo.</li><li><b>PSP:</b> gleiche Episoden, statt Koop nur Arenen gegeneinander, leicht andere Mojo-Schwellen.</li><li><b>Nintendo DS und Game Boy Advance:</b> eigene Spiele mit anderen Leveln und teils anderen Titanen. Tipps dafür passen hier nicht.</li></ul>`;
$('quelleninhalt').innerHTML=`<p>Diese Lösung ist aus den Quellen unten zusammengestellt und in eigenen Worten geschrieben. Selbst durchgespielt wurde sie nicht.</p><ul class="quellen">${QUELLEN.map(([n,u,w])=>`<li><a href="${u}" rel="noopener">${n}</a><span>${w}</span></li>`).join('')}</ul><h3>Unsicher</h3><ul class="unsicher">${UNSICHER.map(u=>`<li>${u}</li>`).join('')}</ul>`;

// Suche
function suche(){const w=$('q').value.trim().toLowerCase().split(/\s+/).filter(Boolean);let n=0;ORTE.forEach(o=>{const e=$(o.id),t=e.textContent.toLowerCase(),d=w.every(x=>t.includes(x));e.hidden=!d;if(d)n++});document.querySelectorAll('.region').forEach(r=>{r.hidden=![...r.querySelectorAll('.ort')].some(e=>!e.hidden)});$('treffer').textContent=w.length?(n?`${n} von ${ORTE.length} Episoden`:'Keine Episode gefunden. Versuch einen Titanennamen.'):''}
$('q').addEventListener('input',suche);
const zeigeOrt=id=>{if($('q').value&&ORTE.some(o=>o.id===id)){$('q').value='';suche()}};
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(a)zeigeOrt(a.getAttribute('href').slice(1))});
window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});

// Hell und dunkel
const W=document.documentElement;if(H.thema)W.dataset.theme=H.thema;
$('farbe').addEventListener('click',()=>{const d=W.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');W.dataset.theme=H.thema=d==='dark'?'light':'dark';merke()});

const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Episoden`:'';
 sammeln();
}
// Speichern: immer im Browser, zusätzlich privat im Konto, sobald dessen Stand geladen ist
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();sichern()});
$('weiter').addEventListener('click',()=>{const id=(naechster()||ORTE.at(-1)).id;zeigeOrt(id);$(id).scrollIntoView()});
(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
plane();zeige();
// Ausschnitt des Titelbilds auf dem Handy
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'590 50 540 580':'0 0 1200 680');bild();addEventListener('resize',bild);
}
