// Schema-Zeichnungen, alle selbst gezeichnet und nicht maßstäblich. Farben kommen über Klassen aus stil.css.
const GRAFIK=(()=>{
const t=(x,y,s,k='')=>`<text x="${x}" y="${y}" class="${k}" text-anchor="middle">${s}</text>`;
const nr=(x,y,n,k='a')=>`<circle cx="${x}" cy="${y}" r="13" class="${k}"/>${t(x,y+5,n,'z')}`;
const pf=d=>`<path d="${d}" class="pf" marker-end="url(#spitze)"/>`;
const k=(x,y,b,h,c='fl')=>`<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="6" class="${c}"/>`;
const bild=(h,titel,inhalt)=>`<figure><svg viewBox="0 0 360 ${h}" role="img" aria-label="${titel}">${inhalt}</svg><figcaption>${titel}</figcaption></figure>`;
return{
statuen:bild(210,'Vier Statuen: zwei in der unteren Höhle, zwei auf dem oberen Weg',
 k(10,120,150,76)+t(85,186,'untere Höhle')+nr(60,148,1)+nr(110,148,2)
 +k(200,14,150,76)+t(275,80,'oberer Weg')+nr(250,42,3)+nr(300,42,4)
 +k(214,126,122,64,'dk')+t(275,164,'Tür, Ignitus','hell')
 +pf('M85 116C90 70 130 46 192 46')+t(62,64,'über Ignitus')+pf('M275 94V120')),
katapult:bild(170,'Katapult: drei Schneebälle, drei Schüsse',
 `<path d="M50 24 18 84h22L14 120h72L60 84h22z" class="gr"/>`+t(50,146,'Baum schlagen')
 +[0,1,2].map(i=>`<circle cx="${112+i*20}" cy="112" r="9" class="ws"/>`).join('')+pf('M100 84C120 62 150 62 172 82')
 +`<path d="M176 118h60M186 118l34-44" class="st"/><circle cx="222" cy="70" r="10" class="ws"/>`+t(206,146,'laden, dann ○')
 +pf('M238 60C262 36 286 40 304 62')+k(300,70,44,50,'dk')+t(320,146,'Sperre')),
totems:bild(230,'Reihenfolge der drei Schalter',
 [0,1,2].map(i=>k(146+i*26,30+i*14,20,70-i*14,'dk')).join('')+t(180,122,'drei Totems')
 +nr(50,72,1)+t(50,104,'links')+nr(312,48,2)+t(306,80,'rechts, durch')+t(306,96,'zwei Stämme')
 +nr(70,176,3)+t(76,208,'zwischen Pfeilfallen')+`<circle cx="262" cy="172" r="13" class="b"/>`+t(262,208,'Kane, Stufen hoch')
 +pf('M70 62C120 6 220 6 292 40')+pf('M312 104C312 140 296 160 282 168')+pf('M244 174H92')),
wasserraeder:bild(270,'Drei Ebenen mit je drei Schaltern',
 ['oben','Mitte','unten'].map((n,i)=>{const y=70+i*84;return `<path d="M10 ${y}H350" class="st"/>`+t(32,y-12,n)
 +`<circle cx="190" cy="${y-30}" r="24" class="rad"/><path d="M190 ${y-54}v48M166 ${y-30}h48" class="du"/>`
 +(i<2?`<rect x="82" y="${y-22}" width="26" height="16" class="dk"/>`:'')}).join('')
 +nr(250,212,1)+nr(314,212,2)+nr(130,212,3)+`<rect x="82" y="216" width="26" height="16" class="dk"/>`
 +nr(66,128,1)+nr(128,128,2)+nr(250,128,3)
 +nr(66,34,1)+nr(260,44,2)+nr(320,44,3)+`<rect x="276" y="48" width="26" height="16" class="dk"/>`+t(180,262,'dunkle Kästen: Erdkanonen')),
pyramide:bild(240,'Pyramide von oben: erst zwei Schalter, dann vier Kugeln in die Ecken',
 k(30,14,300,186)+`<path d="M130 60h100v86H130z" class="dk"/><path d="M130 60l100 86M230 60l-100 86" class="ln"/>`
 +[[56,40],[304,40],[56,174],[304,174]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="15" class="ziel"/><circle cx="${x}" cy="${y}" r="8" class="a"/>`).join('')
 +nr(164,174,1,'b')+nr(196,174,2,'b')+pf('M124 100C100 90 90 70 76 54')+pf('M236 100C260 90 270 70 284 54')+pf('M124 116C100 130 90 146 76 160')+pf('M236 116C260 130 270 146 284 160')
 +t(180,226,'1 und 2: Schalter, Kreise: Kugelplätze')),
torhebel:bild(200,'Drei Hebel öffnen das Tor',
 `<path d="M130 130V60a50 50 0 0 1 100 0v70z" class="dk"/>`+t(180,96,'Tor','hell')
 +`<path d="M14 160h104L70 96H14z" class="fl"/><path d="M346 160H242l48-64h56z" class="fl"/>`
 +nr(42,80,1)+t(62,182,'Rampe links')+nr(248,116,2)+t(180,182,'neben dem Tor')+nr(318,80,3)+t(298,182,'Rampe rechts')
 +pf('M58 70C110 14 210 14 244 98')+pf('M262 108 302 88')),
exhumor:bild(250,'Fünf Käfige, im Kreis abgelaufen',
 `<circle cx="180" cy="118" r="84" class="kreis"/>`+k(148,94,64,46,'dk')+t(180,122,'Lunte','hell')
 +nr(118,176,1)+nr(98,96,2)+nr(140,44,3)+nr(238,58,4)+nr(264,118,5)
 +`<path d="M250 96l26-18" class="st"/>`+t(310,86,'Tor')+t(180,240,'Start: Tunnel unten')+pf('M180 226V206')),
steam:bild(210,'Steam austricksen: Mitte, Sprung, Wand, Angriff',
 `<path d="M10 110H350M10 134H350" class="st"/>${Array.from({length:16},(_,i)=>`<path d="M${20+i*21} 104v36" class="ln"/>`).join('')}`
 +k(330,60,20,124,'dk')+t(330,204,'Wand')
 +`<path d="M20 98h70v44H20z" class="b"/><path d="M90 142l22 0-22-22zM34 98V78h16v20z" class="b"/>`+t(62,166,'Lok')
 +nr(196,122,1)+t(196,166,'warten')+pf('M196 104C196 70 206 56 222 48')+nr(240,42,2)+t(240,20,'springen')
 +pf('M118 122H176')+nr(304,122,3)+t(286,166,'angreifen')),
tesla:bild(190,'Lichtkegel meiden, Gegner hineinwerfen',
 [50,180,310].map((x,i)=>`<path d="M${x} 34 ${x-40} 146h80z" class="licht"/><path d="M${x-6} 34h12v-22h-12z" class="dk"/><circle cx="${x}" cy="32" r="8" class="a"/>`).join('')
 +`<path d="M8 150H352" class="st"/>`+pf('M96 138C106 84 130 84 172 124')+`<circle cx="96" cy="140" r="7" class="b"/>`+t(114,176,'Gegner werfen')+t(250,176,'Lücke: sicher')),
finale:bild(130,'Ablauf des letzten Kampfs',
 [['Gelb','Erde','p1'],['Orange','ausweichen','p2'],['Rot','Convexity','p3'],['Furie','R2','p4']].map(([a,b,c],i)=>`<path d="M${8+i*88} 22h72l12 30-12 30H${8+i*88}l12-30z" class="${c}"/>`+t(48+i*88,57,a,'z')+t(46+i*88,108,b)).join(''))
}})();
