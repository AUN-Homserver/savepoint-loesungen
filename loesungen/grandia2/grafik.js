// Eigene Schema-Zeichnungen. Alle Farben kommen aus stil.css
const rahmen=(titel,h,inhalt,unten='')=>`<figure class="plan"><figcaption>${titel}</figcaption><svg viewBox="0 0 360 ${h}" role="img" aria-label="${titel}">${inhalt}</svg>${unten}</figure>`;
const schild=(x,y,b,t,c='')=>{const z=t.split('|');return `<g class="schild ${c}"><rect x="${x}" y="${y}" width="${b}" height="${z.length*18+16}" rx="8"/>${z.map((s,i)=>`<text x="${x+b/2}" y="${y+21+i*18}">${s}</text>`).join('')}</g>`};
const pfeil=(x,y,u,v)=>{const g=Math.atan2(v-y,u-x),e=[u-9*Math.cos(g),v-9*Math.sin(g)].map(n=>n.toFixed(1));return `<path class="weg" d="M${x} ${y}L${e}"/><path class="spitze" d="M-9-6L2 0L-9 6Z" transform="translate(${u} ${v}) rotate(${(g*180/Math.PI).toFixed(1)})"/>`};

// Lageskizze der Ruine: Punkte als [Spalte 0 bis 64, Zeile 0 bis 33, Zeichen], Sperren als [Spalte, Zeile]
const ruine=(titel,punkte,sperren,liste)=>{
 const o=([c,r])=>[26+(64-c)/64*308,30+(33-r)/33*222];
 return rahmen(titel,282,`<rect class="flaeche" x="14" y="18" width="332" height="246" rx="8"/>
 ${sperren.map(p=>{const [x,y]=o(p);return `<path class="sperre" d="M${x-7} ${y-7}l14 14m0-14l-14 14"/>`}).join('')}
 ${punkte.map(([c,r,t])=>{const [x,y]=o([c,r]);return `<circle class="punkt" cx="${x}" cy="${y}" r="13"/><text class="hell" x="${x}" y="${y+5}">${t}</text>`}).join('')}
 ${pfeil(96,2,96,26)}<text class="links" x="108" y="13">Eingang</text>${pfeil(326,188,356,188)}<text x="308" y="176">Ausgang</text>
 <g transform="translate(320 48) rotate(45)"><path class="spitze" d="M0-20L8 6L0 1L-8 6Z"/></g><text x="336" y="66">N</text>`,`<ol class="legende">${liste.map(x=>`<li>${x}</li>`).join('')}</ol>`)};

// Türfolge: L oder R je Raum
const folge=(y,titel,f)=>`<text class="links fett" x="10" y="${y}">${titel}</text>`+f.map((r,i)=>{const x=10+i*58;return `<rect class="tuerfeld ${r}" x="${x}" y="${y+12}" width="50" height="62" rx="8"/><path class="tpfeil" d="M${r==='L'?`${x+36} ${y+38}H${x+15}m9-9l-9 9l9 9`:`${x+14} ${y+38}H${x+35}m-9-9l9 9l-9 9`}"/><text class="klein ${r}" x="${x+25}" y="${y+67}">${r==='L'?'links':'rechts'}</text>`}).join('');

// Sechs Kugeln im Kreis: [Winkel ab Norden, Text, Klasse]
const kugeln=(y,titel,a)=>`<text class="fett" x="180" y="${y}">${titel}</text><circle class="ring" cx="180" cy="${y+122}" r="66"/>`+a.map(([w,t,c=''])=>{const g=w*Math.PI/180,x=180+66*Math.sin(g),v=y+122-66*Math.cos(g),z=t.split('|'),r=Math.sin(g);const tx=Math.abs(r)<.2?x:x+(r>0?24:-24),an=Math.abs(r)<.2?'middle':r>0?'start':'end',ty=Math.abs(r)<.2?(Math.cos(g)>0?v-22-(z.length-1)*17:v+34):v+5-(z.length-1)*8;return `<circle class="kugel ${c}" cx="${x}" cy="${v}" r="16"/>${z.map((s,i)=>`<text x="${tx}" y="${ty+i*17}" style="text-anchor:${an}">${s}</text>`).join('')}`}).join('');

// IP-Leiste als Schema: Gegner bei g, Text
const leiste=(y,g,titel,text,c)=>`<text class="links fett" x="10" y="${y}">${titel}</text><rect class="spur" x="10" y="${y+12}" width="340" height="16" rx="8"/><rect class="zone" x="240" y="${y+12}" width="110" height="16" rx="8"/><path class="strich" d="M240 ${y+6}v28M349 ${y+6}v28"/><circle class="gegner" cx="${10+g*3.4}" cy="${y+20}" r="12"/><text class="links ${c}" x="10" y="${y+52}">${text}</text>`;

const kr=(x,y,f,an)=>`<path class="kristall ${an?f:'aus'}" d="M${x} ${y-18}l11 12v13l-11 11l-11-11v-13z"/>`;
const kristallzeile=(y,nr,t,b,g,r)=>`<text class="links" x="10" y="${y+5}">${nr}. ${t}</text>${kr(248,y,'blau',b)}${kr(292,y,'gelb',g)}${kr(336,y,'rot',r)}`;

const GRAFIK={
leiste:rahmen('Wann ein Critical abbricht',246,`<text class="klein" x="240" y="14">COM</text><text class="klein rechts" x="350" y="14">ACT</text>`
 +leiste(30,38,'Gegner vor COM','Treffer, aber noch nichts zum Abbrechen','')
 +leiste(108,82,'Gegner zwischen COM und ACT','Aktion weg, er fällt weit zurück','gut')
 +leiste(186,99,'Gegner bei ACT','Zu spät, er ist schon dran','')),
kerzen:rahmen('Die vier Kerzen in Liligue Cave',304,
 pfeil(180,52,180,84)+pfeil(120,120,88,160)+pfeil(88,214,88,246)+pfeil(166,272,196,272)+pfeil(272,246,272,214)
 +schild(80,8,200,'Schalter am Podest|zwei Türen gehen auf','start')+schild(80,84,200,'Nordtür')
 +schild(10,160,156,'Grün|Kiste, dann Kerze','gruen')+schild(10,246,156,'Rot|Kiste nach Westen','rot')
 +schild(196,246,154,'Blau|andere Tür, oben','blau')+schild(196,160,154,'Gelb am Podest|Tür zum Boss','gelb')),
ruine:ruine('Die Ruine, ungefähre Lage',[[46,24,1],[36,17,2],[26,10,3],[56,4,4],[58,24,5]],[],['500 G','BlackQuartz Helm','1.500 G','Earthen Cuirass','Aussichtsturm, noch leer']),
ruine2:ruine('Sonderstufe der Ruine, ungefähre Lage',[[38,8,1],[36,4,2],[6,8,3],[10,23,4],[33,14,5],[26,25,6],[42,12,7],[58,23,8]],[[42,5],[44,8.6],[55,8.4],[2,18.5],[62,18.5],[23,27],[43.5,28],[55.5,27.5]],['Lore of Magic','Platinum Feather','Energy Charm','Sonic Belt','Demon Necklace','Astral Miracle','Soul of a Hero','Turm mit Fairy Egg']),
adern:rahmen('Türen auf dem kürzesten Weg',206,folge(18,'Vein Passage',['L','R','L','R','L','L'])+folge(124,'Artery Passage',['R','L','L','R','L','R']),'<p class="unter">Geht eine Tür nicht auf, drück zuerst den blauen Knopf im Raum.</p>'),
kristalle:rahmen('Welcher Kristall wann leuchtet',292,`<text class="klein" x="248" y="16">Blau</text><text class="klein" x="292" y="16">Gelb</text><text class="klein" x="336" y="16">Rot</text>`
 +kristallzeile(46,1,'Aufzug zu Ebene 2',1,0,0)+kristallzeile(94,2,'Nach den Dual Fists',1,1,0)+kristallzeile(142,3,'Nach den Guardians',1,1,1)+kristallzeile(190,4,'Kiste mit Dragon Egg',0,1,1)+kristallzeile(238,5,'Zum Control Room',1,0,1)
 +`<text class="links klein" x="10" y="282">Schritt 4 ist freiwillig, lohnt sich aber.</text>`),
kugeln:rahmen('Was die Kugeln öffnen',500,kugeln(20,'Teil 1',[[0,'Dirk'],[45,'Potion of|Azure'],[135,'Monster','boese'],[225,'Monster','boese'],[315,'Weiter','ziel']])
 +kugeln(270,'Teil 2',[[0,'Indigo Potion'],[45,'God of War|Helm'],[90,'Weiter','ziel'],[180,'Monster','boese'],[270,'Monster','boese']]),'<p class="unter">Norden ist oben. Die übrigen Kugeln beschreibt keine Quelle.</p>')
};
