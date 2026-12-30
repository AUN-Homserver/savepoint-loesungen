{
const $=i=>document.getElementById(i),KEY='crash1-fortschritt-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const ort=id=>ORTE.find(o=>o.id===id),link=id=>`<a href="#${id}">${ort(id).n}</a>`,liste=(a,k='')=>`<ul class="${k}">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const um=(k,t)=>`<button type="button" class="um" data-um="${k}" aria-pressed="false">${t}</button>`;
const BONUS={tawna:'Tawna',brio:'Brio',cortex:'Cortex'};
const MIT=REIHE.map(ort),SCHL=[['sunsetvista','wholehog'],['jawsofdarkness','fumbling']];

// Vor dem Start
$('starttext').innerHTML=`<div class="tafeln">${START.map(t=>`<div><h3>${t.t}</h3>${liste(t.p)}</div>`).join('')}</div>`;
$('kisten').innerHTML=`<ul class="kisten">${KISTEN.map(([a,n,t])=>`<li>${G.kiste(a,'kb')}<div><b>${n}</b><span>${t}</span></div></li>`).join('')}</ul><p class="lei">Symbole vereinfacht.</p>`;

// Stationen
const marke=o=>o.art==='boss'?`<div class="marke fels">${G.fels('mb')}<b>${o.hp}</b><small>Treffer</small></div>`:o.kisten?`<div class="marke">${G.kiste('holz','mb')}<b>${o.kisten}</b><small>Kisten</small></div>`:`<div class="marke leer">${G.stein('klar','mb')}</div>`;
function kopf(o){const c=[];
 if(o.gem)c.push(`<span class="schild">${G.stein(o.gem)}${FARBEN[o.gem].g}</span>`);
 if(o.braucht)c.push(`<span class="schild">${G.stein(o.braucht)}braucht ${FARBEN[o.braucht].n} aus ${link(FARBEN[o.braucht].q)}</span>`);
 if(o.schluessel)c.push(`<span class="schild">${G.schluessel()}Schlüssel aus ${link(o.schluessel)}</span>`);
 (o.bonus||[]).forEach(b=>c.push(`<span class="schild">${b==='cortex'?G.schluessel():''}Bonus: ${BONUS[b]}</span>`));
 return c.length?`<div class="schilder">${c.join('')}</div>`:''}
const station=(o,i)=>`<article class="ort ${o.art}" id="${o.id}">${marke(o)}<div class="inh"><h3>${i+1}. ${o.n}</h3>${kopf(o)}${o.vor?`<p class="vor">${o.vor}</p>`:''}<ol>${o.s.map(s=>`<li>${s}</li>`).join('')}</ol>${o.edel?`<div class="edel">${G.stein(o.braucht)}<p>${o.edel}</p></div>`:''}${o.tipp?`<p class="tipp"><b>Tipp:</b> ${o.tipp}</p>`:''}<div class="haken">${ck('o:'+o.id,'Erledigt')}${o.gem?um('s:edelstein-'+o.id,'Edelstein geholt'):''}${(o.bonus||[]).includes('cortex')?um('s:schluessel-'+o.id,'Schlüssel geholt'):''}</div></div>${o.bild?`<aside>${G.fuer(o.bild)}</aside>`:''}</article>`;
$('orte').innerHTML=INSELN.map(n=>`<section id="insel${n.nr}" class="insel i${n.nr}"><div class="ikopf"><div><h2>${n.n}</h2><p class="unter">${n.k}</p><p>${n.t}</p></div>${G.karte(n.nr)}</div><div class="spur">${ORTE.map((o,i)=>o.insel===n.nr?station(o,i):'').join('')}</div></section>`).join('');

// Edelstein-Planer
const frei=o=>(!o.braucht||P['s:edelstein-'+FARBEN[o.braucht].q])&&(!o.schluessel||P['s:schluessel-'+o.schluessel]);
$('planerinhalt').innerHTML=`<p>Tippe an, was du schon hast. Der Planer zeigt sofort, welche Edelsteine jetzt gehen und was dir für den Rest fehlt. Er teilt sich die Haken mit Stationen und Sammelliste.</p>
<div class="planer"><div class="habe" role="group" aria-label="Farbige Edelsteine und Schlüssel">${['gruen','orange','blau','rot','gelb','lila'].map(f=>um('s:edelstein-'+FARBEN[f].q,G.stein(f)+`<span>${FARBEN[f].n}<small>${ort(FARBEN[f].q).n}</small></span>`)).join('')}${SCHL.map(([v,z])=>um('s:schluessel-'+v,G.schluessel()+`<span>Schlüssel<small>${ort(v).n}</small></span>`)).join('')}</div><div id="plan" aria-live="polite"></div></div>
<h3 class="zw">Wer öffnet was?</h3><div class="zwei"><figure>${G.abhaengig()}<figcaption>Links holst du den Edelstein, rechts wird er gebraucht. Castle Machinery geht auch ohne Grün, dort gibt es damit 27 Leben. Manche Lösungen nennen Orange auch „Gold“ und Rot auch „Rosa“.</figcaption></figure>
<div class="deuter"><h3>Wie viele Kisten fehlten?</h3><p>Nach einem Level ohne Tod zeigt das Spiel die Zahl der verpassten Kisten. Trag sie ein.</p><label for="dl">Level</label><select id="dl">${ORTE.filter(o=>o.gem).map(o=>`<option value="${o.id}">${o.n}</option>`).join('')}</select><label for="dz">Verpasste Kisten</label><input id="dz" type="number" inputmode="numeric" min="0" max="70" value="3"><p id="da" aria-live="polite"></p></div></div>`;
function plan(){
 const da=MIT.filter(o=>P['s:edelstein-'+o.id]),off=MIT.filter(o=>!P['s:edelstein-'+o.id]),geht=off.filter(frei),zu=off.filter(o=>!frei(o));
 const grund=o=>{const a=[];if(o.braucht&&!P['s:edelstein-'+FARBEN[o.braucht].q])a.push(`${FARBEN[o.braucht].n} aus ${link(FARBEN[o.braucht].q)}`);if(o.schluessel&&!P['s:schluessel-'+o.schluessel])a.push(`Schlüssel aus ${link(o.schluessel)}`);return a.join(' und ')};
 $('plan').innerHTML=`<p class="zahl"><b>${da.length}</b> von 26 Edelsteinen</p>`+(off.length?`${geht.length?`<p class="next"><b>Als Nächstes:</b> ${link(geht[0].id)}. ${geht[0].gem!=='klar'?`Dort gibt es ${FARBEN[geht[0].gem].n}, gebraucht für ${FARBEN[geht[0].gem].z.map(z=>ort(z).n).join(', ')}.`:''}</p><h3>Jetzt machbar (${geht.length})</h3><ul class="chips">${geht.map(o=>`<li><a href="#${o.id}">${G.stein(o.gem)}${o.n}</a></li>`).join('')}</ul>`:''}${zu.length?`<h3>Noch gesperrt (${zu.length})</h3>${liste(zu.map(o=>`${link(o.id)}: ${grund(o)}`),'sperr')}`:'<p>Nichts ist mehr gesperrt.</p>'}`:`<p class="next"><b>Alle 26 zusammen.</b> Geh in ${link('greathall')} nach rechts über die Edelsteine zum zweiten Ende.</p>`)}
function deuten(){const o=ort($('dl').value),n=Math.floor(+$('dz').value),f=o.braucht&&FARBEN[o.braucht],hat=f&&P['s:edelstein-'+f.q];let t;
 if($('dz').value===''||!(n>=0))t='Trag eine Zahl ab 0 ein.';
 else if(n>o.kisten)t=`In ${o.n} gibt es nur ${o.kisten} Kisten${/lostcity|thelab/.test(o.id)?' (Zahl unsicher)':''}. Prüf Level und Zahl.`;
 else if(!n)t='Alle Kisten erwischt. Ohne verlorenes Leben gibt es dafür den Edelstein.';
 else if(o.fehlt&&!hat)t=n===o.fehlt?`Genau die ${n} Kisten hinter dem Edelstein ${f.n}. Sonst hast du alles, komm mit ${f.n} wieder.`:n>o.fehlt?`${o.fehlt} davon liegen hinter dem Edelstein ${f.n}. ${n-o.fehlt===1?'Eine hast':n-o.fehlt+' hast'} du auf dem normalen Weg übersehen.`:`Weniger als die ${o.fehlt}, die ohne ${f.n} fehlen müssten. Hast du ${f.n} schon, dann hake ihn oben an.`;
 else if(f&&!hat)t=`Ein Teil liegt hinter dem Edelstein ${f.n} aus ${ort(f.q).n}. Wie viele genau, nennen die Quellen nicht.`;
 else t=`${n===1?'Eine Kiste':n+' Kisten'} auf dem Weg übersehen. Schau in der Station ${o.n} nach den Verstecken.`;
 $('da').innerHTML=t+` <a href="#${o.id}">Zur Station</a>`}
$('dl').addEventListener('change',deuten);$('dz').addEventListener('input',deuten);

// Sammelliste, Bosse, Passwörter, Quellen
const mitB=b=>ORTE.filter(o=>(o.bonus||[]).includes(b));
$('liste').innerHTML=`<p>26 Edelsteine und zwei Schlüssel brauchst du für das zweite Ende. Bonusrunden sind freiwillig, außer den beiden von Cortex.</p><div class="sammel">${INSELN.map(n=>`<div><h3>${n.n}: Edelsteine</h3>${ORTE.filter(o=>o.gem&&o.insel===n.nr).map(o=>ck('s:edelstein-'+o.id,`${G.stein(o.gem)}${o.n}`)).join('')}</div>`).join('')}<div><h3>Schlüssel</h3>${SCHL.map(([v,z])=>ck('s:schluessel-'+v,`${G.schluessel()}${ort(v).n}, öffnet ${ort(z).n}`)).join('')}<h3>Brio-Runden</h3>${mitB('brio').map(o=>ck('s:brio-'+o.id,o.n)).join('')}</div><div><h3>Tawna-Runden</h3>${mitB('tawna').map(o=>ck('s:tawna-'+o.id,o.n)).join('')}</div><div><h3>Enden</h3>${ck('s:ende-cortex','Cortex besiegt')}${ck('s:ende-halle','Zweites Ende über die Edelsteine')}</div></div>`;
$('bossliste').innerHTML=`<div class="bosse">${ORTE.filter(o=>o.art==='boss').map(o=>`<a href="#${o.id}">${G.fels('bf')}<span class="bn">${o.n}</span><span class="bt">${o.hp} Treffer</span><span class="bk">${{papupapu:'Nach dem Schlag auf den Nacken springen.',ripperroo:'Große TNT neben seiner Landestelle zünden.',koalakong:'Liegenden Brocken zurückdrehen, Loren abwarten.',pinstripe:'Hinter dem Sessel warten, bis die Waffe klemmt.',nitrusbrio:'Sechs Schleimklumpen, dann drei Sprünge auf den Kopf.',neocortex:'Nur grüne Schüsse zurückdrehen.'}[o.id]}</span></a>`).join('')}</div>`;
const TASTE={X:['Kreuz','<path d="M-5-5L5 5M5-5L-5 5"/>'],O:['Kreis','<circle r="6"/>'],D:['Dreieck','<path d="M0-7L7 5H-7Z"/>'],Q:['Quadrat','<path d="M-5.5-5.5H5.5V5.5H-5.5Z"/>']};
$('passliste').innerHTML=`<p>Ohne Memory Card zeigt dir das Spiel nach dem Speichern ein Passwort: 8 Zeichen für den reinen Spielweg, 24 Zeichen, sobald Edelsteine oder Schlüssel dabei sind. Die japanische Fassung kennt nur die Memory Card. Die Liste hier stammt von Crash Mania, die Prozentzahl auch.</p><details><summary>19 Passwörter anzeigen</summary><ul class="pass">${PASS.map(([n,p,c])=>`<li><b>${n}</b> <span class="lei">${p}</span><div role="img" aria-label="${[...c].map(t=>TASTE[t][0]).join(', ')}">${c.match(/.{1,8}/g).map(z=>`<span class="ach">${[...z].map(t=>`<svg class="t${t}" viewBox="-10 -10 20 20">${TASTE[t][1]}</svg>`).join('')}</span>`).join('')}</div></li>`).join('')}</ul></details>`;
$('quellentext').innerHTML=`<p>Diese Lösung ist aus Quellen zusammengestellt und in eigenen Worten geschrieben, nicht selbst durchgespielt. Sie gilt für das Original von 1996 in Europa und Nordamerika. In der japanischen Fassung sind Sunset Vista und Slippery Climb vertauscht, einige farbige Edelsteine liegen woanders und Papu Papu hält 5 Treffer aus. Die N. Sane Trilogy hat andere Kistenzahlen und Regeln.</p><ul class="quell">${QUELLEN.map(([n,u,t])=>`<li><a href="${u}" rel="noopener">${n}</a><span>${t}</span></li>`).join('')}</ul><h3 class="zw">Unsichere Stellen</h3>${liste(UNSICHER)}`;

// Suche
const texte=new Map(ORTE.map(o=>[o.id,$(o.id).textContent.toLowerCase()]));
function suche(){const w=$('q').value.trim().toLowerCase().split(/\s+/).filter(Boolean);let n=0;
 ORTE.forEach(o=>{const t=w.every(x=>texte.get(o.id).includes(x));$(o.id).hidden=!t;n+=t});
 INSELN.forEach(i=>{const s=$('insel'+i.nr);s.hidden=!s.querySelector('.ort:not([hidden])');s.querySelector('.ikopf').hidden=!!w.length});
 $('treffer').textContent=w.length?(n?`${n} Treffer in den Stationen`:'Kein Treffer. Versuch ein kürzeres Wort oder den englischen Levelnamen.'):''}
const leeren=()=>{if($('q').value){$('q').value='';suche()}};
$('q').addEventListener('input',suche);
const geh=id=>{leeren();location.hash=id;$(id).scrollIntoView()};
document.addEventListener('keydown',e=>{const z=e.target.closest?.('.ziel');if(z&&(e.key==='Enter'||e.key===' ')){e.preventDefault();geh(z.dataset.ort)}});
document.addEventListener('click',e=>{const z=e.target.closest?.('.ziel');if(z)return geh(z.dataset.ort);const a=e.target.closest?.('a[href^="#"]');if(a)leeren();const b=e.target.closest?.('[data-um]');if(b)document.querySelector(`[data-k="${b.dataset.um}"]`).click()});
window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});

const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 document.querySelectorAll('[data-um]').forEach(b=>b.setAttribute('aria-pressed',!!P[b.dataset.um]));
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 document.querySelectorAll('[data-ort]').forEach(a=>a.classList.toggle('fertig',!!P['o:'+a.dataset.ort]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 $('roll').style.setProperty('--p',f/ORTE.length);
 plan();deuten()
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
(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
zeige();
// Ausschnitt des Titelbilds auf dem Handy
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'575 70 520 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
