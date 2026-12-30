// Zeichnungen, alle selbst entworfen. Farben kommen über Klassen aus stil.css
const pfeil=id=>`<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" class="zf-spitze"/></marker></defs>`;
const zeilen=(x,y,t,k='')=>t.map((z,i)=>`<text x="${x}" y="${y+i*17}" text-anchor="middle" class="${k}">${z}</text>`).join('');

// Parkplan: auf = Liste offener Parks, da = aktueller Park
function parkplan(auf,da){
 const kn={mi:[4,8,['Mystery','Island'],'8 Kristalle'],hf:[264,8,['Happily Ever','Faster'],'10 Kristalle'],tw:[264,154,['Tyrannosaurus','Wrecks'],'12 Kristalle'],tt:[264,300,['Tomb','Town'],'15 Kristalle'],al:[4,300,['Astro','Land'],'20 Kristalle']};
 const mitte={mi:[60,50],hf:[320,50],tw:[320,196],tt:[320,342],al:[60,342]};
 let s=pfeil('pfplan');
 for(const [id,[x,y]] of Object.entries(mitte))s+=`<path d="M190 196L${x} ${y}" class="${auf.includes(id)?'weg-auf':'weg-zu'}"/>`;
 s+='<path d="M60 196H190" class="weg-auf"/>';
 s+='';
 s+=[['M120 36H258'],['M320 96V148'],['M320 242V294'],['M260 356H122']].map(([d])=>`<path d="${d}" class="folge" marker-end="url(#pfplan)"/>`).join('');
 for(const [id,[x,y,n,k]] of Object.entries(kn)){const o=auf.includes(id);
  s+=`<g class="park-${id} ${o?'':'zu'}"><rect x="${x}" y="${y}" width="112" height="84" rx="8" class="feld"/>${id===da?`<rect x="${x-3}" y="${y-3}" width="118" height="90" rx="10" class="da"/>`:''}<circle cx="${x}" cy="${y+42}" r="7" class="loch"/><circle cx="${x+112}" cy="${y+42}" r="7" class="loch"/>${zeilen(x+56,y+24,n,'pn')}<text x="${x+56}" y="${y+70}" text-anchor="middle" class="pk">${k}</text></g>`}
 s+=`<g><rect x="4" y="166" width="96" height="60" rx="8" class="ruhig"/>${zeilen(52,191,['Von Clutchs','Schloss'],'pt')}</g>`;
 s+=`<g class="park-mw"><circle cx="190" cy="196" r="52" class="feld"/>${da==='mw'?'<circle cx="190" cy="196" r="56" class="da"/>':''}${Array.from({length:12},(_,i)=>`<circle cx="${(190+Math.cos(i*Math.PI/6)*44).toFixed(1)}" cy="${(196+Math.sin(i*Math.PI/6)*44).toFixed(1)}" r="3" class="birne"/>`).join('')}<text x="190" y="201" text-anchor="middle" class="pn">Midway</text></g>`;
 return `<svg viewBox="-8 0 396 392" role="img" aria-label="Schema: Der Midway liegt in der Mitte, die fünf Parks hängen daran. Pfeile zeigen die Reihenfolge, die Zahl den Preis der Sprungplatte.">${s}</svg><figcaption>Schema, kein Lageplan. Pfeile zeigen die Reihenfolge der Tore, die Zahl nennt den Preis der Sprungplatte im Park.</figcaption>`;
}

// Clash in vier Bildern, Blick von oben
const wagen=(x,y,k,w=0)=>`<g transform="translate(${x} ${y}) rotate(${w})" class="${k}"><path d="M-34 -21h18M-34 21h18M14 -21h18M14 21h18" class="reifen"/><path d="M-40 -15Q-40 -19 -34 -19H18Q42 -15 42 0T18 19H-34Q-40 19 -40 15Z" class="blech"/><path d="M2 -13H14Q20 0 14 13H2Z" class="glas"/><path d="M-30 -10H-10V10H-30Z" class="sitz"/></g>`;
const strasse='<path d="M0 14H240V136H0Z" class="bahn"/><path d="M0 14H240M0 136H240" class="rand"/><path d="M6 75h28M66 75h28M126 75h28M186 75h28" class="strich"/>';
function clashablauf(){
 const b=[
  ['Heranfahren','Fahr neben oder hinter einen Gegner und drück Dreieck. Dein Wagen wird bläulich.',wagen(80,104,'du blau')+wagen(140,46,'er')+'<path d="M104 88Q124 82 130 72" class="zug"/>'],
  ['Verbunden','Beide Wagen stecken zusammen. Du sitzt an der Kanone, der andere lenkt.',wagen(100,60,'er')+wagen(100,92,'du')+'<circle cx="98" cy="76" r="13" class="turm"/><path d="M98 76L142 76" class="rohr"/>'],
  ['Schießen','Räum die Gegner hinter und neben dir ab. R1 tauscht die Plätze.',wagen(150,60,'er')+wagen(150,92,'du')+'<circle cx="148" cy="76" r="13" class="turm"/><path d="M148 76L106 70" class="rohr"/><path d="M96 68L66 62" class="schuss"/>'+wagen(36,56,'feind',-14)+'<path d="M62 40l6 12l13 -4l-7 12l11 8l-14 1l-2 13l-8 -11l-12 6l5 -13l-11 -8l14 -2Z" class="knall"/>'],
  ['Trennen','Munition leer? Dreieck. Wer trennt, bekommt kurz Schub. Dann gleich neu verbinden.',wagen(76,50,'er')+wagen(160,102,'du')+'<path d="M112 94H86M114 102H72M112 110H90" class="schub"/>'],
 ];
 return `<div class="bilder">${b.map(([t,x,s])=>`<div><svg viewBox="0 0 240 150" role="img" aria-label="${t}">${strasse}${s}</svg><h3>${t}</h3><p>${x}</p></div>`).join('')}</div><figcaption>Pink bist du, Türkis dein Partner, Gelb ein Gegner.</figcaption>`;
}

// Kreislauf der Edelsteine
function edelkette(){
 const k=(x,y,t,c)=>`<rect x="${x}" y="${y}" width="138" height="62" rx="8" class="${c}"/>${zeilen(x+69,y+(t.length>1?27:36),t,c==='ruhig'?'pt':'pn')}`;
 return `<svg viewBox="0 0 360 250" role="img" aria-label="Kreislauf: Kristalle sammeln, Sprungplatte bezahlen, Edelstein holen, Tor im Midway öffnen">${pfeil('pfkette')}
 ${["M148 45H210","M285 80V162","M212 199H150","M75 164V82"].map(d=>`<path d="${d}" class="folge" marker-end="url(#pfkette)"/>`).join("")}
 ${k(6,14,['Kristalle','sammeln'],'ruhig')}${k(216,14,['Sprungplatte','bezahlen'],'ruhig')}${k(216,168,['Kraft-Edelstein','holen'],'ruhig')}${k(6,168,['Tor im Midway','öffnen'],'ruhig')}
 <g transform="translate(180 124)"><path d="M0 -30L24 -12L15 24H-15L-24 -12Z" class="stein1"/><path d="M0 -30L8 -10L0 24L-8 -10Z" class="stein2"/></g></svg><figcaption>Kette 1: Dieser Kreis läuft in jedem Park einmal. Nach dem fünften Tor folgt das Finale.</figcaption>`;
}
// Treppe der Autos und Waffen
function stufentreppe(){
 const t=[['Stufe 1','6 Autos'],['Stufe 2','8 Autos'],['Stufe 3','8 Autos'],['Waffen 2','500 Münzen'],['Waffen 3','1 Kristall']];
 return `<svg viewBox="0 0 400 250" role="img" aria-label="Treppe der Freischaltungen: Autos Stufe 1, 2 und 3, danach Waffen Stufe 2 und 3">${t.map(([a,t2],i)=>{const b=i<3?70:90,x=i<3?4+i*73:223+(i-3)*93,y=172-i*36;return `<rect x="${x}" y="${y}" width="${b}" height="${246-y}" class="tr${i<3?1:2}"/><text x="${x+b/2}" y="${y+24}" text-anchor="middle" class="ps">${a}</text><text x="${x+b/2}" y="${y+43}" text-anchor="middle" class="pk">${t2}</text>`}).join('')}</svg><figcaption>Kette 2: Eine Stufe öffnet sich erst, wenn die davor vollständig ist. Stufe 1 zählt ohne die zwei Startwagen.</figcaption>`;
}
// Sticks in der Stuntarena
function stuntsticks(){
 const st=(x,p)=>`<circle cx="${x}" cy="168" r="34" class="ruhig"/><circle cx="${x}" cy="168" r="19" class="stick"/><path d="${p}" class="folge" marker-start="url(#pfstunt)" marker-end="url(#pfstunt)"/>`;
 return `<svg viewBox="0 0 360 236" role="img" aria-label="Linker Stick kippt den Wagen, rechter Stick dreht ihn flach">${pfeil('pfstunt')}
 <g transform="translate(90 62) rotate(-24)"><path d="M-40 8V-6L-16 -10L-6 -24H14L24 -8H42V8Z" class="du-blech"/><circle cx="-24" cy="10" r="10" class="rad"/><circle cx="26" cy="10" r="10" class="rad"/></g><path d="M36 50Q40 14 78 10M146 72Q142 106 104 112" class="folge" marker-end="url(#pfstunt)"/>
 ${wagen(270,62,'du',-20)}<path d="M214 60Q222 12 270 10M326 64Q318 112 270 114" class="folge" marker-end="url(#pfstunt)"/>
 ${st(90,'M90 128V208')}${st(270,'M230 168H310')}
 ${zeilen(90,228,['Links: kippen'],'pt')}${zeilen(270,228,['Rechts: drehen'],'pt')}</svg><figcaption>Lass in der Luft das Gas los. Beide Sticks zusammen bringen die meisten Punkte.</figcaption>`;
}
