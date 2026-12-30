// Eigene Schema-Zeichnungen. Alle 340 Einheiten breit, damit Schrift auf dem Handy lesbar bleibt.
// Klassen: l Linie, w Weg (Akzent), f Fläche, m markiert, z Zahl im Kreis, tk kleiner Text
const GRAFIK=(()=>{
const bild=(titel,h,inhalt)=>`<figure class="plan"><figcaption>${titel}</figcaption><svg viewBox="0 0 340 ${h}" role="img" aria-label="${titel}">${inhalt}</svg></figure>`;
const t=(x,y,s,a='middle',k='')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${k}">${s}</text>`;
const kreis=(x,y,s,k='')=>`<circle cx="${x}" cy="${y}" r="13" class="zk ${k}"/>${t(x,y+5,s,'middle','z '+k)}`;
const kasten=(x,y,b,h,k='f')=>`<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="6" class="${k}"/>`;
const weg=(d,k='w')=>`<path d="${d}" class="${k}"/>`;
// Pfeilspitze bei x,y in Richtung r (Grad, 0 = rechts)
const spitze=(x,y,r)=>`<path d="M0 0L-10 -6V6Z" transform="translate(${x} ${y}) rotate(${r})" class="sp"/>`;
// Senkrechte Strecke mit Halten: [Zeichen, Text, zweite Zeile, markiert]
const strecke=(titel,halte)=>{let y=22,s='';const orte=halte.map(h=>{const o=y;y+=h[2]?46:36;return o});
 s+=weg(`M22 ${orte[0]}V${orte.at(-1)}`);
 halte.forEach((h,i)=>{s+=kreis(22,orte[i],h[0],h[3]?'m':'')+t(46,orte[i]+5,h[1],'start')+(h[2]?t(46,orte[i]+23,h[2],'start','tk'):'')});
 return bild(titel,y-8,s)};
return{
glocken:strecke('Vier Glocken und ihre Türen',[
 ['1','Soldat rechts am Eingang','öffnet das große Tor'],['2','Zweiter Kampf gegen Schwarzmagier','öffnet die kleine Tür links'],
 ['3','Soldat am Ende dieses Wegs','öffnet die kleine Tür rechts'],['4','Kiste unter der großen Glocke','öffnet den Raum mit dem Mogry-Paar'],
 ['5','Heilige Glocke beim Hinausgehen','öffnet die zweite Tür: Gizarmaluke',1]]),

rettung:bild('Flucht durch Cleyra: So überleben alle',96,
 [['rechts',0],['links',180],['rechts',0]].map(([n,r],i)=>{const x=43+i*78;return kasten(x-34,12,68,70)+weg(`M${r?x+18:x-18} 38H${r?x-10:x+10}`)+spitze(r?x-20:x+20,38,r)+t(x,70,n)}).join('')
 +kasten(243,12,90,70,'f m')+t(288,43,'„Noch','middle','m')+t(288,62,'nicht“','middle','m')),

ramuh:bild('Die Heldensage in der richtigen Reihenfolge',176,
 ['Anfang','Kooperieren','Schweigen'].map((n,i)=>{const x=60+i*110;return kasten(x-50,34,100,40)+t(x,59,n)+kreis(x,20,i+1)+(i<2?spitze(x+60,54,0):'')}).join('')
 +weg('M280 76V100M280 100H100V112M280 100V112')+spitze(100,122,90)+spitze(280,122,90)
 +kasten(35,124,130,40,'f m')+t(100,149,'Menschsein','middle','m')+t(190,149,'oder')+kasten(215,124,118,40,'f m')+t(274,149,'Heldentum','middle','m')),

mine:strecke('Fossilienmine: Halt für Halt. G = Gargantula, S = Schalter',[
 ['G','Südlich an den Mogrys vorbei reiten','Elfenohrring holen, dann zurück'],['G','Rechter Weg, aufsteigen'],
 ['S1','Schalter 1 umlegen, links aufsteigen','oben liegt der Äther'],['S2','Schalter 2 umlegen, zurückreiten'],
 ['S1','Schalter 1 noch einmal umlegen','zurück zur Mogry-Höhle, speichern'],['G','Wieder südlich aufsteigen: Nest'],
 ['S4','Schalter 4 umlegen, rechts aufsteigen','Lamias Tiara, dann zurück'],['S4','Schalter 4 erneut, dann aufsteigen','du landest an der Rankenwand mit See'],
 ['!','Rechts oben: Grabungsstelle','Potion geben, Allzweckweste'],['S3','Ranken oben links: Schalter 3'],['G','Unten rechts aufsteigen: Ausgang','',1]]),

eulen:bild('Totenwald: immer dahin, wo keine Eulen wohnen',282,
 weg('M170 262V230L214 200V178L258 148V126L214 96V74L258 44V30')
 +weg('M170 230L126 200M214 178L170 148M258 126L302 96M214 74L170 44','l')
 +[[126,200],[170,148],[302,96],[170,44]].map(([x,y])=>`<g transform="translate(${x} ${y-10})"><path d="M-11 9V-9L-5 -4H5L11 -9V9Q0 17 -11 9Z" class="f"/><circle cx="-4.500" cy="2" r="2.500" class="pt"/><circle cx="4.500" cy="2" r="2.500" class="pt"/></g>`).join('')
 +spitze(214,198,-34)+spitze(258,146,-34)+spitze(214,94,-146)+spitze(258,42,-34)
 +t(228,220,'1. rechts','start')+t(272,170,'2. rechts','start')+t(140,112,'3. links','start')+t(270,66,'4. rechts','start')
 +t(170,279,'Eingang')+t(258,20,'Dorf','middle','m')+t(20,30,'Eule = falscher','start','tk')+t(20,48,'Weg','start','tk')),

steine:bild('Bergweg: vier Steine und die große Statue',250,
 weg('M262 56L300 88','l')+weg('M40 150H120V56H64M120 150V212H206V150H300M206 150V56H262M262 56V24')
 +kreis(40,150,'•')+t(40,182,'Eingang')
 +kreis(64,56,'1')+t(64,88,'Blau')+kreis(206,212,'2')+t(206,243,'Rot, die Ranke hoch')
 +kasten(176,136,60,28)+t(206,155,'Mogry')+kreis(262,56,'3')+t(282,61,'Gelb','start')+t(250,20,'Ausgang','end','tk')+t(192,60,'Berghüne','end','tk')
 +kreis(300,56+44,'4')+t(300,130,'Grün')
 +kasten(264,140,72,42,'f m')+t(300,158,'Große','middle','m')+t(300,175,'Statue','middle','m')),

ritter:bild('Wer wohin? Zwei Ritter je Auftrag',206,
 [['Informationen sammeln','Markwart und Kochel'],['Bürger schützen','Weimar und Hagen'],['Lindblum benachrichtigen','Bayreuth und Lauda'],['Kanonen vorbereiten','Shanel und Märchenheim']]
 .map(([a,b],i)=>kasten(4,6+i*50,332,42)+t(16,23+i*50,a,'start','tk')+t(16,41+i*50,b,'start','fett')).join('')),

treibsand:bild('Vier Löcher im Sand: Nur eins ist ruhig',128,
 [48,130,212,294].map((x,i)=>{const r=i===2;return `<ellipse cx="${x}" cy="86" rx="34" ry="13" class="f ${r?'m':''}"/><ellipse cx="${x}" cy="88" rx="17" ry="6" class="dk"/>`+(r?weg(`M${x} 26V62`)+spitze(x,74,90):`<path d="M${x} 82V38M${x-5} 82Q${x-8} 52 ${x-22} 44M${x+5} 82Q${x+8} 52 ${x+22} 44" class="l"/>`)+t(x,120,r?'hinein':'Ameisenlöwe','middle',r?'m':'tk')}).join('')
 +t(4,14,'Die Lage ist nur ein Beispiel.','start','tk')),

choco:strecke('Was Choco nacheinander lernt',[
 ['1','Land','von Anfang an'],['2','Seichtes Wasser','Karte Strand der Muße, bei Gizarmalukes Grotte'],['3','Berge','Karte Atoll des Morgens, in der Lagune graben'],
 ['4','Tiefes Meer','Karte Plateau der Grüne, im Wald graben'],['5','Fliegen','sechs Tafelbruchstücke, Küste des Nebels',1]]),

teams:bild('Zwei Gruppen, zwei Orte',150,
 kasten(4,6,160,136)+kasten(176,6,160,136)+t(84,30,'Oeil Vert','middle','fett')+t(84,48,'keine Magie möglich','middle','tk')
 +t(84,76,'Zidane, Freia')+t(84,96,'Steiner, Lili')+t(84,128,'Waffen zählen','middle','m')
 +t(256,30,'Wüsten-Palais','middle','fett')+t(256,48,'Boss zaubert nur','middle','tk')+t(256,76,'Vivi, Eiko')+t(256,96,'Quina, Mahagon')+t(256,128,'Reflek hilft','middle','m')),

lichter:bild('Lichterraum in Oeil Vert',190,
 kasten(60,10,220,170)+weg('M106 46H222M246 60V126M234 144H118')+spitze(232,46,0)+spitze(246,130,90)+spitze(108,144,180)
 +kreis(92,46,1)+kreis(246,46,2)+kreis(246,144,3)+kreis(92,144,4,'m')+t(170,100,'im Uhrzeigersinn','middle','tk')),

blutsteine:bild('Sechs Blutsteine in dieser Reihenfolge',116,
 ['Schwurring','Fußkette','Stahlrüstung','Kains Armreif','Kapuze','Eisenhandschuh'].map((n,i)=>{const x=(i%2)*170+18,y=20+(i>>1)*38;return kreis(x,y,i+1)+t(x+22,y+5,n,'start')}).join('')),

wand:strecke('Die sprechende Wand in Ipsen',[
 ['1','Wand untersuchen'],['2','Drücken'],['3','Schlagen'],['4','Nachdenken'],['5','Noch einmal drücken'],['6','Andere Saiten aufziehen'],['7','Ausruhen: Die Wand dreht sich','',1]]),

kruege:bild('Zwei Krüge, drei Sockel: gegen den Uhrzeigersinn',206,
 weg('M150 48Q88 74 76 136M106 168Q170 190 234 168M264 136Q252 74 190 48')+spitze(74,142,96)+spitze(240,166,-22)+spitze(186,46,-154)
 +[[170,44],[74,162],[266,162]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y+16}" rx="26" ry="8" class="f"/>`+(i<2?`<path d="M${x-8} ${y-16}H${x+8}L${x+6} ${y-8}Q${x+20} ${y+4} ${x+8} ${y+16}H${x-8}Q${x-20} ${y+4} ${x-6} ${y-8}Z" class="kr"/>`:'')).join('')
 +t(170,112,'Krüge versetzen,')+t(170,131,'hinausgehen, zurück')),

schreine:bild('Wer geht zu welchem Schrein?',176,
 [['Wasser','Eiko, Lili'],['Feuer','Freia, Mahagon'],['Wind','Vivi, Steiner'],['Erde','Zidane, Quina']].map(([a,b],i)=>{const x=(i%2)*172+4,y=(i>>1)*86+4,k=i===3?'m':'';
 const z=['M0 -14Q12 2 8 9A11 11 0 0 1 -8 9Q-12 2 0 -14Z','M0 -15Q14 0 8 11Q0 17 -8 11Q-12 2 -5 -3Q-1 -4 0 -15Z','M-14 -5H6A5 5 0 1 0 1 -11M-14 2H12A5 5 0 1 1 7 9M-14 9H-2','M-15 11L-4 -12L3 2L7 -4L15 11Z'][i];
 return kasten(x,y,160,76,'f '+k)+`<path d="${z}" transform="translate(${x+28} ${y+38})" class="${['kr','kr','l','hell'][i]}"/>`+t(x+54,y+34,a,'start','fett '+k)+t(x+54,y+54,b,'start',k)}).join('')),

aufzug:bild('Aufzug im Pandämonium: erst 3, dann 4',196,
 kasten(120,10,100,176)+[1,2,3,4].map(n=>{const y=186-n*40;return weg(`M120 ${y}H220`,'l')+kreis(170,y+4,n,n>2?'m':'')}).join('')
 +weg('M118 70H100')+spitze(94,70,180)+t(84,66,'20.007 Gil','end','m')+t(84,84,'links hoch','end','tk')
 +weg('M222 30H240')+spitze(248,30,0)+t(254,28,'weiter','start','m')+t(254,46,'rechts hoch','start','tk')),

endwaffen:bild('Beste Waffe je Figur, frühestens ab',270,
 [['Zidane','Ultima-Waffe','CD 4'],['Vivi','Kronostock','CD 4'],['Steiner','Ragnarok','CD 3'],['','Exkalibur II','CD 4'],['Lili','Meeresrute','CD 3'],['Freia','Drachentöter','CD 3'],['Quina','Gastrogabel','99 Frösche'],['Eiko','Engelsflöte','CD 4'],['Mahagon','Runenkralle','CD 4']]
 .map(([a,b,c],i)=>(i%2?'':kasten(2,2+i*30,336,29))+t(12,22+i*30,a,'start','fett')+t(92,22+i*30,b,'start')+t(328,22+i*30,c,'end','tk')).join('')),

erinnerung:strecke('Weg durch den Ort der Erinnerung',[
 ['B','Kaiserdrache','',1],['W','Kains Lanze','rechts in der Wand am Eingang'],['W','Richtschwert','kleine Plattform über der Treppe'],['B','Kali','unsichtbar auf dem Außenweg',1],
 ['W','Engelsflöte','links vor dem Schlossbild'],['W','Runenkralle','links zwischen den Säulen, vor dem Auge'],['B','Tiamat','',1],['B','Hades, freiwillig','im Meerraum rechts hinter dem Felsen',1],
 ['B','Aquadon','',1],['W','Kronostock','Geburt Gaias, Plattform an der Leiter'],['B','Todbringer','Stufe prüfen: nicht durch 5 teilbar',1],['W','Exkalibur II','Tor zum All, unter 12 Stunden'],['•','Kristallwelt']])
}})();
