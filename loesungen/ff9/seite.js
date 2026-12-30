{
const $=i=>document.getElementById(i),KEY='final-fantasy-ix-fortschritt-v1';
let P={};try{P=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
let doc=null,geladen=false,schreibt=false,nochmal=false;
const ck=(k,t)=>`<label class="ck"><input type="checkbox" data-k="${k}"><span>${t}</span></label>`;
const setze=(i,h)=>{$(i).innerHTML=h},liste=a=>a.map(x=>`<li>${x}</li>`).join('');
const ort=id=>ORTE.find(o=>o.id===id),link=id=>`<a href="#${id}">${ort(id).n}</a>`;

// Stationen
const AKTE=['Die Entführung','Quer durch den Nebel','Zwei Welten','Der letzte Vorhang'];
const boss=b=>`<div class="boss"><h4>${b[0]}</h4><dl><div><dt>HP</dt><dd>${b[2]}</dd></div><div><dt>Schwäche</dt><dd>${b[3]}</dd></div><div><dt>Klauen</dt><dd>${b[4]}</dd></div></dl><p>${b[5]}</p></div>`;
const station=(o,i)=>`<article class="ort" id="${o.id}"><h3>${i+1}. ${o.n}</h3>${ck('o:'+o.id,'Erledigt')}<p class="team">Team: ${o.p}</p>
${o.w?.length?`<div class="warn"><h4>Nicht verpassen</h4><ul>${liste(o.w)}</ul></div>`:''}
<div class="kern"><div><ol>${liste(o.s)}</ol>${(o.g||[]).map(g=>GRAFIK[g]).join('')}</div>
<div class="neben">${o.l?.length?`<div class="schatz"><h4>Schätze</h4><ul>${liste(o.l)}</ul></div>`:''}${o.t?.length?`<div class="tipp"><h4>Tipps</h4><ul>${liste(o.t)}</ul></div>`:''}</div></div>
${o.b?.length?`<div class="bosse">${o.b.map(boss).join('')}</div>`:''}</article>`;
setze('orte',ORTE.map((o,i)=>(o.cd!==ORTE[i-1]?.cd?`<div class="akt" id="cd${o.cd}"><p role="heading" aria-level="2">CD ${o.cd}: ${AKTE[o.cd-1]}</p></div>`:'')+station(o,i)).join(''));

// Feste Abschnitte
setze('hinweise',START.map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join(''));
setze('fehler',liste(FEHLER));
setze('schutz',SCHUTZ.map(([a,b])=>`<div><dt>${b}</dt><dd>${a}</dd></div>`).join(''));
setze('fristliste',FRISTEN.map(([a,b,n,t,o])=>`<div class="frist"><div class="bal" role="img" aria-label="${a===b?'CD '+a:`CD ${a} bis ${b}`}">${[1,2,3,4].map(c=>`<i class="${c>=a&&c<=b?'gilt':''}">${c}</i>`).join('')}</div><div><b><a href="#${o}">${n}</a></b><br>${t}</div></div>`).join(''));
const eintrag=(k,n,t,o)=>`<div class="ein">${ck(k,`<b>${n}</b><small>${t}</small>`)}${o?`<a href="#${o}" aria-label="Zur Station ${ort(o).n}">Station ${ORTE.indexOf(ort(o))+1}</a>`:''}</div>`;
setze('sammelliste',SAMMELN.map(g=>`<div class="gruppe" id="${g.id}"><h3>${g.n} <span class="zahl" data-g="${g.id}"></span></h3><p>${g.i}</p><div class="haken">${g.e.map(e=>eintrag(...e)).join('')}</div></div>`).join(''));
setze('beute',BEUTE.map(([k,n,b,t,o])=>eintrag(k,n,`${b}: ${t}`,o)).join(''));
setze('quiz',QUIZ.map(([f,r])=>`<li><b class="${r?'ja':'nein'}">${r?'Richtig':'Falsch'}</b> ${f}</li>`).join(''));
setze('froschliste',FROESCHE.map(([k,n,l])=>`<div class="frosch"><span>${n}</span>${ck(k,l)}</div>`).join(''));
setze('karten',CHOCO.map(([k,n,w,a,i])=>`<div class="ein" data-a="${a}">${ck(k,`<b>${n}</b><small>${i}</small>`)}<span class="art">${KANN[a]}, ${GRABEN[w]}</span></div>`).join(''));
setze('verstecke',VERSTECKE.map(([k,a,o,i])=>`<div class="ein">${ck(k,`<b>${o}</b><small>${i}</small>`)}<span class="art">${a}</span></div>`).join(''));
setze('blauliste',BLAU.map(([k,n,mp,v])=>`<div class="ein">${ck(k,`<b>${n}</b><small>${v}</small>`)}<span class="art">${mp} MP</span></div>`).join(''));
setze('bossliste',ORTE.flatMap(o=>(o.b||[]).map(b=>`<tr data-s="${b[3]}"><td data-l="Boss"><b>${b[0]}</b></td><td data-l="HP">${b[2]}</td><td data-l="Schwäche">${b[3]}</td><td data-l="Zu klauen">${b[4]}</td><td data-l="Station">${link(o.id)}</td></tr>`)).join(''));
setze('quellliste',QUELLEN.map(([n,u,t])=>`<li><a href="${u}">${n}</a>: ${t}</li>`).join(''));
setze('unsicher',liste(UNSICHER));

const naechster=()=>ORTE.find(o=>!P['o:'+o.id]);
function karten(){
 let n=0;$('karten').querySelectorAll('.ein').forEach(e=>{const zu=+e.dataset.a>+$('kann').value||$('offen').checked&&P[e.querySelector('input').dataset.k];e.hidden=!!zu;if(!zu)n++});
 $('chocon').textContent=`${n} von ${CHOCO.length} Karten`;
}
function zeige(){
 document.querySelectorAll('[data-k]').forEach(c=>{c.checked=!!P[c.dataset.k]});
 ORTE.forEach(o=>$(o.id).classList.toggle('fertig',!!P['o:'+o.id]));
 const f=ORTE.filter(o=>P['o:'+o.id]).length,w=naechster();
 $('weiter').textContent=!w?'Durchgespielt!':f?'Weiter: '+w.n:'Los geht’s';
 $('stand').textContent=f?`${f} von ${ORTE.length} Stationen`:'';
 SAMMELN.forEach(g=>{document.querySelector(`[data-g="${g.id}"]`).textContent=`${g.e.filter(e=>P[e[0]]).length} von ${g.e.length}`});
 karten();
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

// Suche über Text und englische Namen
const glatt=s=>s.toLowerCase().replace(/’/g,"'");
const texte=ORTE.map(o=>glatt($(o.id).textContent+' '+(o.e||'')));
function suche(){
 const w=glatt($('q').value).split(/\s+/).filter(Boolean);let n=0;
 ORTE.forEach((o,i)=>{const da=w.every(x=>texte[i].includes(x));$(o.id).hidden=!da;if(da)n++});
 document.querySelectorAll('.akt').forEach(a=>{a.hidden=w.length>0});
 $('qn').textContent=!w.length?'':n?`${n} ${n===1?'Station':'Stationen'} gefunden`:'Nichts gefunden. Versuch einen kürzeren Begriff.';
}
function leeren(){if($('q').value){$('q').value='';suche()}}
$('q').addEventListener('input',suche);
document.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))leeren()},true);

// Rechner merken ihre Eingaben nur in diesem Browser
const RKEY='final-fantasy-ix-rechner-v1',FELDER=['q','platz0','platz1','platz2','platz3','scharf','stufe1','stufe2','stufe3','stufe4','uort','ustd','umin','kann','offen','schw'];
const zahl=(n,s=1)=>n.toLocaleString('de-DE',{maximumFractionDigits:s,minimumFractionDigits:s});
const CHANCE=[[1,64/256,16/256,1/256],[1,64/256,32/256,32/256]];
function klauen(){
 const c=CHANCE[+$('scharf').checked],i=+document.querySelector('[name=platz]:checked').value;
 let p=c[i];for(let j=i+1;j<4;j++)p*=1-c[j];
 const nach=n=>1-(1-p)**n;
 setze('klauaus',`<p><strong>${zahl(p*100)} %</strong> je Treffer, im Schnitt nach ${Math.round(1/p)===1?'1 bis 2':Math.round(1/p)} Versuchen</p>`+[5,10,20,40].map(n=>`<div class="balken"><span>${n} Versuche</span><i><b style="width:${nach(n)*100}%"></b></i><span>${Math.min(99.9,nach(n)*100).toLocaleString('de-DE',{maximumFractionDigits:nach(n)>.99||nach(n)<.1?1:0})} %</span></div>`).join(''));
}
setze('stufenfelder',[1,2,3,4].map(i=>`<label>Figur ${i}<input id="stufe${i}" type="number" inputmode="numeric" min="1" max="99" value="${[49,50,51,52][i-1]}"></label>`).join(''));
function stufen(){
 const v=[1,2,3,4].map(i=>+$('stufe'+i).value);
 const z=[[5,'Lv. 5 Tod','Todbringer, Thanatos und Yadis töten sofort'],[4,'Lv. 4 Sanctus','Yadis, schwerer Schaden'],[3,'Lv. 3 Deflex','senkt die Abwehr']];
 setze('stufenaus',z.map(([t,n,x])=>{const wer=v.map((s,i)=>s>0&&s%t===0?i+1:0).filter(Boolean);return `<p class="${wer.length?'schlecht':'gut'}"><b>${n}</b>: ${wer.length?`trifft Figur ${wer.join(' und ').replace(/ und (?=.* und )/g,', ')}`:'trifft niemanden'}<br><small>${x}</small></p>`}).join(''));
}
const ZIEL=ORTE.findIndex(o=>o.id==='erinnerung2');
setze('uort',ORTE.slice(0,ZIEL+1).map((o,i)=>`<option value="${o.id}">${i+1}. ${o.n}</option>`).join(''));
function uhr(){
 const i=ORTE.findIndex(o=>o.id===$('uort').value),h=Math.max(0,+$('ustd').value||0),m=Math.min(59,Math.max(0,+$('umin').value||0)),weg=h*60+m,rest=720-weg,offen=ZIEL-i+1,je=rest/offen,bisher=i?weg/i:0;
 const hm=x=>`${Math.floor(x/60)}:${String(Math.round(x%60)).padStart(2,'0')} Std.`;
 setze('uhraus',rest<=0?'<p><strong>Zu spät</strong></p><p>Die 12 Stunden sind um. Steiners nächstbeste Wahl ist das Ragnarok, es wartet auf der Karte Insel am Rand.</p>':
 `<p><strong>${zahl(je,0)} Minuten</strong> je Station, ${offen} liegen noch vor dir</p><div class="balken"><span>Verbraucht</span><i><b style="width:${weg/7.2}%"></b></i><span>${hm(weg)}</span></div><div class="balken"><span>Übrig</span><i><b style="width:${rest/7.2}%"></b></i><span>${hm(rest)}</span></div>`+(i?`<p>Bisher waren es ${zahl(bisher,0)} Minuten je Station. ${bisher<=je?'So reicht es, wenn du das Tempo hältst.':'Du musst schneller werden.'}</p>`:''));
}
function bossfilter(){const s=$('schw').value;document.querySelectorAll('#bossliste tr').forEach(r=>{r.hidden=!!s&&!r.dataset.s.replace(/\(.*?\)/g,'').includes(s)})}
function rechnen(){klauen();stufen();uhr();karten();bossfilter()}
const wert=e=>/checkbox|radio/.test(e.type)?e.checked:e.value;
let ausUhr=false;
try{const g=JSON.parse(localStorage.getItem(RKEY))||{};FELDER.forEach(f=>{if(!(f in g))return;const e=$(f);if(/checkbox|radio/.test(e.type))e.checked=g[f];else e.value=g[f];if(f==='uort')ausUhr=true})}catch{}
if(!ausUhr||!$('uort').value)$('uort').value=ORTE.indexOf(naechster())>=0&&ORTE.indexOf(naechster())<=ZIEL?naechster().id:ORTE[0].id;
for(const a of ['input','change'])document.addEventListener(a,e=>{if(!FELDER.includes(e.target.id))return;rechnen();try{localStorage.setItem(RKEY,JSON.stringify(Object.fromEntries(FELDER.filter(f=>f!=='q').map(f=>[f,wert($(f))]))))}catch{}});
// Suchtext über eine neue Fassung der Seite retten
window.claude?.hot?.snapshot?.(()=>({q:$('q').value}));
window.claude?.hot?.ready?.(d=>{if(d?.q){$('q').value=d.q;suche()}});

(async()=>{try{const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
 doc=db.doc('data/users/'+id+'/fortschritt');
 doc.onSnapshot(s=>{if(s.metadata?.fromCache||schreibt)return;const erst=!geladen,fern=s.exists?(s.data().p||{}):{};
  if(erst){const lokal=P;P={...lokal,...fern};beruehrt.forEach(k=>P[k]=lokal[k]);geladen=true;if(Object.keys(P).some(k=>P[k]!==fern[k]))sichern()}else P={...fern};
  try{localStorage.setItem(KEY,JSON.stringify(P))}catch{}zeige()},()=>{})}catch{}})();
rechnen();
zeige();
// Ausschnitt des Titelbilds auf dem Handy
const bild=()=>$('held').setAttribute('viewBox',innerWidth<800?'600 66 520 560':'0 0 1200 680');bild();addEventListener('resize',bild);
}
