/* Schema-Zeichnungen, alle selbst gezeichnet und nicht maßstäblich. Jede Funktion liefert ein SVG als Text. */
const EDEL='M12 2 21 8 21 14 12 22 3 14 3 8Z';
const stein=(f,x=0,y=0,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="e-${f}" d="${EDEL}"/><path d="M12 2 16 9 12 22 8 9Z M3 8 8 9 16 9 21 8" fill="none" stroke="#04252d" stroke-opacity=".45" stroke-width="1.2"/></g>`;
const kristall=(x=0,y=0,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path class="e-kristall" d="M9 1h6l3 6-4 15h-4L6 7Z"/><path d="M12 1v21" stroke="#04252d" stroke-opacity=".4" stroke-width="1.2"/></g>`;
const kiste=(x=0,y=0,s=1,z='')=>`<g transform="translate(${x} ${y}) scale(${s})"><rect class="k-holz" x="2" y="3" width="20" height="19" rx="2"/><path d="M2 9h20M2 16h20" stroke="#04252d" stroke-opacity=".35" stroke-width="1.4"/>${z?`<text x="12" y="17.5" text-anchor="middle" class="kz">${z}</text>`:''}</g>`;
const relikt=(x=0,y=0,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" class="e-relikt"><path d="M12 11C6 8 7 1.500 12 1.500S18 8 12 11Zm0-2.500c2.500-2 2-4.500 0-4.500s-2.500 2.500 0 4.500Z" fill-rule="evenodd"/><path d="M5 10.500h14v3.500h-5V22h-4v-8H5Z"/></g>`;
const ico=(g,c='')=>`<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true">${g}</svg>`;

// Bild je Epoche, 48 x 48, einfarbig
const EPBILD={
 urzeit:'<path d="M4 40 17 16h12l15 24Z"/><path d="M18 13c0-6 4-4 4-9 4 3 2 5 6 9Z" opacity=".75"/>',
 aegypten:'<path d="M23 8 3 40h20Z"/><path d="M25 8v32h20Z" opacity=".65"/>',
 mauer:'<path d="M3 40V26h4v4h4v-4h4v4h3V12h3v4h4v-4h4v4h3v14h3v-4h4v4h4v-4h2v14Z"/><path d="M21 30h6v10h-6Z" fill="#04252d" opacity=".55"/>',
 mittelalter:'<path d="M8 42V14H5V6h5v4h4V6h5v4h4V6h2v0h4v4h4V6h5v0h5v8h-3v28Z"/><path d="M20 42V30a4 4 0 0 1 8 0v12Z" fill="#04252d" opacity=".55"/>',
 arabien:'<path d="M8 42V27c0-8 9-9 14-17l2-6 2 6c5 8 14 9 14 17v15Z"/><path d="M19 42V32a5 5 0 0 1 10 0v10Z" fill="#04252d" opacity=".55"/>',
 piraten:'<path d="M23 4v24H8C10 18 16 10 23 4Z"/><path d="M26 9c7 5 11 12 12 19H26Z" opacity=".65"/><path d="M4 32h40l-6 10H10Z"/>',
 tiefsee:'<path d="M5 26c6-11 21-13 29-3l9-7v20l-9-7C26 39 11 37 5 26Z"/><circle cx="15" cy="23" r="2.500" fill="#04252d"/><circle cx="35" cy="9" r="3" opacity=".65"/><circle cx="27" cy="6" r="2" opacity=".65"/>',
 flieger:'<path d="M4 13h40v6H4ZM4 27h40v6H4Z"/><path d="M12 19h3v8h-3ZM33 19h3v8h-3Z" opacity=".65"/><circle cx="24" cy="23" r="9"/><path d="M22.500 6h3v34h-3Z" opacity=".65"/>',
 strasse:'<path d="M18 6h12l14 36H4Z"/><path d="M23 9h2l.6 7h-3.200ZM22.200 20h3.600l.8 8h-5.200ZM21 32h6l1 9h-8Z" fill="#04252d" opacity=".6"/>',
 zukunft:'<path d="M4 42V24h8v18ZM14 42V12l5-6 5 6v30ZM26 42V20h8v22ZM36 42V28h8v14Z"/><path d="M17 15h4v3h-4ZM17 22h4v3h-4ZM29 24h3v3h-3ZM7 28h2v3H7ZM39 32h2v3h-2Z" fill="#04252d" opacity=".6"/>',
 boss:'<path d="M9 5h30v6L28 24l11 13v6H9v-6l11-13L9 11Z"/><path d="M15 37l9-9 9 9Z" fill="#04252d" opacity=".55"/>',
 nabe:'<path fill-rule="evenodd" d="M24 4a20 20 0 1 0 0 40 20 20 0 0 0 0-40Zm0 6a14 14 0 1 1 0 28 14 14 0 0 1 0-28Z"/><path d="M22.500 14h3v9.200l6.500 4-1.600 2.600-7.900-4.900Z"/>'};
// Zahnradscheibe um das Epochenbild: wiederkehrendes Element
const zahnrad=(n,ra,ri,cx,cy)=>{let d='';for(let i=0;i<n;i++){const w=2*Math.PI/n,a=i*w-Math.PI/2,p=(r,b)=>`${(cx+r*Math.cos(b)).toFixed(1)} ${(cy+r*Math.sin(b)).toFixed(1)}`;d+=`${i?'L':'M'}${p(ri,a-w*.3)}L${p(ra,a-w*.18)}L${p(ra,a+w*.18)}L${p(ri,a+w*.3)}`}return d+'Z'};
const scheibe=ep=>`<svg class="scheibe ep-${ep}" viewBox="0 0 100 100" aria-hidden="true"><path class="zahn" d="${zahnrad(16,49,42,50,50)}"/><circle class="tor" cx="50" cy="50" r="34"/><g transform="translate(26 25)" class="epb">${EPBILD[ep]}</g></svg>`;

const tx=(x,y,t,c='',a='start')=>`<text x="${x}" y="${y}" class="t ${c}" text-anchor="${a}">${t}</text>`;
const pf=(d,c='')=>`<path d="${d}" class="weg ${c}" marker-end="url(#spitze)"/>`;
const bild=(h,titel,inhalt)=>`<svg class="schema" viewBox="0 0 360 ${h}" role="img" aria-label="${titel}">${inhalt}</svg>`;
const SPITZE='<svg width="0" height="0" class="defs" aria-hidden="true"><defs><marker id="spitze" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 10 5 0 10Z" fill="context-stroke"/></marker></defs></svg>';

function karte(){
 const R=[[1,'1 bis 5','Tiny Tiger'],[2,'6 bis 10','Dingodile'],[3,'11 bis 15','N. Tropy'],[4,'16 bis 20','N. Gin'],[5,'21 bis 25','Cortex']],cx=180,cy=186,r=122;let s='';
 const P=R.map((_,i)=>{const a=(162+i*54)*Math.PI/180;return[cx+r*1.05*Math.cos(a),cy+r*Math.sin(a)]});
 P[0]=[54,206];P[1]=[80,92];P[2]=[180,52];P[3]=[280,92];P[4]=[306,206];
 P.forEach(([x,y])=>s+=`<path d="M${cx} ${cy}L${x} ${y}" class="gang"/>`);
 s+=`<path d="M180 214V300" class="gang keller"/><path class="zahn" d="${zahnrad(18,52,45,cx,cy)}"/><circle class="torh" cx="180" cy="186" r="39"/>${tx(180,183,'Zeit-','fett dunkel','middle')}${tx(180,199,'maschine','fett dunkel','middle')}`;
 P.forEach(([x,y],i)=>{const[n,l,b]=R[i];s+=`<circle cx="${x}" cy="${y}" r="46" class="kammer"/>${tx(x,y-12,'Raum '+n,'fett','middle')}${tx(x,y+5,l,'','middle')}${tx(x,y+21,b,'leise','middle')}`});
 s+=`<rect x="14" y="300" width="332" height="96" rx="14" class="kammer"/>${tx(180,322,'Keller, ab 5 Relikten','fett','middle')}`;
 [[26,5],[27,10],[28,15],[29,20],[30,25]].forEach(([l,k],i)=>{const x=50+i*65;s+=`<circle cx="${x}" cy="350" r="17" class="torh"/>${tx(x,355,l,'fett dunkel','middle')}${tx(x,385,k+' Rel.','','middle')}`});
 return bild(404,'Karte: Fünf Räume rund um die Zeitmaschine, darunter der Keller mit den Eingängen 26 bis 30',s);
}
function kette(){
 const z=[['gelb','Eingang 27','ab 10 Relikten','Dino Might!','samt Eggipus Rex'],['rot','Deep Trouble','auf dem Rückweg','Bone Yard','2. Edelstein'],['lila','High Time','Todesweg','Tomb Time','2 Edelsteine'],['blau','Tomb Wader','Todesweg','Sphynxinator','2. Edelstein'],['gruen','Flaming Passion','Todesweg','Gone Tomorrow','2 Edelsteine']];
 let s=tx(8,18,'Fundort','fett')+tx(236,18,'öffnet','fett');
 z.forEach(([f,a,b,c,d],i)=>{const y=34+i*56;s+=`<path d="M8 ${y+46}H352" class="linie"/>${tx(8,y+17,a,'fett')}${tx(8,y+35,b,'leise')}${pf(`M138 ${y+20}H156`)}${stein(f,164,y+3,1.45)}${pf(`M206 ${y+20}H226`)}${tx(236,y+17,c,'fett')}${tx(236,y+35,d,'leise')}`});
 s+=['gelb','rot','lila','blau','gruen'].map((f,i)=>stein(f,8+i*26,322,1)).join('')+pf('M146 334H226')+tx(236,331,'Bug Lite','fett')+tx(236,349,'2. Edelstein','leise');
 return bild(360,'Welcher farbige Edelstein wo liegt und welches Level er öffnet',s);
}
const Z={
 roadcrash:()=>bild(250,'Skizze: Das Alienschild steht links kurz nach der ersten Baustelle',
  `<path d="M150 250C150 170 176 130 214 92 246 60 262 36 266 0H330C326 52 304 88 272 122 236 160 222 190 222 250Z" class="teer"/><path d="M186 246C186 176 210 142 244 106 276 74 294 44 298 4" class="mittel"/>
  <path d="M154 206H218M160 176H226" class="sperre"/>
  <path d="M116 74 142 100 116 126 90 100Z" class="schild"/><path d="M116 86c10 0 12 9 8 17-3 6-5 9-8 9s-5-3-8-9c-4-8-2-17 8-17Z" fill="#04252d"/><path d="M116 126V150" class="mast"/>
  ${pf('M172 246C174 190 176 160 150 118','heiss')}${tx(8,34,'Alienschild umwerfen','fett')}${tx(8,52,'führt zu Hot Coco','leise')}${tx(232,196,'erste Baustelle','')}${tx(8,240,'Links halten','')}`),
 dinomight:()=>bild(236,'Skizze: Bei der Jagd auf dem gelben Weg den zweiten Flugsaurier nehmen',
  `<rect x="0" y="72" width="360" height="92" class="erde"/><path d="M70 72h26v92H70ZM196 72h20v92h-20Z" class="lava"/><path d="M8 100l26-14 10 18 20 8-20 12-8 22-30-6Z" class="gegner"/>
  <path d="M118 88h56v14h-56ZM246 88h56v14h-56Z" class="holz"/><path d="M146 84 122 62 144 72 146 58 150 72 172 62Z" class="gegner"/><path d="M274 84 250 62 272 72 274 58 278 72 300 62Z" class="ziel"/>
  ${pf('M66 138C120 156 160 134 190 134 222 134 238 126 262 108','')}${pf('M274 52V14','heiss')}
  ${tx(146,46,'1. auslassen','','middle')}${tx(264,30,'2. zugreifen','fett','end')}${tx(8,190,'Triceratops hinter dir, Lava in Orange.','')}${tx(8,210,'Ohne Maske hinein, sonst stirbt der','')}${tx(8,228,'Flugsaurier und du bleibst hier.','')}`),
 deeptrouble:()=>bild(262,'Skizze: Zum Ausgang, Ausrufezeichen-Kiste treffen, zurück zum Stapel, sprengen',
  `<path d="M8 44H92V150H336V104" class="rohr"/><path d="M92 150V206H336" class="rohr"/>${pf('M14 44H84')}${pf('M92 56V136')}${pf('M108 150H318')}
  <circle cx="336" cy="92" r="16" class="torh"/>${kiste(286,112,1.15,'!')}<path d="M150 194v24M162 194v24M174 194v24" class="metall"/>
  ${pf('M276 162C220 178 160 172 112 178 104 190 116 206 140 206','heiss')}${pf('M190 206H300','heiss')}${stein('rot',318,190,1.35)}
  ${tx(8,28,'Start','fett')}${tx(330,66,'Ausgang','fett','end')}${tx(196,106,'1. Kiste mit !','','start')}${tx(104,240,'2. Stapel mit TNT','')}${tx(352,240,'3. Rot','fett','end')}`),
 tombtime:()=>bild(232,'Skizze: An der Gabelung geht es links auf den lila Weg, rechts auf den Hauptweg',
  `<path d="M180 222V160M180 160C180 120 84 130 84 74M180 160C180 120 276 130 276 60V24" class="rohr"/>${pf('M180 218V170')}${pf('M170 146C160 122 74 128 74 84','heiss')}${pf('M190 146C204 122 276 122 276 34')}
  ${stein('klar',70,38,1.2)}${stein('lila',138,112,1)}${tx(8,20,'Lila Weg','fett')}${tx(8,104,'Speere','')}${tx(110,58,'19 Kisten','')}${tx(262,72,'Hauptweg','fett','end')}${tx(262,26,'Ausgang','','end')}${tx(192,220,'Gabelung, etwa Mitte','')}`),
 gonetomorrow:()=>bild(238,'Skizze: Der grüne Weg führt nach vorn zurück, erst danach die Umrisskisten holen',
  `<path d="M20 150H340" class="rohr"/>${pf('M22 150H60')}${pf('M120 150H176')}${pf('M206 150H262')}
  <rect x="76" y="136" width="26" height="26" class="umriss"/><rect x="180" y="136" width="26" height="26" class="umriss"/><circle cx="284" cy="150" r="15" class="gruenp"/>
  ${pf('M284 132C284 40 40 30 40 126','heiss')}${stein('klar',222,42,1.2)}${kiste(142,30,1.2,'!')}
  ${tx(180,20,'Grüner Weg: Edelstein und Schaltkiste','fett','middle')}${tx(142,184,'Umrisskisten','','middle')}${tx(284,184,'Plattform','','middle')}${tx(180,212,'Erst stehen lassen. Nach dem grünen Weg','','middle')}${tx(180,230,'sind die Umrisse voll: jetzt zerschlagen.','','middle')}`),
 futurefrenzy29:()=>bild(210,'Skizze: Nach dem Geheimteil zuerst zum normalen Start zurück, dann das ganze Level',
  `<path d="M180 56V130M20 130H340" class="rohr"/>${pf('M180 48V116')}${stein('klar',166,72,1.15)}${pf('M168 124H30','heiss')}${pf('M30 138H318','')}
  ${tx(200,34,'Eingang 29','fett')}<circle cx="180" cy="30" r="12" class="torh"/><circle cx="340" cy="130" r="13" class="torh"/>${tx(40,112,'1. zurück','fett')}${tx(210,112,'2. alles spielen','')}${tx(8,166,'Normaler Start','leise')}${tx(352,166,'Ausgang','leise','end')}${tx(180,198,'Ohne den Rückweg fehlen Kisten.','','middle')}`),
 tinytiger:()=>bild(196,'Ablauf Tiny Tiger: jede Runde ein Sprung mehr, danach zuschlagen, dann Löwen',
  [[3,'Runde 1'],[4,'Runde 2'],[5,'Runde 3']].map(([n,l],i)=>{const y=40+i*52;let s=tx(8,y+4,l,'fett');for(let k=0;k<n;k++)s+=`<path d="M${74+k*28} ${y+4}q14 -26 28 0" class="sprung"/>`;return s+`<path d="M${88+n*28} ${y-18}v24M${82+n*28} ${y-18}v7h12v-7" class="dreiz"/>${tx(262,y-2,'zuschlagen','heisst')}${i<2?tx(262,y+16,'dann Löwen','leise'):tx(262,y+16,'gewonnen','leise')}`}).join('')+tx(8,190,'Jede Runde springt er einmal öfter.','leise')),
 dingodile:()=>bild(232,'Ablauf Dingodile: im Kreis laufen, durch die Lücke, zuschlagen, sofort zurück',
  `<circle cx="118" cy="112" r="96" class="arena"/><circle cx="118" cy="112" r="56" class="eis"/><circle cx="118" cy="112" r="42" class="eis zwei"/><path d="M118 112 194 70 194 154Z" class="luecke"/><circle cx="118" cy="112" r="17" class="gegnerk"/>
  <circle cx="60" cy="50" r="9" class="schatten"/><circle cx="104" cy="30" r="9" class="schatten"/><circle cx="50" cy="160" r="9" class="schatten"/>
  ${pf('M150 192A84 84 0 0 0 200 126','')}${pf('M194 112H142','heiss')}
  ${tx(228,34,'1. Schatten','fett')}${tx(228,52,'zeigen Einschläge','')}${tx(228,86,'2. Im Kreis','fett')}${tx(228,104,'laufen','')}${tx(228,138,'3. Durch die','fett')}${tx(228,156,'Lücke, wirbeln','')}${tx(228,190,'4. Raus, der','fett')}${tx(228,208,'Tank explodiert','')}`),
 ntropy:()=>bild(224,'Ablauf N. Tropy: Kugeln und Strahlen ausweichen, dann über die Plattformen',
  `<rect x="20" y="164" width="130" height="24" rx="5" class="platte"/><rect x="20" y="22" width="130" height="24" rx="5" class="platte"/>${[[24,132],[62,132],[100,100],[62,68],[100,132],[24,68]].map(([x,y],i)=>`<rect x="${x}" y="${y-2}" width="30" height="20" rx="4" class="${[1,2,3].includes(i)?'pan':'paus'}"/>`).join('')}
  <circle cx="84" cy="22" r="11" class="gegnerk"/>${pf('M78 160V142L112 112 82 78 82 50','heiss')}
  ${tx(176,34,'1. Tiefe Kugel: springen','')}${tx(176,54,'2. Hohe: drunter durch','')}${tx(176,74,'3. Strahlen: springen','')}${tx(176,108,'4. Er ist erschöpft:','fett')}${tx(176,126,'hinüber, zuschlagen','')}${tx(176,172,'Danach Seitenwechsel,','leise')}${tx(176,190,'insgesamt dreimal','leise')}${tx(20,212,'Die Plattformen erscheinen zufällig.','leise')}`),
 ngin:()=>bild(250,'Schwachstellen von N. Gin in der ersten Form: Schultern, Arme, Bauch',
  `<path d="M70 60h100l14 40-20 74H76L56 100Z" class="mech"/><rect x="100" y="34" width="40" height="30" rx="8" class="mech"/><path d="M26 92h30v60H26ZM184 92h30v60h-30Z" class="mech"/>
  <circle cx="66" cy="62" r="13" class="gelbp"/><circle cx="174" cy="62" r="13" class="gelbp"/><circle cx="41" cy="146" r="12" class="gelbp"/><circle cx="199" cy="146" r="12" class="gelbp"/><circle cx="120" cy="128" r="13" class="gelbp"/>
  ${[[66,62,1],[174,62,1],[41,146,2],[199,146,2],[120,128,3]].map(([x,y,n])=>tx(x,y+5,n,'fett dunkel','middle')).join('')}
  ${tx(232,56,'1 Schultern','fett')}${tx(232,74,'feuern Raketen','')}${tx(232,106,'2 Arme','fett')}${tx(232,124,'Arm hoch: feuern,','')}${tx(232,142,'dann ausweichen','')}${tx(232,174,'3 Bauch','fett')}${tx(232,192,'nie geschützt','')}${tx(8,220,'Werfer und Arme nur treffen, wenn sie offen sind.','leise')}${tx(8,238,'Danach folgt die zweite Form mit sieben Teilen.','leise')}`),
 cortex:()=>bild(246,'Ablauf Cortex: Maskenmuster in drei Runden, dann ins Loch wirbeln',
  [['Runde 1','Strahl dreht',0],['Runde 2','Wirbelsturm',1],['Runde 3','Aufprall',2]].map(([a,b,i])=>{const x=62+i*118;return `<rect x="${x-52}" y="28" width="104" height="104" rx="12" class="arena"/><circle cx="${x}" cy="80" r="12" class="loch"/>${tx(x,20,a,'fett','middle')}${tx(x,152,b,'','middle')}`+[`<path d="M${x-34} 114 ${x+34} 46" class="strahl"/><circle cx="${x-34}" cy="114" r="8" class="maske1"/><circle cx="${x+34}" cy="46" r="8" class="maske2"/>`,`<path d="M${x-30} 60a34 34 0 1 1 -2 36M${x-20} 66a24 24 0 1 1 -2 26" class="strahl duenn"/><circle cx="${x-26}" cy="58" r="8" class="maske1"/><circle cx="${x+27}" cy="102" r="8" class="maske2"/>`,`<path d="M${x-44} 50h22M${x+14} 50h-22" class="strahl duenn"/><circle cx="${x-24}" cy="50" r="8" class="maske1"/><circle cx="${x-6}" cy="50" r="8" class="maske2"/>`][i]}).join('')+
  `${tx(8,182,'3 Kugeln, dann Minen, dann ist er offen.','')}${pf('M20 216H92','heiss')}<circle cx="118" cy="216" r="12" class="loch"/>${tx(140,212,'Wirbeln, bis er im Loch','fett')}${tx(140,230,'in der Mitte verschwindet','')}`)
};
