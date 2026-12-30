{
const $=i=>document.getElementById(i),KEY='crashwoc-fortschritt-v1',HKEY='crashwoc-hilfen-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let H={};try{H=JSON.parse(localStorage.getItem(HKEY))||{}}catch{}
H={fassung:0,zeiten:{},klapp:false,...H};
const hSichern=()=>{try{localStorage.setItem(HKEY,JSON.stringify(H))}catch{}};
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const LV=ORTE.filter(o=>o.nr),ort=i=>ORTE.find(o=>o.id===i);
const kurz=z=>z.endsWith('.00')?z.slice(0,-3):z;
const li=a=>a.map(x=>`<li>${x}</li>`).join('');

// Sammelstücke eines Levels: [Schlüssel, kurze Beschriftung]
const stuecke=o=>[...(o.r==='geheim'?[]:[['kristall','Kristall']]),['kisten',`${o.k[0]===o.k[1]?o.k[0]:o.k.join('/')} Kisten`],...(o.extra||[]).map(e=>[e,e==='weg'?'2. Edelstein':FARBEN[e].n]),['relikt','Relikt']].map(([a,t])=>[`s:${o.id}-${a}`,t]);

/* ---------- Stationen ---------- */
const zeit=(o,z)=>`<ul class="zt">${['Saphir','Gold','Platin'].map((n,i)=>`<li>${stein(RELF[i],18)}<span>${n}</span> <b>${kurz(z[i])}</b></li>`).join('')}</ul>`;
function werte(o){
 if(o.boss)return `<dl class="we"><div><dt>Gegner</dt><dd>${o.gegner}</dd></div><div><dt>Treffer</dt><dd>${o.hits}</dd></div></dl>`;
 if(!o.nr)return '';
 const gl=o.k[0]===o.k[1];
 return `<dl class="we"><div><dt>Kisten</dt><dd><strong>${o.k[0]}</strong>${gl?'':` <small>spätere Auflagen ${o.k[1]}</small>`}${o.b?` <small>davon Bonus ${o.b}${o.bn?`, später ${o.bn}`:''}</small>`:''}${o.kh?` <small>${o.kh}</small>`:''}</dd></div>
 <div><dt>Relikt-Zeiten</dt><dd>${zeit(o,o.z)}${o.z2?`<small>Andere Liste: ${o.z2.map(kurz).join(', ')}</small>`:''}</dd></div></dl>`;
}
function station(o,i){
 const f=o.weg&&FARBEN[(o.extra||['weg'])[0]],z=ZEICHNUNG[o.id]?.();
 return `<article id="${o.id}"><div class="ak"><h3>${i+1}. ${o.n}</h3><p class="dt"><span>${o.d}</span> ${o.nr?`Level ${o.nr}: `:''}${o.wer}, ${o.art}</p>${ck('o:'+o.id,'Erledigt')}</div>
 <div class="in">${werte(o)}
 ${o.vor?`<div class="vor"><h4>Vorher wissen</h4>${o.vor.map(x=>`<p>${x}</p>`).join('')}</div>`:''}
 <ol>${li(o.s)}</ol>
 ${z?`<figure>${z[0]}<figcaption>${z[1]}</figcaption></figure>`:''}
 ${o.weg?`<div class="weg"><h4>${stein(f.f,24)}${o.weg.t}</h4><ol>${li(o.weg.s)}</ol></div>`:''}
 ${o.tipp?`<p class="tp"><b>Zeitrennen:</b> ${o.tipp}</p>`:''}${o.plus?`<p class="tp">${o.plus}</p>`:''}
 ${o.nr?`<div class="ts" role="group" aria-label="Eingesammelt in ${o.n}">${stuecke(o).map(([k,t])=>`<button type="button" data-t="${k}" aria-pressed="false">${t}</button>`).join('')}</div>`:''}</div></article>`;
}
$('orte').innerHTML=RAEUME.map(r=>`<section id="${r.id}" class="raum r-${r.id}">${kante(r.id)}<div class="ri"><aside><h2>${r.n}</h2><p class="wr">${r.nr}</p>${bahn(r)}<ul class="rl">${ORTE.filter(o=>o.r===r.id).map(o=>`<li><a href="#${o.id}" data-m="${o.id}">${o.nr?o.nr+' ':''}${o.n}</a></li>`).join('')}</ul></aside><div class="sts"><p class="rt">${r.t}</p>${ORTE.map((o,i)=>o.r===r.id?station(o,i):'').join('')}</div></div></section>`).join('');

/* ---------- Vor dem Start ---------- */
$('startin').innerHTML=`<p class="gr">Uka Uka hat vier Elementargeister geweckt und Cortex hat Crunch gebaut. Fünf Warpräume mit je fünf Leveln und einem Kampf trennen dich vom Ende. Danach öffnet sich ein geheimer sechster Raum.</p>
<div class="zwei"><div><h3>So kommst du gut durch</h3><ol>
<li><b>Erster Durchgang:</b> Kristall holen und die Totenkopfwege versuchen. Mehr brauchst du nicht für den nächsten Raum.</li>
<li><b>Kisten:</b> Der klare Edelstein erscheint, wenn am Ausgang alle Kisten zerstört sind. Bonusrunde und Nitros zählen mit.</li>
<li><b>Nach dem Endkampf:</b> Mit dem Turbolauf die Relikte holen. Saphir reicht für alles.</li>
<li><b>Zuletzt:</b> 46 Edelsteine sammeln und den Endkampf wiederholen. Das zeigt das wahre Ende.</li></ol></div>
<div><h3>Regeln, die niemand erklärt</h3><ul>
<li>Eine <b>Totenkopf-Plattform</b> trägt dich nur, wenn du im Level noch kein Leben verloren hast. Auf dem Weg selbst darfst du sterben.</li>
<li>Totenkopf- und Farbwege enden meist direkt im Warpraum. Plane für den Kisten-Edelstein einen eigenen Durchgang.</li>
<li>Der grüne <b>Nitro-Schalter</b> am Levelende zündet alle Nitros und zählt sie mit.</li>
<li>Zerstöre einen Kontrollpunkt, <b>bevor</b> du in die Bonusrunde gehst. Dort kostet Sterben kein Leben.</li>
<li>TNT nie drehen. Draufspringen, dann bleiben drei Sekunden.</li>
<li>Wechselkisten werden nach kurzer Zeit zu Eisen. Schnell zerschlagen.</li>
<li>Drei Aku-Aku-Masken machen dich kurz unverwundbar.</li>
<li>Nach einem Tod sofort Pause drücken und in den Warpraum zurück: Laut zwei Quellen bleibt das Leben so erhalten.</li></ul></div></div>
<h3>Steuerung</h3><div class="tab"><table><thead><tr><th>Lage</th><th>Tasten</th></tr></thead><tbody>
<tr><td>Zu Fuß</td><td>X springen, Viereck drehen, Kreis oder R1 ducken. Im Lauf wird daraus Rutschen, in der Luft der Bauchplatscher. Rutschen und dann X gibt den hohen Sprung.</td></tr>
<tr><td>Coco</td><td>Wie Crash, aber mit Tritt statt Drehung. Von den Superkräften hat sie nur den Turbolauf.</td></tr>
<tr><td>Gleiter, Raumjäger</td><td>X halten schießt, L2 und R2 rollen zur Seite.</td></tr>
<tr><td>Rotorrucksack</td><td>X vor, Kreis zurück, Viereck drehen. Oben und unten sind vertauscht.</td></tr>
<tr><td>Jeep, Roller, Snowboard</td><td>Jeep: X gibt Gas. Roller und Snowboard: X springt. Kreis bringt überall Tempo.</td></tr>
<tr><td>Mech</td><td>X springen, Viereck halten zum Zielen und loslassen zum Schießen.</td></tr></tbody></table></div>
<h3>Welche Auflage hast du?</h3><p>Die erste Playstation-2-Auflage lädt etwa 45 Sekunden je Level, spätere (Platinum) deutlich kürzer. Mit der Neuauflage änderten sich einige Kistenzahlen und vermutlich auch Relikt-Zeiten. Stehen in einer Station zwei Zahlen, gilt die erste für die Erstauflage. Am Portal zeigt dir das Spiel die Zielzeit immer selbst. In der PAL-Fassung endet jede Zeit auf eine gerade Ziffer.</p>
<p class="hin">Diese Lösung ist aus Quellen zusammengestellt, nicht selbst durchgespielt. Unsichere Angaben stehen unter <a href="#quellen">Quellen und offene Punkte</a>.</p>`;

$('wegein').innerHTML=`<p>Fünf farbige Edelsteine liegen am Ende von Totenkopfwegen. Jeder schaltet in einem anderen Level einen Zusatzweg mit einem klaren Edelstein frei. Fünf Paare, mehr gibt es nicht.</p>${wegkarte()}
<h3>Superkräfte</h3><ul class="kr">${KRAEFTE.map(k=>`<li><b>${k.n}</b><span class="ta">${k.taste}</span><span>${k.t}</span><a href="#${k.von}">aus ${ort(k.von).n}</a></li>`).join('')}</ul>`;

/* ---------- Relikt-Planer ---------- */
const zuCs=t=>{const m=/^(\d+):(\d\d)\.(\d\d)$/.exec(t);return m?(+m[1]*60+ +m[2])*100+ +m[3]:null};
function lies(t){
 t=t.trim().replace(/,/g,'.').replace(/['´’]/g,':');if(!t)return null;
 let m;
 if(/^\d+$/.test(t)){if(t.length<4||t.length>5)return NaN;m=[0,t.slice(0,-4)||0,t.slice(-4,-2),t.slice(-2)]}
 else{m=/^(?:(\d{1,2}):)?(\d{1,2})(?:\.(\d{1,2}))?$/.exec(t);if(!m)return NaN;m=[0,m[1]||0,m[2],(m[3]||'0').padEnd(2,'0')]}
 if(+m[2]>59)return NaN;return (+m[1]*60+ +m[2])*100+ +m[3];
}
const cs=n=>`${Math.floor(n/6000)}:${String(Math.floor(n/100)%60).padStart(2,'0')}.${String(n%100).padStart(2,'0')}`;
const sek=n=>(n/100).toFixed(2).replace('.',',')+' s';
const ziel=o=>(H.fassung&&o.z2||o.z).map(zuCs);
function stufe(o){const c=H.zeiten[o.id];if(c==null)return null;const z=ziel(o);let s=-1;z.forEach((v,i)=>{if(c<=v)s=i});return {c,s,rest:s<2?c-z[s+1]:0}}
const SN=['Saphir','Gold','Platin'];
$('planerin').innerHTML=`<p>Trag deine Bestzeiten ein. Der Planer sagt dir, welche Stufe du hast, wie viel bis zur nächsten fehlt und wie viele Relikte bis zum nächsten Geheimlevel noch offen sind. Ziffern reichen: <b>11236</b> wird zu 1:12.36.</p>
<div class="pk"><div id="pschw"></div><div id="paus" role="status"></div></div>
<label class="fw" for="fassung">Zeitenliste</label><select id="fassung"><option value="0">Erstauflage (Lösungsbuch)</option><option value="1">Andere (spätere Auflage?)</option></select>
<div class="pl">${RAEUME.map(r=>`<h3>${r.n}</h3>${LV.filter(o=>o.r===r.id).map(o=>`<div class="pz"><label for="z-${o.id}">${o.nr} ${o.n}</label><input id="z-${o.id}" data-z="${o.id}" inputmode="decimal" autocomplete="off" placeholder="Zeit"><output id="a-${o.id}" for="z-${o.id}"></output></div>`).join('')}`).join('')}</div>
<p class="hin">Erreicht deine Zeit eine Stufe, wird der Relikt-Haken in der Sammelliste gesetzt. Zurücknehmen kannst du ihn dort. Die Zeiten bleiben nur in diesem Browser.</p>`;
function planer(){
 const hat=o=>!!P[`s:${o.id}-relikt`],n=LV.filter(hat).length;
 $('fassung').value=H.fassung;
 LV.forEach(o=>{const s=stufe(o),a=$('a-'+o.id),z=ziel(o);
  a.className=s&&s.s>=0?'s'+s.s:'';
  a.textContent=s?(s.s<0?`${sek(s.rest)} bis Saphir`:s.s<2?`${SN[s.s]}, ${sek(s.rest)} bis ${SN[s.s+1]}`:'Platin, fertig'):hat(o)?'Relikt abgehakt':`Saphir bei ${cs(z[0])}`});
 $('pschw').innerHTML=schwellen(n);
 const nx=LV.find(o=>o.rel>n),of=LV.filter(o=>!hat(o)&&(o.rel||0)<=n);
 const nah=of.map(o=>({o,s:stufe(o)})).filter(x=>x.s).sort((a,b)=>a.s.rest-b.s.rest).slice(0,3);
 const auf=LV.map(o=>({o,s:stufe(o)})).filter(x=>x.s&&x.s.s>=0&&x.s.s<2).sort((a,b)=>a.s.rest-b.s.rest).slice(0,3);
 const zl=(x,z)=>`<li><a href="#${x.o.id}">${x.o.n}</a>: ${sek(x.s.rest)} bis ${z}</li>`;
 $('paus').innerHTML=`<p class="gz"><b>${n}</b> von 30 Relikten</p><p>${nx?`Noch <b>${nx.rel-n}</b> bis ${nx.n}.`:n<30?`Alle Geheimlevel sind offen. Noch ${30-n} Relikte bis zur vollen Zahl.`:'Alle Relikte eingesammelt.'}</p>
 ${nah.length?`<p>Am schnellsten zum nächsten Relikt:</p><ul>${nah.map(x=>zl(x,'Saphir')).join('')}</ul>`:''}
 ${auf.length?`<p>Knapp vor der besseren Stufe:</p><ul>${auf.map(x=>zl(x,SN[x.s.s+1])).join('')}</ul>`:''}`;
}
LV.forEach(o=>{if(H.zeiten[o.id]!=null)$('z-'+o.id).value=cs(H.zeiten[o.id])});

/* ---------- Endkampf-Ansager ---------- */
let runde=0,schritt=0;
$('ansagerin').innerHTML=`<p>Leg das Handy neben den Controller. Nach jedem Angriff tippst du auf „Weiter“ und siehst, was als Nächstes kommt und wo du stehen solltest.</p><div class="an"><ol id="folge"></ol><div id="jetzt" aria-live="polite"></div><div class="kn"><button type="button" id="anw">Weiter</button><button type="button" id="anz">Zurück</button><button type="button" id="an0">Von vorn</button></div></div>`;
const reihe=r=>[...ENDKAMPF[r],'schuss'];
function ansage(){
 if(runde>3){$('jetzt').innerHTML='<h3>Geschafft</h3><p>Vier Treffer, Crunch ist frei. Mit 46 Edelsteinen siehst du jetzt das wahre Ende.</p>';$('folge').innerHTML='';$('anw').disabled=true;return}
 $('anw').disabled=false;const f=reihe(runde),k=f[schritt],a=ANGRIFF[k.replace('?','')];
 $('folge').innerHTML=f.map((x,i)=>`<li class="e-${x.replace('?','')}${i===schritt?' da':i<schritt?' weg':''}">${x==='schuss'?'Treffer':ANGRIFF[x.replace('?','')].n.split(':')[0]}${x.endsWith('?')?' (evtl.)':''}</li>`).join('');
 $('jetzt').innerHTML=`<p class="rn">Runde ${runde+1} von 4</p><h3>${a.n}</h3><p>${a.t}</p>${k.endsWith('?')?'<p>Nur eine von zwei Quellen nennt diesen Angriff. Bleibt er aus, tippe direkt weiter.</p>':''}`;
}
$('anw').onclick=()=>{if(++schritt>=reihe(runde).length){runde++;schritt=0}ansage()};
$('anz').onclick=()=>{if(schritt)schritt--;else if(runde){runde--;schritt=reihe(runde).length-1}ansage()};
$('an0').onclick=()=>{runde=schritt=0;ansage()};
ansage();

/* ---------- Bosse, Sammelliste, Quellen ---------- */
$('bossein').innerHTML=`<div class="tab"><table class="bo"><thead><tr><th>Kampf</th><th>Verwundbar durch</th><th>Achte auf</th><th>Belohnung</th></tr></thead><tbody>${BOSSE.map(b=>{const o=ort(b.o);return `<tr><td><a href="#${o.id}">${o.n}</a><br>${o.gegner}</td><td data-l="Verwundbar durch">${b.schwach}</td><td data-l="Achte auf">${b.gefahr}</td><td data-l="Belohnung">${KRAEFTE.find(k=>k.id===o.kraft).n}</td></tr>`}).join('')}</tbody></table></div>
<h3>Gegner mit Eigenheiten</h3><ul class="gg">
<li><b>Ritter mit Schild:</b> rutschen, springen oder Bazooka. Drehen prallt ab.</li>
<li><b>Zauberer:</b> der grüne Zauber verfolgt dich kurz. Hinlaufen und drehen.</li>
<li><b>Goldgräber mit Dynamit:</b> unbesiegbar. Nach der Explosion vorbei.</li>
<li><b>Mammuts:</b> harmlos. In Arctic Antics gibt jedes ein Leben.</li>
<li><b>Minen unter Wasser:</b> sinken herab. Oben schwimmen, nie drehen.</li>
<li><b>Tiny, Dingodile, N. Tropy:</b> stehen nur in Kugel- und Rennleveln im Weg und sind keine eigenen Bosse.</li></ul>`;
$('sammelin').innerHTML=`<div id="proz" role="status"></div><p>Jedes Teil zählt ein Prozent. Diese Haken sind dieselben wie die Knöpfe in den Stationen.</p>${RAEUME.map(r=>`<div class="sg r-${r.id}"><h3>${r.n}</h3>${LV.filter(o=>o.r===r.id).map(o=>`<div class="sz"><a href="#${o.id}">${o.nr} ${o.n}</a><div>${stuecke(o).map(([k,t])=>ck(k,t)).join('')}</div></div>`).join('')}</div>`).join('')}<div class="sg"><h3>Zusatz</h3><div class="sz"><a href="#banzai">8 Banzai Bonsai</a><div>${ck('s:banzai-platscher','Super-Bauchplatscher (ohne Prozent)')}</div></div></div>`;
$('quellenin').innerHTML=`<p>Diese Lösung ist aus Quellen zusammengestellt, nicht selbst durchgespielt. Kistenzahlen, Zeiten und Fundorte wurden zwischen den Quellen verglichen.</p><h3>Offene Punkte</h3><ul class="un">${li(UNSICHER)}</ul><h3>Quellen</h3><ul class="qu">${QUELLEN.map(q=>`<li>${q[1]?`<a href="${q[1]}" rel="noopener">${q[0]}</a>`:`<b>${q[0]}</b>`}<br>${q[2]}</li>`).join('')}</ul>`;

/* ---------- Fortschritt ---------- */
const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',!!P[b.dataset.t]));
 document.querySelectorAll('[data-m]').forEach(m=>m.classList.toggle('ok',!!P['o:'+m.dataset.m]));
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 const alle=LV.flatMap(o=>stuecke(o).map(s=>s[0])).filter(k=>P[k]),e=t=>alle.filter(t).length;
 const kr=e(k=>k.endsWith('-kristall')),re=e(k=>k.endsWith('-relikt')),ed=alle.length-kr-re,bo=BOSSE.filter(b=>P['o:'+b.o]).length;
 $('proz').innerHTML=`<p class="gz"><b>${alle.length+bo}</b> von 106 Prozent</p><ul>${[['Kristalle',kr,25],['Edelsteine',ed,46],['Relikte',re,30],['Bosse',bo,5]].map(([n,a,b])=>`<li><span>${n}</span><b>${a}/${b}</b><i style="--w:${a/b*100}%"></i></li>`).join('')}</ul>`;
 document.body.classList.toggle('klapp',H.klapp);$('klapp').setAttribute('aria-pressed',H.klapp);
 planer();
}
async function sichern(){
 try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}
 if(!doc||!geladen)return;if(schreibt){nochmal=true;return}
 schreibt=true;try{await doc.set({p:{...P}})}catch{}schreibt=false;if(nochmal){nochmal=false;sichern()}
}
const beruehrt=new Set();
const setze=(k,v)=>{P[k]=v;beruehrt.add(k);zeige();sichern()};
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(!k)return;P[k]=e.target.checked;beruehrt.add(k);zeige();sichern()});
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-t]');if(b)setze(b.dataset.t,!P[b.dataset.t])});
$('klapp').onclick=()=>{H.klapp=!H.klapp;hSichern();zeige()};
$('fassung').onchange=e=>{H.fassung=+e.target.value;hSichern();planer()};
$('planerin').addEventListener('change',e=>{
 const id=e.target.dataset?.z;if(!id)return;const c=lies(e.target.value),schlecht=Number.isNaN(c);
 e.target.setAttribute('aria-invalid',schlecht);
 if(schlecht){$('a-'+id).className='';$('a-'+id).textContent='Bitte so eingeben: 1:12.36';return}
 if(c==null)delete H.zeiten[id];else{H.zeiten[id]=c;e.target.value=cs(c)}
 hSichern();
 if(c!=null&&stufe(ort(id)).s>=0)setze(`s:${id}-relikt`,true);else planer();
});

/* ---------- Suche und Sprünge ---------- */
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss');
const TEXT=Object.fromEntries(ORTE.map(o=>[o.id,norm($(o.id).textContent)]));
function suche(){
 const w=norm($('q').value).split(/\s+/).filter(Boolean);let n=0;
 ORTE.forEach(o=>{const da=w.every(x=>TEXT[o.id].includes(x));$(o.id).hidden=!da;n+=da});
 RAEUME.forEach(r=>{$(r.id).hidden=!ORTE.some(o=>o.r===r.id&&!$(o.id).hidden)});
 $('orte').classList.toggle('sucht',!!w.length);
 $('treffer').textContent=w.length?(n?`${n} ${n===1?'Station passt':'Stationen passen'}`:'Nichts gefunden. Versuch den englischen Levelnamen.'):'';
}
$('q').addEventListener('input',suche);
const leeren=()=>{if($('q').value){$('q').value='';suche()}};
const hin=id=>{const z=$(id);if(!z)return;if(z.closest('#orte')){leeren();if(z.tagName==='ARTICLE')z.classList.add('auf')}z.scrollIntoView()};
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey)return;const id=a.getAttribute('href').slice(1);if($(id)){e.preventDefault();hin(id);history.replaceState(null,'','#'+id)}});
$('weiter').addEventListener('click',()=>hin((naechster()||ORTE.at(-1)).id));
window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});

(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
zeige();
if(location.hash)hin(location.hash.slice(1));
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'600 40 520 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
