// Eigene Schema-Zeichnungen. Farben kommen aus stil.css.
const GRAFIK={};
{
const pf='<defs><marker id="PF" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" class="gpf"/></marker></defs>';
const svg=(id,h,t,i,b=340)=>`<svg class="g" viewBox="0 0 ${b} ${h}" role="img" aria-label="${t}">${pf.replaceAll('PF','pf-'+id)}${i.replaceAll('url(#PF)',`url(#pf-${id})`)}</svg>`;
const T=(x,y,s,a='middle',c='')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
const W=(d,c='',m=1)=>`<path d="${d}" class="gw ${c}"${m?' marker-end="url(#PF)"':''}/>`;
const nr=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="11" class="gnr"/>${T(x,y+5,n,'middle','gnrt')}`;
const gem=(x,y,f='klar',s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13-5-7-12H7L13-5 0 13z" class="e-${f}"/><path d="M-13-5H13M-5-5 0 13 5-5M-7-12-5-5 0-12 5-5 7-12" class="gk"/></g>`;
const kri=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-16 8-6V7L0 16-8 7V-6z" class="e-kristall"/><path d="M0-16V16M-8-6 0-2 8-6" class="gk"/></g>`;
const kiste=(x,y,z='',c='')=>`<rect x="${x-11}" y="${y-11}" width="22" height="22" rx="2" class="gki ${c}"/>${z?T(x,y+5,z,'middle','gkt'):`<path d="M${x-11} ${y-11}l22 22m0-22-22 22" class="gkl"/>`}`;
const tk=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="19" ry="12" class="gtk"/><path d="M${x-6} ${y-3}a6 6 0 0 1 12 0v3h-3v4h-6v-4h-3z" class="gtks"/>`;
const tor=(x,y,c='')=>`<circle cx="${x}" cy="${y}" r="14" class="gtor ${c}"/><circle cx="${x}" cy="${y}" r="7" class="gtori ${c}"/>`;
const feld=(x,y,b,h,c='gf')=>`<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="6" class="${c}"/>`;

GRAFIK.symbole=()=>svg('sym',116,'Zeichenerklärung: Start, Ziel, Kontrollpunkt, Kristall, Edelstein, Schalter, Totenkopf-Plattform, Geheimausgang',
 [[18,20,tor(18,20),'Start'],[124,20,tor(124,20,'ziel'),'Ziel'],[236,20,kiste(236,20,'C'),'C-Kiste'],[18,58,kri(18,58),'Kristall'],[124,58,gem(124,58),'Edelstein'],[236,58,kiste(236,58,'!','gruen'),'Schalter'],[22,96,tk(22,96),'Totenkopf'],[142,96,tor(142,96,'geheim'),'Geheimausgang']].map(([x,y,f,n])=>f+T(x+24,y+5,n,'start')).join(''));

GRAFIK.turm=()=>{const R=[['5','Raumstation'],['4','Röhren und Ruinen'],['3','Kanal und Eis'],['2','Schnee und Fluss'],['1','Dschungel']],B=['Cortex','N. Gin','Tiny Tiger','Komodo Brothers','Ripper Roo'];
 const y=i=>58+i*100;let s='';
 s+=`<rect x="226" y="202" width="108" height="186" rx="16" class="gsecret"/>`+T(280,226,'Geheimraum','middle','fett');
 R.forEach(([n],i)=>{s+=`<rect x="8" y="${y(i)}" width="150" height="56" rx="28" class="graum"/>`+[0,1,2,3,4].map(k=>`<circle cx="${32+k*25.5}" cy="${y(i)+37}" r="9" class="gtor klein"/>`).join('')+T(83,y(i)+19,'Warpraum '+n,'middle','fett');
  s+=W(`M50 ${y(i)}V${y(i)-32}`)+T(62,y(i)-16,B[i],'start','bn')});
 [[1,28,218,254,'Totally Fly'],[1,38,206,284,'Road to Ruin'],[2,34,216,314,'Air Crash'],[2,46,204,344,'Totally Bear'],[3,28,206,374,'Snow Go']].forEach(([q,d,mx,zy,z])=>{s+=W(`M158 ${y(q)+d}H${mx}V${zy}H228`,'geheim')+T(236,zy+5,z,'start','gz')});
 return svg('turm',540,'Schema: fünf Warpräume übereinander, dazwischen Bosse, daneben der Geheimraum mit fünf Zugängen',s)};

GRAFIK.kette=()=>{const Z=[
 ['Turtle Woods','s:blauer-edelstein','blau','Hang Eight'],
 ['Air Crash','s:ausgang-aircrash','a','Snow Go geheim'],
 ['Snow Go geheim','s:roter-edelstein','rot','Snow Biz'],
 ['The Eel Deal','s:gruener-edelstein','gruen','Ruination'],
 ['Plant Food','s:gelber-edelstein','gelb','Sewer or Later'],
 ['Bear Down','s:ausgang-beardown','a','Air Crash, Kisten'],
 ['Un-Bearable','s:ausgang-unbearable','a','Totally Bear'],
 ['Hangin’ Out','s:ausgang-hanginout','a','Totally Fly'],
 ['Diggin’ It','s:ausgang-digginit','a','Road to Ruin, Kisten'],
 ['Bee-Having','s:violetter-edelstein','violett','Spaced Out']];
 return svg('kette',Z.length*46+58,'Schlüsselkette: welches Level was für welches andere Level öffnet',Z.map(([v,k,f,z],i)=>{const y=24+i*46;return `<g data-kette="${k}">${T(6,y+5,v,'start')}${W(`M118 ${y}H144`,'',0)}<g class="ic">${f==='a'?tor(162,y,'geheim'):gem(162,y,f)}</g>${W(`M180 ${y}H198`)}${T(206,y+5,z,'start','fett')}</g>`}).join('')+['blau','gruen','gelb','rot','violett'].map((f,i)=>gem(22+i*28,Z.length*46+30,f,.85)).join('')+W(`M156 ${Z.length*46+30}H198`)+T(206,Z.length*46+35,'Farbweg','start','fett'))};

// Wege
GRAFIK.grube=()=>svg('grube',290,'Bonus in The Pits: drei Sprungkisten über dem Abgrund, erst nur zwei benutzen, die mittlere behalten',
 feld(6,150,92,26)+feld(262,150,72,26)+kiste(136,140,'↑','feder')+kiste(180,140,'↑','feder')+kiste(224,140,'↑','feder')+`<path d="M98 176v40H262v-40" class="gab"/>`+T(180,206,'Abgrund','middle','leise')+
 `<rect x="20" y="52" width="22" height="22" class="gum"/><rect x="46" y="52" width="22" height="22" class="gum"/>`+T(46,40,'Umrisse')+kiste(306,132,'!')+
 W('M96 122C120 92 160 92 178 118S250 92 290 118')+nr(196,84,1)+W('M300 66C240 40 130 34 78 60','geheim')+nr(196,28,2)+
 T(6,240,'1 Hin: zwei davon je einmal, keine zerstören.','start')+T(6,260,'2 Zurück zu den neuen Kisten.','start')+T(6,280,'Eine Sprungkiste muss übrig sein: Rückweg!','start'));
GRAFIK.aircrash=()=>svg('air',240,'Air Crash: hinter der ersten C-Kiste rechts über schwimmende Kisten zur Steinplattform statt auf das Jetboard',
 `<path d="M0 66H340V190H0z" class="gwasser"/>`+feld(120,186,100,46)+T(170,226,'Ufer')+kiste(140,202,'C')+`<path d="M150 134h30l6 10-6 10h-30z" class="gfz"/>`+T(140,122,'Jetboard','end')+W('M165 128V34')+T(150,24,'Kristall und Totenkopf','middle')+
 kiste(214,164)+kiste(248,142)+kiste(278,116)+W('M196 186C206 150 230 148 246 128S270 102 290 88','geheim')+feld(272,54,60,26,'gsecret')+tor(302,66,'geheim')+T(302,38,'Snow Go'));
GRAFIK.aal=()=>svg('aal',300,'The Eel Deal: erste Gabelung rechts zum grünen Edelstein, zweite Gabelung links zum Kristall',
 tor(150,278)+W('M150 262V214',''  ,0)+W('M150 214H262')+nr(206,214,1)+feld(268,186,64,56,'gnitro')+T(300,218,'Nitros','middle','hell')+W('M300 186V148','geheim')+gem(300,128,'gruen')+T(300,106,'falsche Luke','middle')+
 W('M150 214V122')+nr(150,170,2)+kiste(118,150,'C')+W('M150 120H66')+nr(106,120,3)+kri(46,120)+T(46,154,'Kristall')+W('M150 120V44')+nr(150,82,4)+tor(150,24,'ziel')+T(172,29,'Ziel','start')+T(172,283,'Start','start'));
GRAFIK.beardown=()=>svg('bear',250,'Bear Down: vor dem Ziel umdrehen und über Eisschollen zur Insel im See springen',
 `<path d="M0 72H340V196H0z" class="gwasser"/>`+feld(60,196,220,40)+T(170,222,'Rampe, Polar wirft dich')+feld(90,20,160,52)+tor(170,40,'ziel')+kiste(112,48,'!','gruen')+T(192,45,'Ziel','start')+W('M74 192C20 130 20 80 84 54')+nr(37,120,1)+
 `<path d="M216 88l28-6 12 12-20 10z" class="geis"/><path d="M228 116l26-4 10 12-24 8z" class="geis"/><path d="M150 128l34-8 26 10-8 20-40 4-16-12z" class="geis insel"/>`+tor(180,138,'geheim')+W('M214 62C236 70 238 78 238 86','geheim')+W('M244 102C250 108 248 110 246 114','geheim')+W('M232 126 206 136','geheim')+nr(276,98,2)+T(180,176,'Insel'));
GRAFIK.unbear=()=>svg('unb',270,'Un-Bearable: Loch unter der Holzbrücke führt in den Geheimgang, am Ende zurück über die Schlucht zu Polar',
 feld(6,60,96,24)+feld(160,60,174,24)+`<path d="M102 64l22 14M160 64l-22 14" class="gbrett"/>`+T(54,48,'2. C-Kiste')+T(131,48,'Brücke')+W('M131 74V128','geheim')+nr(150,112,1)+
 feld(104,134,150,30,'gsecret')+T(179,154,'23 Kisten','middle','fett')+W('M242 132C250 110 236 98 206 88','geheim')+
 T(250,48,'Kristall, Bonus, Schalter')+
 `<g transform="translate(0 190)">`+feld(6,34,130,24)+feld(222,34,112,24)+T(179,52,'Schlucht','middle','leise')+W('M108 26C146-10 212-10 246 26')+W('M236 30C204 12 154 12 122 30','geheim')+nr(179,16,2)+`<circle cx="40" cy="20" r="13" class="gpolar"/>`+T(62,24,'Polar','start')+tor(306,18,'ziel')+T(306,74,'Ziel')+T(60,74,'zurück zu Polar')+`</g>`);
GRAFIK.hangin=()=>svg('hang',252,'Hangin Out: nach dem zweiten Fall rückwärts zum versteckten Loch',
 feld(6,30,150,20)+feld(196,30,60,20)+W('M176 20V88')+T(176,14,'zweites Loch')+`<path d="M60 96H334v36H60z" class="gwasser"/>`+kiste(206,114,'C')+W('M224 114H316')+T(270,150,'weiter: Kristall, Bonus')+W('M164 114H52V160','geheim')+nr(112,114,1)+T(110,88,'rückwärts','middle','fett')+
 `<path d="M10 206H334v16H10z" class="glava"/>`+`<path d="M34 172H266" class="ggit"/>`+W('M44 186H280','geheim')+nr(160,186,2)+tor(306,184,'geheim')+T(170,244,'Beine hoch, wenn ein Roboter kommt'));
GRAFIK.diggin=()=>svg('digg',330,'Diggin It: links über die Totenkopf-Plattform, rechts zurück, dann wieder vor',
 tor(170,310)+T(192,315,'Start','start')+W('M170 294V262','',0)+T(186,276,'Gabelung','start')+
 W('M158 246C70 226 62 150 146 108')+tk(108,226)+nr(80,176,1)+gem(110,122)+
 W('M196 108C282 150 276 226 184 246')+nr(260,176,2)+kri(236,132)+T(302,206,'Bienen,')+T(302,222,'rote Erde')+
 W('M214 236C246 216 244 150 186 116','geheim')+nr(216,190,3)+kiste(170,102,'C')+W('M170 88V56')+
 `<ellipse cx="70" cy="62" rx="32" ry="15" class="gsecret"/>`+tor(70,60,'geheim')+W('M160 72H108','geheim')+T(70,96,'Pflanze: Besuch 2')+kiste(208,58,'!','gruen')+W('M170 50V38','',0)+tor(170,22,'ziel')+T(192,27,'Ziel','start'));
GRAFIK.kalt=()=>svg('kalt',250,'Cold Hard Crash: Totenkopf-Weg zweimal, erst Edelstein, dann ganz zurück',
 `<g>${T(6,18,'Erster Gang: Edelstein','start','fett')}${tk(30,62)}${W('M54 62H262')}${kiste(152,46,'!')}${W('M284 56V92')}${gem(306,92)}${T(284,46,'Schacht')}${T(6,112,'Danach ein Leben opfern.','start')}</g>`+
 `<path d="M6 128H334" class="gkl"/>`+
 `<g transform="translate(0 138)">${T(6,16,'Zweiter Gang: alle Kisten','start','fett')}${tk(30,58)}${W('M54 50H270')}${W('M270 68H54','geheim')}${kiste(152,50,'!')}${kiste(86,50)}${T(300,63,'Halt!','middle','fett')}${T(6,102,'Plattform zurück, dann Hauptweg.','start')}</g>`);
GRAFIK.nitro=()=>svg('nitro',190,'Bee-Having: Treppe aus Nitros auf Metallkisten ist ungefährlich und führt in den Geheimgang',
 feld(6,150,328,26)+T(170,168,'Hauptweg')+[0,1,2,3].map(i=>{let s='';for(let j=0;j<i;j++)s+=kiste(150+i*26,138-j*24,'','eisen');return s+kiste(150+i*26,138-i*24,'N','gruen')}).join('')+W('M116 140C124 96 170 50 244 34','geheim')+T(20,60,'Diese Nitros','start','fett')+T(20,78,'explodieren nicht','start')+tor(274,26,'geheim')+gem(312,26,'violett'));
GRAFIK.piston=()=>svg('piston',290,'Piston It Away: Totenkopf auslassen, bis zum Ende, umdrehen, dann erst Totenkopf-Weg',
 tor(20,80)+W('M38 80H286')+nr(214,80,1)+T(20,112,'Start')+tk(98,80)+T(6,54,'erst daran vorbei','start')+kiste(256,66)+tor(310,80,'ziel')+T(306,112,'nicht rein')+
 `<path d="M146 60l8-12 8 12v14h-16z" class="gfeind"/>`+T(154,30,'diesen Gegner leben lassen')+
 W('M268 98C230 158 140 158 104 98','geheim')+nr(188,142,2)+
 W('M98 168V216H276')+nr(98,192,3)+T(116,198,'Totenkopf-Weg','start')+gem(172,236)+kiste(222,234,'!','gruen')+tor(302,216,'ziel')+T(296,248,'eigener')+T(296,264,'Ausgang')+T(6,282,'Beide Edelsteine gibt es bei Schritt 3.','start'));
GRAFIK.nacht=()=>svg('nacht',300,'Night Fight: links Edelstein, Leben opfern, rechts weiter, am Zusammenlauf links zurück',
 tor(170,280)+W('M170 264V242','',0)+kiste(170,230,'C')+W('M156 218C80 200 70 160 78 118')+tk(112,204)+nr(74,168,1)+gem(82,100)+T(6,60,'dann Leben','start')+T(6,77,'opfern','start')+
 W('M184 218C268 200 274 130 186 72')+nr(252,160,2)+kri(258,120)+W('M160 62C142 66 132 74 124 88','geheim')+nr(144,66,3)+kiste(118,112)+kiste(144,112)+T(131,142,'2 Kisten')+W('M170 58V38')+tor(170,20,'ziel')+T(192,25,'Ziel','start')+T(192,285,'Start','start'));
GRAFIK.farbweg=()=>svg('farb',120,'Spaced Out: Reihenfolge der farbigen Plattformen blau, grün, gelb, rot, violett, dann klarer Edelstein',
 [['blau','Kolben'],['gruen','Strahlen'],['gelb','Glut'],['rot','Schilde'],['violett','Ziel']].map(([f,n],i)=>{const x=30+i*58;return `<ellipse cx="${x}" cy="62" rx="23" ry="9" class="e-${f} plat"/>`+gem(x,36,f)+T(x,94,n)+W(`M${x+25} 62h7`)}).join('')+gem(316,62));

// Bosse
GRAFIK.roo=()=>{const br=(x,y,z,st)=>{let s='';for(let r=0;r<4;r++)for(let c=0;c<4;c++)s+=`<rect x="${x+c*22}" y="${y+r*22}" width="20" height="20" class="gfeld ${z.includes(r*4+c)?st:''}"/>`;return s};
 return svg('roo',170,'Ripper Roo in drei Schritten: TNT ausweichen, Nitro ausweichen, benommen treffen',
 br(8,30,[1,2,5,6,10],'tnt')+br(124,30,[2,3,6,9,10,14],'nitro')+br(240,30,[],'')+T(51,18,'TNT','middle','fett')+T(167,18,'Nitro','middle','fett')+T(283,18,'Schlagen','middle','fett')+
 `<circle cx="19" cy="106" r="7" class="gdu"/><circle cx="135" cy="40" r="7" class="gdu"/><circle cx="273" cy="84" r="8" class="gfeind"/><circle cx="251" cy="84" r="7" class="gdu"/>`+T(8,142,'Heller Kreis: du, auf einem freien Feld.','start')+T(8,160,'Die Muster sind Beispiele, sie wechseln.','start','leise'))};
GRAFIK.komodo=()=>svg('kom',190,'Komodo Brothers: Joe kreiselt außen, Moe wirft aus der Mitte, benommenen Joe in Moe wirbeln',
 `<circle cx="92" cy="92" r="82" class="garena"/>`+W('M92 32A60 60 0 1 1 34 78')+`<circle cx="92" cy="92" r="14" class="gfeind"/><circle cx="34" cy="70" r="10" class="gfeind zwei"/>`+T(92,122,'Moe')+T(38,54,'Joe')+W('M106 88 164 70','geheim')+W('M104 98 158 124','geheim')+
 nr(200,36,1)+T(218,41,'ausweichen','start')+nr(200,76,2)+T(218,81,'Joe taumelt:','start')+T(218,98,'wirbeln','start','fett')+nr(200,130,3)+T(218,135,'Moe wirft:','start')+T(218,152,'weiterlaufen','start','fett'));
GRAFIK.tiny=()=>{const P=(x,rot,du,ti)=>{let s='';for(let i=0;i<9;i++)s+=`<rect x="${x+(i%3)*32}" y="${34+Math.floor(i/3)*32}" width="28" height="28" rx="4" class="gplatte ${rot.includes(i)?'rot':''}"/>`;const m=i=>[x+(i%3)*32+14,48+Math.floor(i/3)*32];return s+(ti>=0?`<circle cx="${m(ti)[0]}" cy="${m(ti)[1]}" r="10" class="gfeind"/>`:'')+`<circle cx="${m(du)[0]}" cy="${m(du)[1]}" r="7" class="gdu"/>`};
 return svg('tiny',180,'Tiny Tiger: von der blinkenden auf eine sichere Plattform wechseln, Tiny springt hinterher und fällt',
 P(8,[4,1],4,6)+P(122,[4,1],5,4)+P(236,[],5,-1)+W('M66 82H104')+W('M218 98h14')+T(54,20,'Locken','middle','fett')+T(168,20,'Wechseln','middle','fett')+T(282,20,'Neu','middle','fett')+T(8,152,'Rot blinkt und fällt gleich.','start')+T(8,170,'Dreimal, mit immer mehr roten Feldern.','start'))};
GRAFIK.ngin=()=>svg('ngin',230,'N. Gin: erst Arme, dann Schulterwerfer, dann Bauchkanone, von drei Plattformen aus',
 `<path d="M120 60h100l14 34-22 44h-84l-22-44z" class="gmech"/><circle cx="170" cy="54" r="18" class="gmech"/><rect x="56" y="92" width="52" height="24" rx="10" class="gmech"/><rect x="232" y="92" width="52" height="24" rx="10" class="gmech"/><rect x="112" y="40" width="26" height="22" rx="4" class="gmech"/><rect x="202" y="40" width="26" height="22" rx="4" class="gmech"/>`+
 nr(66,104,1)+nr(274,104,1)+nr(125,50,2)+nr(215,50,2)+nr(170,112,3)+T(66,84,'Arm')+T(274,84,'Arm')+T(125,30,'Werfer')+T(215,30,'Werfer')+T(170,92,'Bauch','middle','hell')+
 [46,134,222].map(x=>feld(x,176,72,18)).join('')+`<circle cx="170" cy="166" r="8" class="gdu"/>`+W('M170 154v-10')+T(170,216,'Du wechselst zwischen drei Plattformen'));
GRAFIK.cortex=()=>svg('cor',150,'Neo Cortex: aufholen, wirbeln, dreimal, bevor er die Station erreicht',
 `<path d="M0 26C80 8 240 8 340 30V112C240 92 80 96 0 112z" class="gtunnel"/>`+`<circle cx="24" cy="70" r="8" class="gdu"/>`+[80,160,240].map((x,i)=>`<circle cx="${x+18}" cy="60" r="11" class="gfeind"/>`+T(x+18,38,(i+1)+'.')).join('')+W('M36 70C52 84 68 82 82 68')+W('M112 60h50')+W('M192 60h50')+`<circle cx="128" cy="84" r="8" class="gstein"/><circle cx="206" cy="86" r="10" class="gstein"/><circle cx="58" cy="48" r="7" class="gstein"/>`+tor(312,66,'ziel')+T(170,136,'Drei Treffer, bevor er die Station erreicht'));

GRAFIK.zeichen=(a,s=1)=>`<svg class="zi" viewBox="-18 -18 36 36" aria-hidden="true">${a==='kristall'?kri(0,0,s):a==='ausgang'?tor(0,0,'geheim'):gem(0,1,a,s)}</svg>`;

// Rundkarte eines Warpraums, Portale sind Links
GRAFIK.ring=r=>{const cx=170,cy=150,R=112,win=[200,235,270,305,340],o=id=>ORTE.find(x=>x.id===id);
 const p=(id,x,y,rad,z,c='')=>`<a href="#${id}" data-portal="${id}" class="${c}" aria-label="${o(id).n}" title="${o(id).n}" style="left:${(x/3.4).toFixed(2)}%;top:${(y/3).toFixed(2)}%;width:${(rad*2/3.4).toFixed(2)}%"><i>${z}</i></a>`;
 return `<div class="ring" role="group" aria-label="${r.n}: Portale"><svg viewBox="0 0 340 300" aria-hidden="true"><circle cx="${cx}" cy="${cy}" r="140" class="gboden"/><circle cx="${cx}" cy="${cy}" r="86" class="gboden2"/></svg>`+
  r.level.map((id,i)=>{const w=win[i]*Math.PI/180;return p(id,cx+R*Math.cos(w),cy+R*Math.sin(w),28,o(id).nr)}).join('')+p(r.boss,cx,cy,36,'Boss','bo')+
  (r.geheim||[]).map((id,i,a)=>p(id,a.length>1?cx-52+i*104:cx,cy+92,26,o(id).nr,'ge')).join('')+'</div>'};
}
