// Eigene Schema-Zeichnungen, alle 340 Einheiten breit, damit Schrift auf dem Handy lesbar bleibt.
// Klassen: f Fläche, v Fläche betont, w Weg/Strahl, l dünne Linie, d gestrichelt, tv Text auf Betonung, tk kleiner Text
const GRAFIK=(()=>{
const bild=(titel,h,i,alt)=>`<figure class="plan"><figcaption>${titel}</figcaption><svg viewBox="0 0 340 ${h}" role="img" aria-label="${alt||titel}">${i}</svg></figure>`;
const t=(x,y,s,k='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${k}">${s}</text>`;
const r=(x,y,b,h,k='f',e=3)=>`<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${e}" class="${k}"/>`;
const p=(d,k='w')=>`<path d="${d}" class="${k}"/>`;
const sp=(x,y,w,k='sp')=>`<path d="M0 0L-11 -7V7Z" transform="translate(${x} ${y}) rotate(${w})" class="${k}"/>`;
const nr=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="12" class="v"/>${t(x,y+5,n,'tv')}`;
const kiste=(x,y,b=46,k='f')=>r(x,y,b,b,k)+p(`M${x+6} ${y+6}L${x+b-6} ${y+b-6}M${x+b-6} ${y+6}L${x+6} ${y+b-6}`,'l');
// Zutaten-Kette: [[Text, Text2], …] mit Ergebnis
const kette=(titel,zeilen)=>{const h=zeilen.length*58+6;return bild(titel,h,zeilen.map(([a,b,c],i)=>{const y=6+i*58;return r(0,y,96,46)+t(48,y+28,a)+t(110,y+29,'+')+r(124,y,96,46)+t(172,y+28,b)+p(`M226 ${y+23}H236`)+sp(244,y+23,0)+r(248,y,92,46,'v')+t(294,y+28,c,'tv')}).join(''),zeilen.map(z=>`${z[0]} und ${z[1]} ergibt ${z[2]}`).join(', '))};
return{
hoehle:bild('Die Kiste wechselt den Raum',178,
 r(0,10,150,158)+r(190,10,150,158)+r(148,92,44,40,'f',0)+t(75,32,'Labor')+t(265,160,'Maschinenraum')
 +r(48,112,52,46,'v')+t(74,140,'Platte','tv')+kiste(210,44,40)+r(198,18,64,18,'v')+t(230,32,'Gang','tv')
 +p('M104 118H226V96','w')+sp(230,88,-90)+r(162,64,18,22,'v')+t(171,56,'Stab')+t(300,64,'Maschine','tk')+r(278,74,46,34),
 'Kiste von der Druckplatte im Labor in den Maschinenraum unter den hohen Gang schieben, der Metallstab hält die Tür offen'),
scheune:bild('So steht die Treppe vor der Scheune',150,
 r(0,0,340,26,'v')+t(60,18,'Scheune','tv')+r(196,4,70,18,'f')+t(231,18,'Fenster')
 +kiste(205,30,52,'v')+kiste(147,62,52)+kiste(205,88,52)+t(140,60,'')+t(272,60,'2 oben','','start')+t(272,120,'3 davor','','start')+t(136,94,'1','','end')
 +p('M20 112H128')+sp(140,112,0)+t(70,134,'dein Aufstieg','tk'),
 'Drei Kisten bilden eine Treppe bis unter das Fenster der Scheune'),
schluessel:bild('Der Zeitungstrick von der Seite',132,
 r(160,4,22,92,'v')+p('M0 112H340','l')+r(70,101,200,8,'f',1)+t(50,92,'Nico')+t(272,30,'Küche')
 +p('M60 52H148')+sp(158,52,0)+t(90,40,'Bleistift')+p('M190 52Q214 54 214 84')+sp(214,96,90)+t(262,72,'Schlüssel')+t(170,128,'Zeitung unter der Tür','tk'),
 'Zeitung unter die Tür schieben, mit dem Bleistift den Schlüssel herausstoßen, er fällt auf die Zeitung'),
geruest:bild('Das Gerüst in sechs Ebenen',250,
 [6,5,4,3,2,1].map((e,i)=>{const y=34+i*38;return p(`M34 ${y}H${e===2?196:330}`,'l')+(e===2?p(`M232 ${y}H330`,'l'):'')+t(14,y+5,e)}).join('')
 +r(110,16,92,96,'f')+t(156,60,'Plakat')+nr(156,34,1)+nr(156,110,2)
 +p('M66 224V186','d')+t(76,214,'Leiter','tk','start')+p('M196 180Q214 156 232 180')+sp(234,184,80)+t(214,206,'Lücke','tk')
 +p('M316 186V148H292')+sp(286,148,180)+kiste(250,121,27)+p('M250 128L216 114')+sp(206,110,203),
 'Erst oben auf Ebene 6 die Schnur lösen, dann auf Ebene 2 über die Lücke und mit der Kiste auf Ebene 4 zu den Klammern'),
schminke:kette('Schmiermittel für die Strebe',[['Pappbecher','Schminke','Becher voll'],['Becher voll','Scheinwerfer','flüssig'],['flüssig','Nico','Tresor fällt']]),
stacheln:bild('Ein Block je Stachelreihe',118,
 r(0,14,340,72)+[92,172].map(x=>[24,40,56,72].map(y=>p(`M${x} ${y-6}l14 6l-14 6z`,'v')).join('')).join('')
 +kiste(184,26,48,'v')+kiste(108,26,48,'v')+p('M16 50H58')+sp(70,50,0)+t(208,108,'Block 1')+t(132,108,'Block 2')+t(36,108,'Nico')+t(296,48,'Toter mit')+t(296,66,'Schal'),
 'Zwei Steinblöcke stecken in den Stachelreihen, dahinter liegt der Tote mit dem Schal'),
maschinen:bild('Alle Teile an das feste Teil',214,
 r(8,8,100,54)+t(58,32,'Teil B')+t(58,50,'als Zweites','tk')+r(232,8,100,54,'v')+t(282,32,'fest','tv')+t(282,50,'nicht drehbar','tv tk')
 +r(8,146,100,54)+t(58,170,'Teil C')+t(58,188,'als Letztes','tk')+r(232,146,100,54)+t(282,170,'Teil A')+t(282,188,'zuerst','tk')
 +`<circle cx="170" cy="104" r="26" class="f"/>`+t(170,109,'Mitte')+p('M110 58L138 80','d')+p('M110 150L138 128','d')+p('M230 150L202 128','d')+p('M192 86L220 66')+sp(230,59,-36),
 'Vier Maschinenteile in den Ecken, erst unten rechts, dann oben links, dann unten links über die Mitte an das feste Teil oben rechts'),
kristalle:bild('Drehungen in Lichtrichtung',190,
 t(0,18,'Erster Durchgang','','start')+[['1','rechts 1'],['2','links 2'],['3','rechts 1'],['4','lassen'],['5','links 1']].map(([n,x],i)=>{const c=30+i*70;return(i?p(`M${c-55} 46H${c-24}`)+sp(c-15,46,0):'')+nr(c,46,n)+t(c,78,x,'tk')}).join('')
 +t(0,118,'Danach, wenn Nico da ist','','start')+[['3','links 1'],['6','links 2'],['7','rechts 1']].map(([n,x],i)=>{const c=30+i*82;return(i?p(`M${c-67} 146H${c-24}`)+sp(c-15,146,0):'')+nr(c,146,n)+t(c,178,x,'tk')}).join('')
 +p('M208 146H232')+sp(242,146,0)+r(246,124,94,44,'v')+t(293,143,'Strom','tv')+t(293,160,'umkehren','tv'),
 'Kristall 1 rechts, 2 zweimal links, 3 rechts, 4 lassen, 5 links. Danach 3 links, 6 zweimal links, 7 rechts, dann Strom umkehren'),
peruecke:kette('Aus Braun wird Petra-Blond',[['Bleistift','Truhe','Schleifstein'],['Schleifstein','Koch','Bleichmittel'],['Perücke','Bleichmittel','Petra']]),
gully:bild('Der Laster hebt den Deckel',126,
 r(186,20,96,58,'v')+r(284,38,44,40,'v')+`<circle cx="212" cy="84" r="13" class="f"/><circle cx="302" cy="84" r="13" class="f"/>`+t(234,54,'Laster','tv')
 +p('M0 98H340','l')+r(36,90,64,10,'v',2)+p('M68 90V66','w')+t(68,56,'Schlüssel')+p('M72 70Q130 88 184 66','d')+t(134,60,'Seil')+t(68,120,'Gullydeckel','tk')+t(280,120,'Alphonse fährt los','tk'),
 'Kanalschlüssel im Deckel, Seil am Laster, Alphonse fährt los und reißt den Deckel auf'),
mikrowelle:bild('Zehn Sekunden Vorsprung',196,
 r(134,0,60,196,'f',0)+r(214,64,126,92)+r(0,64,114,92)+r(112,96,24,30,'f',0)+r(192,96,24,30,'f',0)+r(134,0,60,32,'v',0)+t(164,21,'Küche','tv')
 +t(278,84,'Tote Templer')+r(252,120,80,28,'v')+t(292,139,'Mikrowelle','tv tk')+t(56,84,'Versteck')
 +p('M246 116H70','w')+sp(60,116,180)+p('M176 38V84','d')+sp(176,92,90)+t(250,52,'Wächter kommt','tk'),
 'Vom Raum mit der Mikrowelle quer über den Gang ins Versteck laufen, der Wächter kommt aus der Küche'),
wein:bild('Fünf Flaschen, eine Reiseroute',176,
 [['Israel','grün','links','#2f7d4a'],['Italien','rot','links','#a5333c'],['Wiesbaden','rot','rechts','#a5333c'],['Reims','weiß','','#f3efd2'],['Berentoires','blau','','#2f5f9e']].map(([o,f,s,c],i)=>{const x=34+i*68;return nr(x,14,i+1)
 +`<path d="M${x-6} 34h12v20q10 6 10 18v38h-32v-38q0-12 10-18z" fill="${c}" class="fl"/>`+t(x,130,f)+t(x,148,s,'tk')+t(x,170,o,'tk')}).join(''),
 'Reihenfolge: grün links, rot links, rot rechts, weiß, blau'),
uhr:bild('Offenbarung 1,3 auf der Uhr',150,
 `<circle cx="100" cy="75" r="66" class="f"/>`+[...Array(12)].map((_,i)=>{const a=i*Math.PI/6,s=Math.sin(a),c=-Math.cos(a);return p(`M${(100+s*56).toFixed(1)} ${(75+c*56).toFixed(1)}L${(100+s*63).toFixed(1)} ${(75+c*63).toFixed(1)}`,'l')}).join('')
 +p('M100 75L120 42','w dick')+p('M100 75L117 24')+`<circle cx="100" cy="75" r="5" class="v"/>`+t(252,66,'1:03','gross')+t(252,96,'Kapitel 1, Vers 3'),
 'Uhr auf ein Uhr und drei Minuten stellen'),
satellit:bild('Drei Zeichen am Nil',128,
 [['Psi','Nildelta','M56 14V70M34 14Q34 44 56 44Q78 44 78 14'],['Omega','Flussbiegung','M144 70H158Q142 58 142 40Q142 14 170 14Q198 14 198 40Q198 58 182 70H196'],['Alpha','fehlender Punkt','M308 16Q292 70 274 70Q256 70 256 44Q256 18 274 18Q292 18 310 70']].map(([n,x,d],i)=>p(d,'w dick')+t(56+i*114,98,n)+t(56+i*114,118,x,'tk')).join('')),
mauer:bild('Das Ziel: drei Lagen vor der Lücke',178,
 r(0,0,30,170,'v')+r(0,20,30,36,'f')+t(50,16,'Lücke','','start')
 +kiste(36,118,48)+kiste(36,68,48)+kiste(36,18,48,'v')+kiste(90,118,48)+kiste(90,68,48)
 +p('M112 42H98','w')+sp(88,42,180)+kiste(144,118,48)+p('M0 168H340','l')
 +t(210,64,'Oberste Kiste','','start')+t(210,82,'nach links','','start')+t(210,100,'schieben','','start'),
 'Links neben der Mauer liegen zwei Kisten übereinander, die oberste Kiste des Nachbarstapels wird darauf geschoben'),
drache:bild('Vom Grab bis zum Drachen',236,
 r(110,4,120,40,'v',20)+t(170,30,'Drache','tv')+r(14,120,70,18)+r(256,120,70,18)+t(49,158,'Mauer links')+t(291,158,'Mauer rechts')
 +r(120,196,100,34)+t(170,218,'Start')+p('M214 192L262 168')+sp(272,163,-27)+nr(228,166,1)
 +p('M282 112Q230 60 160 92','d')+sp(152,96,155)+nr(236,88,2)+p('M140 100Q92 86 104 44')+sp(106,34,-78)+nr(82,70,3),
 '1 nach rechts hinter die Mauer, 2 den Feuerbällen seitlich nach links ausweichen, 3 links nach vorn zum Drachen')
}})();

// Tierzeichen für den Plattenmerker
const TIER={
Fisch:'<path d="M8 50Q34 18 68 46L92 26V76L68 56Q34 84 8 50Z"/><circle cx="28" cy="46" r="4" class="loch"/>',
Skorpion:'<path d="M50 34Q68 34 66 56Q64 76 50 78Q36 76 34 56Q32 34 50 34Z"/><path d="M50 78Q50 94 68 92Q88 88 82 68Q80 62 74 60M40 38Q26 34 22 20M60 38Q74 34 78 20M34 50L16 46M34 60L16 64M66 50L84 46M22 20L12 26M22 20L30 10M78 20L88 26M78 20L70 10" class="strich"/>',
Schlange:'<path d="M20 84Q58 92 60 72Q60 58 40 56Q22 52 28 36Q36 20 62 26" class="strich dick"/><path d="M58 16Q84 14 88 30Q80 42 58 36Z"/><circle cx="72" cy="25" r="3" class="loch"/><path d="M88 30L97 26M88 30L97 35" class="strich"/>',
Vogel:'<path d="M8 40Q26 26 40 40Q56 12 92 14Q86 38 70 50Q72 70 90 84Q60 86 46 66Q30 66 24 50Z"/><circle cx="28" cy="42" r="3" class="loch"/>'};
