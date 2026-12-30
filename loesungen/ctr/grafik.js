// Schema-Zeichnungen als SVG-Text. Farben kommen aus stil.css (Klassen g-…).
const GRAFIK=(()=>{
// Zeichen der Rundenleiste, Mittelpunkt 0,0
const zeichen=(a,f)=>'CTR'.includes(a)?`<circle r="13" class="g-marke f-${f}"/><text y="5.5" class="g-buch f-${f}">${a}</text>`:
 a==='x'?'<path d="M0-13 14 11H-14Z" class="g-gefahr"/><path d="M0-5V3M0 6v2.5" class="g-ruf"/>':
 a==='g'?'<circle r="13" class="g-feld"/><path d="M0 8V1M0 1-6-6M0 1 6-6" class="g-strich"/>':
 a==='a'?'<circle r="13" class="g-feld"/><path d="M-7 5Q0-13 7 4M7-3V5H-1" class="g-abkz"/>':
 '<circle r="6" class="g-feld"/>';
// eine Runde als Band: gleiche Abstände, nur die Reihenfolge zählt
function runde(o){
 const p=RUNDEN[o.id];if(!p)return'';const f=o.marke.f,x=i=>42+(i+.5)*(262/p.length),y=66;
 return `<figure class="runde"><svg viewBox="0 0 340 92" role="img" aria-label="Eine Runde ${o.n} von Start bis Ziel: ${p.map(e=>('CTR'.includes(e[0])?e[0]+' ':e[0]==='a'?'Abkürzung ':'')+e[1]).join(', ')}">
<path d="M14 ${y}H326" class="g-band"/><path d="M34 ${y}H308" class="g-mitte"/>${[6,316].map(a=>`<g transform="translate(${a} ${y-17})"><path d="M0 0h18v34H0z" fill="#fff"/><path d="M0 0h9v8.5H0zM9 8.5h9V17H9zM0 17h9v8.5H0zM9 25.5h9V34H9z" fill="#120504"/></g>`).join('')}
${p.map((e,i)=>{if(e[0]!=='a')return'';const a=x(i),b=i+e[2]+1<p.length?(x(i+e[2])+x(i+e[2]+1))/2:310;return `<path d="M${a} ${y-13}Q${(a+b)/2} ${y-(e[2]>1?86:e[2]?74:56)} ${b} ${y-13}" class="g-abk"/>`}).join('')}
${p.map((e,i)=>`<g transform="translate(${x(i)} ${y})">${zeichen(e[0],f)}</g>`).join('')}</svg>
<ol>${p.map(e=>`<li><svg viewBox="-15 -15 30 30" aria-hidden="true">${zeichen(e[0],f)}</svg>${e[1]}</li>`).join('')}</ol></figure>`;
}
const legende=()=>`<ul class="zeichen">${[['C','Buchstabe für die Marke'],['g','Gabelung'],['a','Abkürzung'],['x','Gefahr'],['m','Markanter Punkt']].map(([a,t])=>`<li><svg viewBox="-15 -15 30 30" aria-hidden="true">${zeichen(a,'rot')}</svg>${t}</li>`).join('')}</ul>`;
const kart=(x,y,w,a='')=>`<g transform="translate(${x} ${y}) rotate(${w})">${a}<path d="M-13-10h8v5h-8zM-13 5h8v5h-8zM5-9h7v4H5zM5 5h7v4H5z" class="g-rad"/><path d="M-12-5H8l6 5-6 5h-20z" class="g-kart"/></g>`;
const drift=()=>`<svg viewBox="0 0 340 350" role="img" aria-label="Ablauf eines Drifts in einer Rechtskurve: hüpfen, landen, dreimal zünden, darunter die Turboleiste">
<path d="M46 250V150Q46 52 144 52H334" class="g-strasse"/><path d="M46 250V150Q46 52 144 52H334" class="g-mitte"/>
${kart(46,226,-90)}${kart(47,146,-66)}${kart(66,88,-26,'<path d="M-14-4l-13 2 13 5z" class="g-flamme"/>')}${kart(114,56,16,'<path d="M-14-5l-18 3 18 7z" class="g-flamme"/>')}${kart(176,49,22,'<path d="M-14-6l-24 4 24 9z" class="g-flamme"/>')}${kart(270,52,0,'<path d="M-14-4l-30 4 30 5z" class="g-flamme"/>')}
<g class="g-t"><text x="84" y="231">Hüpfen und halten</text><text x="84" y="164">Landen, lenken</text><text x="96" y="124">Zünden: 1</text><text x="131" y="104">2</text><text x="178" y="104">3</text><text x="238" y="104">Loslassen</text></g>
<g transform="translate(20 282)"><path d="M0 0h150v26H0z" class="g-gruen"/><path d="M150 0h132v26H150z" class="g-rot"/><path d="M282 0h18v26h-18z" class="g-schwarz"/><path d="M262-10v46" class="g-zeiger"/>
<g class="g-t"><text x="0" y="-12">Zu früh</text><text x="150" y="-12">Rot: zünden</text><text x="300" y="54" text-anchor="end">Voll: Fehlzündung</text></g></g></svg>`;
const sprung=()=>{const X=t=>30+t*165,b=[[.67,46,'klein'],[1,86,'mittel'],[1.5,142,'stark']];return `<svg viewBox="0 0 340 220" role="img" aria-label="Sprungturbo nach Flugzeit: klein ab 0,67 Sekunden, mittel ab 1,0, stark ab 1,5 Sekunden"><path d="M10 176H330" class="g-achse"/>`+
 b.map(([t,h,n],i)=>`<path d="M30 176Q${X(t/2)} ${176-h*1.8} ${X(t)} 176" class="g-bogen b${i}"/><circle cx="${X(t)}" cy="176" r="6" class="g-punkt b${i}"/><g class="g-t"><text x="${X(t)}" y="198" text-anchor="middle">${String(t).replace('.',',')} s</text><text x="${X(t)}" y="214" text-anchor="middle">${n}</text></g>`).join('')+kart(30,170,-28)+`</svg>`};
const knoten=(x,y,w,t,u,c='')=>`<g class="g-knoten ${c}"><rect x="${x-w/2}" y="${y-(u?23:17)}" width="${w}" height="${u?46:34}" rx="4"/><text x="${x}" y="${u?y-3:y+5}">${t}</text>${u?`<text x="${x}" y="${y+14}" class="k">${u}</text>`:''}</g>`;
const tuer=(x,y,n)=>`<g class="g-tuer"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y+5}">${n}</text></g>`;
const welt=()=>`<svg viewBox="0 0 340 440" role="img" aria-label="Karte der fünf Hubwelten mit Türen. Die Zahl nennt die nötigen Bossschlüssel."><g class="g-weg"><path d="M170 34V134M170 134 78 234M170 134 262 234M78 234 170 334M262 234 170 334M170 334 78 412M170 334 262 412"/></g>
${tuer(170,84,3)}${tuer(124,184,2)}${tuer(216,184,2)}${tuer(124,284,1)}${tuer(124,373,2)}${tuer(216,373,4)}
${knoten(170,32,150,'Citadel City','4 Strecken, Pinstripe')}${knoten(170,134,160,'Glacier Park','4 Strecken, Komodo Joe')}${knoten(80,234,150,'N. Sanity Beach','4 Strecken, Ripper Roo','an')}${knoten(260,234,150,'The Lost Ruins','4 Strecken, Papu Papu')}${knoten(170,332,160,'Gem Stone Valley','Slide Col., Turbo Track')}${knoten(78,418,130,'Edelstein-Cups')}${knoten(262,418,130,'Oxides Schiff')}</svg>`;
const baum=()=>{const v=(x,a,b)=>`<path d="M${x} ${a}V${b}"/>`;return `<svg viewBox="0 0 340 560" role="img" aria-label="Freischaltbaum von der ersten Trophäe bis zum letzten Rennen gegen Oxide"><g class="g-weg">${v(170,30,176)}<path d="M170 176 60 246M170 176V246M170 176 280 246M60 246V322H100M170 246V322M118 340V390M118 410V530M282 246V462M250 480V530"/></g>
${knoten(170,26,170,'4 Trophäen je Welt')}${knoten(170,92,170,'Bossrennen')}${knoten(170,164,210,'Bossschlüssel','4 Schlüssel: Oxide, Rennen 1','an')}
${knoten(58,246,100,'Arenen','4 lila Marken')}${knoten(170,246,104,'CTR-Marken','16, vier Farben')}${knoten(282,246,100,'Relikte','16 Strecken')}
${knoten(152,322,164,'5 Edelstein-Cups','je 4 Marken')}${knoten(118,392,150,'Turbo Track','alle 5 Edelsteine')}${knoten(238,462,150,'Slide Coliseum','ab 10 Relikten')}${knoten(170,532,250,'Oxide, letztes Rennen','alle 18 Relikte','ende')}</svg>`};
return{runde,legende,drift,sprung,welt,baum};
})();
