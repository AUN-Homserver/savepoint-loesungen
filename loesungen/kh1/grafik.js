// Eigene Schema-Zeichnungen. Kasten: [x, y, Breite, Text mit | als Umbruch, Klasse]; Weg: [von, nach, Klasse]
const plan=(titel,h,k,w,extra='')=>{
 const mitte=([x,y,b,t])=>[x+b/2,y+(t.split('|').length*19+17)/2];
 return `<figure class="plan"><figcaption>${titel}</figcaption><svg viewBox="0 0 360 ${h}" role="img" aria-label="${titel}"><g>${w.map(([a,b,c=''])=>{const [x,y]=mitte(k[a]),[u,v]=mitte(k[b]),m=(x+u)/2,n=(y+v)/2,g=Math.atan2(v-y,u-x)*180/Math.PI;return `<path class="weg ${c}" d="M${x} ${y}L${u} ${v}"/>`+(c==='ohne'?'':`<path class="spitze" d="M-6-6L7 0L-6 6Z" transform="translate(${m} ${n}) rotate(${g})"/>`)}).join('')}</g>${Object.values(k).map(([x,y,b,t,c=''])=>{const z=t.split('|');return `<g class="kasten ${c}"><rect x="${x}" y="${y}" width="${b}" height="${z.length*19+17}" rx="7"/>${z.map((s,i)=>`<text x="${x+b/2}" y="${y+22+i*19}">${s}</text>`).join('')}</g>`}).join('')}${extra}</svg></figure>`};
const AUGEN={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
const WURF=['Sägeblatt','zwei Gargoyles','zwei Ritter','Sensen','zwei Geister','Oogie heilt sich'];
const GRAFIK={
beweise:plan('Wo die vier Beweise liegen',330,{
 hain:[105,10,150,'Lotus-Hain|Start','start'],fuss:[8,96,150,'Fußspuren|Nische rechts','ziel'],ant:[202,96,150,'Antenne|Fels und Blatt','ziel'],
 pilz:[8,184,150,'Pilze hinauf|zum Ausgang'],blume:[202,184,150,'Große Blume|Stumpf stampfen'],
 herd:[8,268,150,'Gestank|auf dem Herd','ziel'],hahn:[202,268,150,'Kralle|auf dem Schrank','ziel']},
 [['hain','fuss'],['hain','ant'],['fuss','pilz'],['pilz','herd'],['ant','blume'],['blume','hahn']]),
hoehle:plan('Durch die Höhle der Wunder',404,{
 ein:[105,8,150,'Eingang','start'],rel:[8,76,160,'Wasserkammer|unten'],sti:[192,76,160,'Stille Kammer|Statue berühren'],
 ver:[192,164,160,'Versteckter Raum|Säule zerschlagen','ziel'],tie:[8,164,160,'Raum der Tiefe|Verlorene Seite','ziel'],
 hal:[90,252,180,'Halle der Speier'],sch:[8,316,160,'Schatzkammer|Welpen 52 bis 54','ziel'],lam:[192,316,160,'Lampe|Dschafar','boss']},
 [['ein','rel'],['rel','sti'],['sti','ver'],['ver','hal'],['hal','tie','frei'],['hal','sch'],['sch','lam']]),
bauch:plan('Der kürzeste Weg durch Monstro',330,{
 r:[8,8,104,'Rachen','start'],a:[128,8,104,'Bauch 1'],b:[248,8,104,'Bauch 2|unten'],c:[248,92,104,'Bauch 3'],d:[128,92,104,'Bauch 2|oben'],e:[8,92,104,'Bauch 5|unten'],
 f:[8,176,104,'Bauch 6'],g:[128,176,104,'Bauch 5|oben'],h:[248,176,104,'Bauch 4|Speichern','ziel'],i:[248,262,104,'Darm|Boss','boss']},
 [['r','a'],['a','b'],['b','c'],['c','d'],['d','e'],['e','f'],['f','g'],['g','h'],['h','i']]),
embleme:plan('Vier Teile in der Wandelhalle',314,{
 tor:[95,128,170,'Tor mit|vier Vertiefungen','start'],rot:[8,10,160,'Oben: Statue|rotes Trio','ziel'],sta:[192,10,160,'Oben: Statue|auf Platte schieben','ziel'],
 vas:[8,250,160,'Unten: Vasen|zerschlagen','ziel'],ker:[192,250,160,'Unten: Kerzen|mit Feuer','ziel']},
 [['rot','tor'],['sta','tor'],['vas','tor'],['ker','tor']]),
ende:plan('Ende der Welt im Überblick',430,{
 a:[95,8,170,'Weiße Leere|zehn Kisten','start'],b:[95,92,170,'Große Kluft|Speichern'],c:[8,176,160,'Weltenkarzer|neun Portale'],
 d:[192,176,160,'Feuerportal|Speichern'],e:[192,260,160,'Finsterling','boss'],f:[8,260,160,'Vulkankrater'],g:[8,322,160,'Wellen am Tor|mit Basilisk','boss'],h:[192,322,160,'Letzter Ruheort|letztes Speichern','ziel']},
 [['a','b'],['b','c'],['c','d'],['d','e'],['e','f'],['f','g'],['g','h']]).replace('0 0 360 430','0 0 360 386'),
finale:plan('Die letzten Kämpfe',472,{
 a:[8,8,160,'Ansem|1500 HP','boss'],b:[192,8,160,'Darkside|900 HP','boss'],c:[192,92,160,'Ansem, allein|1200 HP','boss'],d:[8,92,160,'Weltenchaos|1500 HP','boss'],
 e:[8,176,160,'Raum mit Kern|Schatten'],f:[192,176,160,'Geschütze'],g:[192,260,160,'Raum mit Kern|Goofy zurück','ziel'],h:[8,260,160,'Gesicht'],
 i:[8,344,160,'Raum mit Kern|Donald zurück','ziel'],j:[192,344,160,'Hauptkern|300 HP'],k:[95,426,170,'Ansem, 1200 HP','boss']},
 [['a','b'],['b','c'],['c','d'],['d','e'],['e','f'],['f','g'],['g','h'],['h','i'],['i','j'],['j','k']]),
muscheln:`<figure class="plan"><figcaption>Welcher Zauber öffnet welche Muschel</figcaption><div class="farben">${[['#c8323c','Rot','Feuer'],['#2f7fd0','Blau','Eis'],['#e3b21c','Gelb','Blitz'],['#f4f1ee','Weiß','Schlag']].map(([f,a,b])=>`<div><svg viewBox="0 0 60 48" aria-hidden="true"><path d="M30 44C10 40 3 26 5 15C12 4 48 4 55 15C57 26 50 40 30 44Z" fill="${f}"/><path d="M30 43L14 11M30 43L24 8M30 43L36 8M30 43L46 11"/></svg><b>${a}</b>${b}</div>`).join('')}</div></figure>`,
wuerfel:`<figure class="plan"><figcaption>Was Oogies Würfel auslösen</figcaption><div class="farben drei">${WURF.map((t,i)=>`<div><svg viewBox="0 0 48 48" aria-hidden="true"><rect class="wuerfel" x="3" y="3" width="42" height="42" rx="9"/>${AUGEN[i+1].map(([x,y])=>`<circle class="auge" cx="${24+x*11}" cy="${24+y*11}" r="4.4"/>`).join('')}</svg>${t}</div>`).join('')}</div></figure>`};
// Türbilder der Welten, einfache Zeichen in einem Bogen von 100 x 130
const BILD={
'w-insel':'<path d="M12 92Q31 82 50 92T88 92V128H12Z"/><path d="M48 90Q46 62 56 44" class="s"/><path d="M56 44Q38 34 28 48M56 44Q66 28 80 42M56 44Q74 48 74 62M56 44Q42 48 40 62" class="s"/>',
'w-traverse':'<path d="M48 46H52V112H48ZM36 112H64V120H36ZM38 30H62L58 48H42Z"/><circle cx="50" cy="24" r="5"/>',
'w-wunderland':'<path d="M28 64H70V84Q70 104 49 104T28 84Z"/><path d="M70 70Q86 70 84 82T68 92M40 54Q34 46 41 40T40 28M56 54Q50 46 57 40T56 28" class="s"/><path d="M20 108H78V114H20Z"/>',
'w-dschungel':'<path d="M50 118C14 92 18 48 50 24C82 48 86 92 50 118Z"/><path d="M50 118V44M50 66L34 54M50 66L66 54M50 88L31 74M50 88L69 74" class="d"/>',
'w-olymp':'<path d="M24 30H76V42H24ZM30 46H38V106H30ZM46 46H54V106H46ZM62 46H70V106H62ZM22 110H78V120H22Z"/>',
'w-agrabah':'<circle cx="66" cy="42" r="14"/><path d="M0 92Q28 60 54 88T100 78V130H0Z"/>',
'w-monstro':'<path d="M10 84C16 54 62 54 72 80Q82 78 80 60Q92 62 94 50Q98 76 80 94Q60 112 34 108Q12 104 10 84Z"/><path d="M40 52Q40 34 28 32M40 52Q42 32 54 34" class="s"/><circle cx="26" cy="82" r="3.4" class="f"/>',
'w-atlantica':'<path d="M6 62Q20 48 34 62T62 62T94 62M6 84Q20 70 34 84T62 84T94 84M6 106Q20 92 34 106T62 106T94 106" class="s"/><circle cx="64" cy="36" r="6"/><circle cx="48" cy="24" r="4"/>',
'w-halloween':'<ellipse cx="50" cy="80" rx="34" ry="28"/><path d="M47 54Q46 40 58 34L62 40Q54 44 54 54Z"/><path d="M34 72L44 78H30ZM66 72L70 78H56ZM34 92H66" class="d"/>',
'w-nimmerland':'<path d="M32 118V54L50 26L68 54V118Z"/><circle cx="50" cy="68" r="12" class="f"/><path d="M50 60V68L56 71" class="s"/>',
'w-bastion':'<path d="M22 120V70L30 54L38 70V82H44V48L52 26L60 48V82H66V62L73 48L80 62V120Z"/>',
'w-neben':'<path d="M32 30H68V52Q68 74 50 74T32 52ZM46 74H54V96H46ZM34 98H66V110H34Z"/><path d="M32 38H20Q20 58 34 60M68 38H80Q80 58 66 60" class="s"/>',
'w-ende':'<circle cx="50" cy="70" r="28"/><circle cx="60" cy="62" r="25" class="f"/>'};
BILD['w-traverse2']=BILD['w-traverse'];BILD['w-rueckkehr']=BILD['w-bastion'];
const tuer=(id,f)=>`<svg class="tuer" viewBox="0 0 100 130" aria-hidden="true" style="--f:${f}"><path class="bogen" d="M0 130V50A50 50 0 0 1 100 50V130Z"/>${BILD[id]}</svg>`;
