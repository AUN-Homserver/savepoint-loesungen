// Schema-Zeichnungen, alle in 340 Einheiten Breite, damit die Schrift am Handy lesbar bleibt
const GF={rot:'#e5484d',gelb:'#f2c230',gruen:'#35a862',blau:'#3b82e0',lila:'#a35bd6',klar:'#e8f3fa'};
const svg=(h,a,i)=>`<svg class="zg" viewBox="0 0 340 ${h}" role="img" aria-label="${a}">${i}</svg>`;
const tx=(x,y,t,k='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${k}">${t}</text>`;
const pf=(d,k='')=>`<path d="${d}" class="weg ${k}"/>`;
const sp=(x,y,r)=>`<path class="sp" transform="translate(${x} ${y}) rotate(${r})" d="M0 0L-10 -6V6Z"/>`;
// Edelstein als geschliffene Raute, Farbe steht immer auch als Wort daneben
const stein=(x,y,f,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 -9H7L13 -2L0 13L-13 -2Z" fill="${GF[f]}" class="kante"/><path d="M-13 -2H13M-7 -9L-4 -2L0 13L4 -2L7 -9" class="schliff"/></g>`;
const steinbild=f=>`<svg class="st" viewBox="-15 -12 30 28" aria-hidden="true">${stein(0,0,f)}</svg>`;

// Gebietskarte: links Außengebiet, rechts Level, von oben nach unten in Spielreihenfolge
const KARTEN={
insel:[['h','1. Strand','strandeins'],['l','Jungle Bungle','jungle'],['x','Cavern Catastrophe','rollkampf'],['h','2. Strand','strandzwei'],['l','Totem Hokum','bienen'],['h','Farm, 3. Strand','farm']],
eis:[['h','Ums Labor','eisaussen'],['l','Ice Climb','eisallein'],['h','Im Labor','laborinnen'],['l','Slip Slide Icecapades','slipslide'],['l','High Seas Hi-Jinks','schiff'],['h','Luftschiff','cococrash']],
schule:[['h','Schulhof','schulhof'],['l','Boiler Room Doom','boiler'],['l','Classroom Chaos','klassencrash'],['x','Rooftop Rampage','daecher'],['h','Dach und Hof','schulhofzurueck']],
zehn:[['h','Letzter Halt','letzterhalt'],['l','Rockslide Rumble','rockslide'],['h','Twinsanity Island','twinisland'],['l','Bandicoot Pursuit','pursuit'],['h','Festungsstrand','zwillingsstrand'],['l','Ant Agony','antameins']]};
function karte(g){const K=KARTEN[g],y=i=>12+i*60,x=a=>a==='h'?4:160,w=a=>a==='h'?138:176;let o='';
 K.forEach((n,i)=>{if(!i)return;const v=K[i-1],a=x(v[0])+w(v[0])/2,b=x(n[0])+w(n[0])/2,y1=y(i-1)+44,y2=y(i);
  if(x(v[0])===x(n[0])){o+=pf(`M${b} ${y1}V${y2-4}`)+sp(b,y2,90)}
  else{const r=v[0]==='h',sx=r?142:160,ym=y(i-1)+22,ex=r?b-40:b+20;o+=pf(`M${sx} ${ym}H${ex}V${y2-4}`)+sp(ex,y2,90)}});
 K.forEach((n,i)=>{o+=`<a href="#${n[2]}"><rect x="${x(n[0])}" y="${y(i)}" width="${w(n[0])}" height="44" rx="${n[0]==='h'?22:4}" class="kn ${n[0]}"/>${tx(x(n[0])+w(n[0])/2,y(i)+27,n[1],'kt')}</a>`});
 const H=y(K.length)-4,mx=K.some(n=>n[0]==='x');
 return svg(H+(mx?24:0),'Reihenfolge der Orte: '+K.map(n=>n[1]).join(', '),o+(mx?`<path d="M4 ${H+8}h26" class="gestr"/>`+tx(38,H+13,'gestrichelt: kein eigener Eingang','','start'):''))}

// Rutschkarten: Bahn von oben nach unten, Steine links, in der Mitte oder rechts
function rutsche(L,a){const h=L.length*50+40;let o=`<path d="M128 26H212L236 ${h-20}H104Z" class="bahn"/><path d="M170 34V${h-34}" class="weg duenn"/>${sp(170,h-26,90)}`+tx(60,16,'links')+tx(170,16,'Mitte')+tx(280,16,'rechts');
 L.forEach(([wo,f,t],i)=>{const y=52+i*50,m=wo==='l'?96:wo==='r'?244:170;
  if(f){if(wo!=='m')o+=pf(`M170 ${y}H${m}`,'duenn');o+=stein(m,y,f)}else o+=`<rect x="${m-36}" y="${y-13}" width="72" height="26" rx="4" class="haus"/>`+tx(m,y+5,t);
  if(f)o+=wo==='l'?tx(76,y-1,FARBEN[f],'fett','end')+tx(76,y+15,t,'','end'):wo==='r'?tx(264,y-1,FARBEN[f],'fett','start')+tx(264,y+15,t,'','start'):tx(196,y-1,FARBEN[f],'fett','start')+tx(196,y+15,t,'','start')});
 return svg(h,a,o)}

const kugel=(x,y,c,t)=>`<circle cx="${x}" cy="${y}" r="17" fill="${c}" class="kante"/>`+tx(x,y+36,t);
const ZEICHNUNG={
kristalle:['Immer diese Reihenfolge, sonst fällt kein Fels',()=>svg(150,'Kristalle in der Reihenfolge Rot, Gelb, Grün treffen, dann fällt ein Fels',
 [[40,'rot'],[118,'gelb'],[196,'gruen']].map(([x,f],i)=>`<path d="M${x-16} 80L${x-10} 38L${x} 22L${x+11} 40L${x+16} 80Z" fill="${GF[f]}" class="kante"/><path d="M${x} 22V80" class="schliff"/>`+tx(x,102,FARBEN[f],'fett')+pf(`M${x+24} 56H${x+46}`)+sp(x+54,56,0)).join('')
 +`<path d="M262 50L276 28L304 24L322 44L318 72L290 82L266 72Z" class="fels"/>`+tx(292,102,'Fels fällt','fett')+tx(170,134,'Beim Bohrer: er wird langsamer, du kommst höher.'))],
rutscheeis:['Slip Slide Icecapades von oben nach unten',()=>rutsche([['l','lila','Bogen'],['m','','Hühner'],['r','blau','Tunnel'],['m','','Moulin'],['l','gruen','Bogen'],['r','klar','Schalter'],['r','gelb','Schiene'],['m','rot','']],'Steine der Eisrutsche in Reihenfolge: Lila links, Hühnerhaus, Blau rechts, Moulin Cortex, Grün links, Klar rechts, Gelb rechts, Rot in der Mitte')],
rutschefels:['Rockslide Rumble von oben nach unten',()=>rutsche([['m','gruen',''],['l','blau','Wand hoch'],['r','gelb','Nitros'],['r','rot','TNT'],['m','lila',''],['r','klar','TNT']],'Steine der Felsrutsche in Reihenfolge: Grün Mitte, Blau links, Gelb rechts, Rot rechts, Lila auf der Kante, Klar rechts')],
ngin:['TNT an die Streben locken',()=>{let o='<circle cx="105" cy="105" r="92" class="boden"/><circle cx="105" cy="105" r="24" class="fels"/>';
 [-90,30,150].forEach(g=>{const r=g*Math.PI/180,p=(d)=>`${(105+Math.cos(r)*d).toFixed(1)} ${(105+Math.sin(r)*d).toFixed(1)}`;o+=`<path d="M${p(24)}L${p(58)}" class="strebe"/>`});
 o+='<circle cx="105" cy="105" r="78" class="gestr"/>'+tx(105,110,'Gin','fett')+`<rect x="122" y="34" width="26" height="26" fill="#e5484d" class="kante"/>`+sp(183,105,90)
 +tx(214,40,'1. Kreisen, bis','','start')+tx(214,58,'drei Salven','','start')+tx(214,76,'vorbei sind','','start')+tx(214,106,'2. Neben eine','','start')+tx(214,124,'Strebe stellen','','start')+tx(214,154,'3. TNT kommt:','','start')+tx(214,172,'weglaufen','','start');return svg(210,'Arena von oben: Mast in der Mitte, drei Streben, TNT neben einer Strebe',o)}],
ventile:['So arbeitet jede Rohranlage',()=>svg(210,'Ablauf: Ventile drehen, Cortex auf die Toilette, roten Knopf drücken, Plattformen erscheinen, Cortex am nächsten Rohr befreien',
 [['Blaue Ventile drehen','bis die Rohre verbunden sind','#3b82e0'],['Cortex auf die Toilette','langsam rollen, Nitros meiden','#e8f3fa'],['Roten Knopf drücken','Plattformen kommen heraus','#e5484d'],['Cortex ins nächste Rohr','er kommt wieder auf die Füße','#35a862']].map(([a,b,c],i)=>{const y=28+i*50;return (i<3?pf(`M28 ${y+15}V${y+31}`)+sp(28,y+36,90):'')+`<circle cx="28" cy="${y}" r="14" fill="${c}" class="kante"/>`+tx(56,y-2,a,'fett','start')+tx(56,y+16,b,'','start')}).join(''))],
dingodile:['Vier Runden, vier Antworten',()=>svg(252,'Runde 1 Feuerbälle: kreisen. Runde 2 Strahl unten, dann oben: springen, dann ducken. Runde 3 Strahl hin und her, dann Feuerwand: springen, dann weglaufen. Runde 4 Strahl wechselt, Wand dreht um: ducken, Richtung wechseln',
 [['Feuerbälle','im Kreis laufen','b'],['Strahl unten, dann oben','Doppelsprung, dann Slide','uo'],['Strahl pendelt, dann Wand','Doppelsprung, dann weglaufen','uw'],['Strahl wechselt, Wand dreht um','ducken, dann Richtung wechseln','xw']].map(([a,b,k],i)=>{const y=8+i*61;let g=`<rect x="4" y="${y}" width="84" height="52" rx="4" class="boden"/><path d="M12 ${y+44}H80" class="weg duenn"/><circle cx="20" cy="${y+30}" r="8" class="fels"/>`;
  if(k==='b')g+=[42,56,70].map((x,j)=>`<circle cx="${x}" cy="${y+18+j*8}" r="5" fill="#f2862a"/>`).join('');
  if(k[0]==='u'||k==='xw')g+=`<path d="M30 ${y+38}H78" class="feuer"/>`;if(k==='uo'||k==='xw')g+=`<path d="M30 ${y+16}H78" class="feuer strich"/>`;if(k[1]==='w')g+=`<path d="M74 ${y+8}V${y+44}" class="feuer"/>`;
  return g+tx(100,y+21,a,'fett','start')+tx(100,y+40,b,'','start')}).join(''))],
schalter:['Dritter Teil: nur die ersten vier drehen',()=>svg(126,'Reihe mit fünf Ausrufezeichen-Kisten: vier drehen, die letzte stehen lassen',
 [0,1,2,3,4].map(i=>{const x=12+i*65,l=i===4;return `<rect x="${x}" y="22" width="48" height="48" rx="3" class="${l?'nein':'ja'}"/>`+tx(x+24,55,'!','gross')+tx(x+24,92,l?'lassen':'drehen',l?'fett':'')}).join('')+pf('M12 110H306')+sp(318,110,0))],
farbtakt:['Farbplatten leuchten in dieser Folge',()=>svg(120,'Reihenfolge Rot, Grün, Blau, Gelb, dann wieder von vorn',
 ['rot','gruen','blau','gelb'].map((f,i)=>`<path d="M${14+i*82} 34L${26+i*82} 20H${70+i*82}L${58+i*82} 34V44H${14+i*82}Z" fill="${GF[f]}" class="kante"/>`+tx(42+i*82,66,FARBEN[f],'fett')+(i<3?pf(`M${74+i*82} 32H${84+i*82}`)+sp(92+i*82,32,0):'')).join('')+pf('M288 76V96H42V84')+sp(42,78,-90)+tx(165,114,'wieder von vorn'))],
kugelweg:['Klar: der Weg der Energiekugel',()=>svg(262,'Kugelweg: feste Plattform, drehendes Teil abwarten, bewegliche Plattform, Aufzug, Wippe, Generator',
 [['!-Kiste drehen','das Wegstück erscheint'],['Drehrohre abwarten','erst rollen, wenn der Weg frei ist'],['Bewegliche Plattform','beim Fahren weiter gegen die Kugel laufen'],['Aufzug','mit der Kugel hochfahren'],['Wippe zum Generator','warten, bis das andere Ende steigt']].map(([a,b],i)=>{const y=28+i*50;return (i<4?pf(`M28 ${y+15}V${y+31}`)+sp(28,y+36,90):'')+`<circle cx="28" cy="${y}" r="14" class="energie"/><path d="M19 ${y+5}Q28 ${y-14} 37 ${y+5}" class="schliff"/>`+tx(54,y-2,a,'fett','start')+tx(54,y+16,b,'','start')}).join(''))],
finale:['Drei Figuren, drei Aufgaben',()=>svg(236,'Finale: Nina zerstört sechs Kristalle auf drei Säulenpaaren, Cortex zwei Waffen, Crash trifft durch Lücken im Schild',
 `<g><rect x="4" y="6" width="96" height="66" rx="4" class="boden"/>`+[14,42,70].map(x=>`<path d="M${x+3} 64V28M${x+17} 64V28" class="strebe"/><circle cx="${x+3}" cy="22" r="5" fill="${GF.blau}"/><circle cx="${x+17}" cy="22" r="5" fill="${GF.blau}"/>`).join('')+`</g>`+tx(114,32,'Nina: 6 Kristalle','fett','start')+tx(114,51,'auf drei Säulenpaaren','','start')
 +`<rect x="4" y="84" width="96" height="66" rx="4" class="boden"/><rect x="36" y="98" width="32" height="38" rx="4" class="fels"/><path d="M36 112H14" class="strebe" /><path d="M68 112H92" style="stroke-width:14" class="strebe"/>`+tx(114,110,'Cortex: 2 Waffen','fett','start')+tx(114,129,'erst Laser, dann Gewehr','','start')
 +`<rect x="4" y="162" width="96" height="66" rx="4" class="boden"/><circle cx="52" cy="195" r="26" class="schild"/><rect x="43" y="185" width="18" height="20" rx="3" class="fels"/>`+pf('M10 195H34')+sp(42,195,0)+tx(114,188,'Crash: Raketen','fett','start')+tx(114,207,'durch die Lücken im Schild','','start'))]
};
