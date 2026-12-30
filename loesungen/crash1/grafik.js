// Schema-Zeichnungen. Farben kommen aus stil.css (Variablen), Zahlen und Namen aus daten.js.
const G=(()=>{
 const bild=(w,h,t,i,k='')=>`<svg class="plan ${k}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${t}">${i}</svg>`;
 const tx=(x,y,t,k='',a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${k}">${t}</text>`;
 // Kiste als Grundform, 60 breit, Mittelpunkt x/y
 const ZEICHEN={
  holz:'',frage:'<text class="kz" x="0" y="11" text-anchor="middle">?</text>',c:'<text class="kz" x="0" y="11" text-anchor="middle">C</text>',ruf:'<text class="kz" x="0" y="11" text-anchor="middle">!</text>',tnt:'<text class="kz tn" x="0" y="7" text-anchor="middle">TNT</text>',
  pfeil:'<path d="M0-16L15 0H6V15H-6V0H-15Z" fill="#fff1dc"/>',frucht:'<circle cy="3" r="13" fill="#e8622a"/><path d="M0-9q8-10 13-5q-3 8-13 5" fill="#5aa845"/>',
  maske:'<path d="M0 17C-12 6-12-6 0-18C12-6 12 6 0 17Z" fill="#5aa845"/><path d="M0 17V-14M0 4l-7-6M0 4l7-6" stroke="#fff1dc" stroke-width="2.5" fill="none"/>',
  leben:'<path d="M0 15C-22 0-13-17 0-6C13-17 22 0 0 15Z" fill="#e8483a"/>',eisen:'<circle cx="-18" cy="-18" r="3" fill="#4c5a60"/><circle cx="18" cy="-18" r="3" fill="#4c5a60"/><circle cx="-18" cy="18" r="3" fill="#4c5a60"/><circle cx="18" cy="18" r="3" fill="#4c5a60"/>'};
 const kiste=(art,x=0,y=0,m=1)=>{const e=art==='eisen'||art==='ruf',t=art==='tnt',a=e?'#8e9ea5':t?'#c43325':'#c47a35',b=e?'#66767d':t?'#8e1f15':'#8a4c18',c=e?'#aebcc2':t?'#dd5140':'#dc974e';
  return `<g transform="translate(${x} ${y}) scale(${m})"><rect x="-30" y="-30" width="60" height="60" rx="5" fill="${b}"/><rect x="-22" y="-22" width="44" height="44" fill="${a}"/>${e||t?'':`<path d="M-22-7H22M-22 8H22" stroke="${b}" stroke-width="2.5"/>`}<path d="M-30-25a5 5 0 0 1 5-5H25l-7 8H-22V18l-8 7Z" fill="${c}"/>${ZEICHEN[art]||''}</g>`};
 const stein=(f,x=0,y=0,m=1)=>{const c=FARBEN[f];return `<g transform="translate(${x} ${y}) scale(${m})"><path d="M-9-12H9L17-3L0 16L-17-3Z" fill="${c.h}"/><path d="M-9-12L-17-3H-7Z" fill="${c.l}"/><path d="M-9-12H9L7-3H-7Z" fill="${c.l}" opacity=".55"/><path d="M17-3L0 16L7-3Z" fill="${c.d}"/><path d="M-9-12H9L17-3L0 16L-17-3Z" fill="none" stroke="${c.d}" stroke-width="1.6" stroke-linejoin="round"/></g>`};
 const fels=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r/30})"><circle r="30" fill="#75685a"/><path d="M-26-15A30 30 0 0 1 20-22L6-8L-14-6Z" fill="#a89a86"/><path d="M-14-6L6-8L12 10L-8 14Z" fill="#8f8170"/><path d="M12 10L29 6A30 30 0 0 1 4 29.7L-8 14Z" fill="#5a4e43"/></g>`;
 const schluessel=(x,y,m=1)=>`<g transform="translate(${x} ${y}) scale(${m})" fill="none" stroke="#e0a81c" stroke-width="5"><circle cx="-9" r="8"/><path d="M-1 0H18M11 0V8M17 0V7"/></g>`;
 const kopf='<defs><marker id="pf-X" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" class="pfk"/></marker></defs>';
 let nr=0;const mitPfeil=f=>{const id='pf'+(++nr);return kopf.replace('pf-X',id)+f(`marker-end="url(#${id})"`)};
 const ziffer=(n,x,y)=>`<circle cx="${x}" cy="${y}" r="11" class="zi"/><text x="${x}" y="${y+5}" text-anchor="middle" class="zt">${n}</text>`;

 const LAGE={sanitybeach:[0,0],junglerollers:[1,0],greatgate:[2,0],boulders:[2,1],upstream:[1,1],papupapu:[0,1],rollingstones:[0,2],hogwild:[1,2],nativefortress:[2,2],
  upthecreek:[0,0],ripperroo:[1,0],lostcity:[2,0],templeruins:[2,1],roadtonowhere:[1,1],boulderdash:[0,1],wholehog:[0,2],sunsetvista:[1,2],koalakong:[2,2],
  heavymachinery:[0,0],cortexpower:[1,0],generatorroom:[2,0],toxicwaste:[2,1],pinstripe:[1,1],highroad:[0,1],slipperyclimb:[0,2],lightsout:[1,2],fumbling:[2,2],jawsofdarkness:[1,3],castlemachinery:[2,3],nitrusbrio:[2,4],thelab:[1,4],greathall:[0,4],neocortex:[0,3]};
 const ABZWEIG={wholehog:'boulderdash',fumbling:'lightsout'};
 const teile=n=>{if(n.length<11)return[n];const w=n.split(' ');let b=[n],s=99;for(let i=1;i<w.length;i++){const a=w.slice(0,i).join(' '),c=w.slice(i).join(' '),m=Math.max(a.length,c.length);if(m<s){s=m;b=[a,c]}}return b};
 function karte(nr){
  const o=ORTE.filter(o=>o.insel===nr&&LAGE[o.id]),R=Math.max(...o.map(o=>LAGE[o.id][1]))+1,H=R*104+26,xy=id=>[62+LAGE[id][0]*118,50+LAGE[id][1]*104];
  const haupt=o.filter(o=>!ABZWEIG[o.id]).map(o=>xy(o.id));
  let s=`<path class="kue" d="M22 34Q60 4 150 14T300 10Q352 22 350 90T346 ${H/2}T350 ${H-60}Q340 ${H-8} 250 ${H-10}T90 ${H-8}Q14 ${H-12} 14 ${H-90}T12 ${H/2}T22 34Z"/>`;
  s+=`<path class="pfad" d="M${haupt.map(p=>p.join(' ')).join('L')}"/>`;
  o.filter(o=>ABZWEIG[o.id]).forEach(o=>{const a=xy(ABZWEIG[o.id]),b=xy(o.id);s+=`<path class="pfad geh" d="M${a}L${b}"/>`});
  o.forEach(o=>{const[x,y]=xy(o.id),z=teile(o.n);
   s+=`<g class="ziel" role="link" tabindex="0" data-ort="${o.id}" aria-label="${o.n}"><rect x="${x-52}" y="${y-28}" width="104" height="94" fill="transparent"/>`+(o.art==='boss'?fels(x,y,22):o.art==='ende'?`<path d="M${x-20} ${y+20}V${y-6}a20 18 0 0 1 40 0V${y+20}Z" fill="#8a4c18"/><path d="M${x-11} ${y+20}V${y-4}a11 11 0 0 1 22 0V${y+20}Z" fill="#ffcf8a"/>`:kiste('holz',x,y,.7))+(o.gem?stein(o.gem,x+19,y+13,.72):'')+(o.art==='geheim'?schluessel(x-1,y,.75):'')
   +`<path class="hak" d="M${x-11} ${y}l8 9l15-18"/>`+z.map((t,i)=>tx(x,y+38+i*15,t,'kn')).join('')+'</g>'});
  return bild(360,H,`Karte der Insel ${nr} mit ${o.length} Orten in Spielreihenfolge`,s,'karte').replace('role="img"','role="group"')}

 function abhaengig(){let y=8,s='';const nam=id=>ORTE.find(o=>o.id===id).n;
  const r=['gruen','orange','blau','rot','gelb','lila'].map(f=>{const c=FARBEN[f],h=Math.max(58,c.z.length*25+16),m=y+h/2;
   s+=`<rect class="zeile" x="0" y="${y}" width="360" height="${h}" rx="8"/>`+tx(10,m-3,nam(c.q),'fett','start')+tx(10,m+14,f==='lila'?'braucht Gelb':'geht sofort','lei','start')+`<path class="li" d="M128 ${m}H140"/>`+stein(f,162,m,1.15);
   c.z.forEach((z,i)=>{const zy=m+(i-(c.z.length-1)/2)*25;s+=`<path class="li" d="M184 ${m}Q196 ${m} 198 ${zy}H208"/>`+tx(214,zy+5,nam(z),'','start')});
   y+=h+8;return m});
  return bild(360,y,'Welcher farbige Edelstein in welchem Level liegt und welche Level er öffnet',s)}

 const ROO=[[[1,1],[0,2],[1,1],[2,2]],[[1,2],[2,1],[1,1],[0,1]],[[1,2],[2,1],[1,0],[0,1]]];
 const roo=()=>bild(360,150,'Sprungfolgen von Ripper Roo in den drei Phasen',mitPfeil(m=>ROO.map((f,k)=>{const ox=12+k*118,p=([a,b])=>[ox+17+a*34,48+b*34];let s=tx(ox+51,18,`Folge ${k+1}`,'fett');
  for(let a=0;a<3;a++)for(let b=0;b<3;b++){const[x,y]=p([a,b]);s+=`<rect class="pl" x="${x-13}" y="${y-13}" width="26" height="26" rx="6"/>`}
  const zahl={};f.forEach((q,i)=>{(zahl[q]=zahl[q]||[]).push(i+1)});
  Object.entries(zahl).forEach(([q,n])=>{const[x,y]=p(q.split(',').map(Number));s+=`<rect class="plz" x="${x-13}" y="${y-13}" width="26" height="26" rx="6"/>`+tx(x,y+5,n.join('/'),'zt')});return s}).join('')));

 const papu=()=>bild(360,150,'Ablauf gegen Papu Papu: Schlag, Sprung auf den Nacken, Drehung überspringen',[['Schlag',0],['Draufspringen',1],['Drehung',2]].map(([t,k])=>{const x=60+k*120;let s=`<circle class="pl" cx="${x}" cy="72" r="48"/>`;
  s+=`<ellipse cx="${x}" cy="72" rx="19" ry="16" fill="#a9682c"/><circle cx="${x}" cy="66" r="9" fill="#d99a55"/>`;
  if(k<2)s+=`<path d="M${x+14} 80L${x+22} 112" stroke="#7a4315" stroke-width="7" stroke-linecap="round"/>`;
  if(k===0)s+=`<circle cx="${x-28}" cy="92" r="6" class="du"/><path class="li" d="M${x+4} 114L${x-18} 98"/>`;
  if(k===1)s+=`<path class="li da" d="M${x-34} 94Q${x-26} 40 ${x-2} 58"/><circle cx="${x}" cy="62" r="6" class="du"/>`;
  if(k===2)s+=`<path d="M${x+16} 72H${x+42}" stroke="#7a4315" stroke-width="7" stroke-linecap="round"/><path class="li" d="M${x+34} 52A40 40 0 0 0 ${x-30} 46M${x-30} 46l1-10M${x-30} 46l10-1"/><circle cx="${x-24}" cy="96" r="6" class="du"/>`;
  return s+tx(x,140,t,'fett')}).join(''));

 const cortex=()=>{const c={L:'#8e47bd',B:'#2f6fd0',G:'#2f8f3a'};let y=0,s='';PHASEN.forEach((p,i)=>{s+=tx(4,y+18,`Treffer ${i+1}${i===3?' (schnell)':''}`,'fett','start');p.forEach((q,k)=>{s+=`<circle cx="${17+k*29.5}" cy="${y+38}" r="12.5" fill="${c[q]}"/>`+tx(17+k*29.5,y+43,q,'wei')});y+=62});return bild(360,y,'Schussfolgen von Cortex. L lila, B blau, G grün zum Zurückdrehen',s)};

 const power=()=>bild(360,400,'Wegeschema von Cortex Power mit der Route für alle Kisten',mitPfeil(m=>
  `<path class="weg" d="M190 380V320L255 262L190 200V120M190 320L95 285Q70 230 190 200M255 262L322 232M190 200L62 168V92L190 58M190 120V20M62 92L114 112"/>`
  +`<path class="li" d="M62 160V100" ${m}/><path class="li" d="M76 88L176 60" ${m}/>`
  +tx(204,386,'Start','','start')+tx(205,324,'Gabel','','start')+kiste('ruf',328,228,.55)+tx(322,204,'Sackgasse')+tx(12,262,'Schützen','','start')+tx(12,279,'und Kiste','','start')+kiste('c',190,200,.5)
  +stein('blau',62,168,1.1)+tx(12,146,'blau','','start')+kiste('holz',122,118,.42)+kiste('holz',149,118,.42)+tx(122,149,'bei den Blitzen')+tx(206,20,'Ausgang','fett','start')
  +ziffer(1,232,288)+ziffer(2,292,250)+ziffer(3,226,226)+ziffer(4,120,184)+ziffer(5,62,122)+ziffer(6,90,103)+ziffer(7,140,72)));

 const tnt=()=>bild(360,250,'TNT-Rätsel in Road to Nowhere in fünf Schritten',mitPfeil(m=>
  `<path class="bo" d="M10 214H350V236H10Z"/>`+kiste('tnt',60,193,.68)+kiste('ruf',60,104,.68)+kiste('holz',100,150,.5)+kiste('tnt',290,193,.68)+kiste('ruf',290,104,.68)
  +kiste('eisen',152,60,.6)+kiste('ruf',190,60,.6)+kiste('eisen',228,60,.6)
  +`<path class="li da" d="M290 168V128" ${m}/><path class="li da" d="M106 132Q90 112 82 108" ${m}/><path class="li da" d="M82 84Q110 50 132 50" ${m}/>`
  +ziffer(1,322,193)+ziffer(2,128,162)+ziffer(3,30,104)+ziffer(4,190,26)+ziffer(5,30,193)+tx(60,60,'vorn')+tx(290,60,'hinten')));

 const brett=(x,y,k)=>`<rect class="${k}" x="${x}" y="${y}" width="22" height="9" rx="2"/>`;
 const bretter=()=>bild(360,130,'Unsichtbare Bretter: immer zwei nebeneinander, dann eine Lücke, am Ende vier Kisten',mitPfeil(m=>
  `<path class="bo" d="M296 78H360V130H296Z"/><path class="bo" d="M0 78H52V130H0Z"/>`+[232,164,96].map(x=>brett(x,80,'un')+brett(x+25,80,'un')).join('')+kiste('holz',14,64,.42)+kiste('holz',39,64,.42)+kiste('holz',14,38,.42)+kiste('holz',39,38,.42)
  +[[298,262],[230,192],[162,124],[94,56]].map(([a,b])=>`<path class="li da" d="M${a} 72Q${(a+b)/2} 34 ${b} 70" ${m}/>`).join('')+tx(328,66,'Start','fett')+tx(175,114,'zwei Bretter, dann weit springen')));

 const frucht=()=>bild(360,140,'Unsichtbarer Weg: Auf die schwebende Frucht zulaufen, dann erscheinen Plattformen',mitPfeil(m=>
  `<path class="bo" d="M250 84H360V140H250Z"/><path class="bo" d="M0 84H78V140H0Z"/>`+[88,128,168,208].map(x=>`<rect class="un" x="${x}" y="86" width="34" height="10" rx="3"/>`).join('')+`<circle cx="222" cy="60" r="11" fill="#e8622a"/><path d="M222 50q7-9 11-4q-3 7-11 4" fill="#5aa845"/>`+kiste('holz',20,69,.5)+kiste('holz',52,69,.5)+kiste('holz',20,38,.5)
  +`<path class="li" d="M280 60H242" ${m}/><path class="li da" d="M206 66H84" ${m}/><g stroke="#8e9ea5" stroke-width="4"><path d="M334 30V84M346 30V84"/></g>`+tx(306,22,'Speere','')+tx(222,38,'Frucht','')+tx(163,124,'nicht stehen bleiben')));
 const UNTER={papu:'Der Ablauf wiederholt sich. Erste Drehung zwei Runden, zweite drei.',roo:'Blick von oben, der Wasserfall ist oben. Die Zahlen zeigen, in welcher Reihenfolge er landet. Danach beginnt die Folge von vorn.',frucht:'Der Weg liegt links vom normalen Weg.',tnt:'1 Hintere TNT antippen, die Explosion trifft die !-Kiste darüber. 2 Vorn erscheint eine Holzkiste. 3 Von ihr aus die vordere !-Kiste treffen, eine weitere Kiste führt zum Eisenblock. 4 In der Mitte liegt eine dritte !-Kiste: Sie bringt eine Kistenreihe und eine neue TNT. 5 Damit die vordere TNT sprengen.',power:'Nicht maßstabsgetreu. 1 rechts, 2 !-Kiste anschlagen, 3 zurück und links zum Checkpoint, 4 links Richtung Kamera, 5 blauer Weg, 6 kurz zurück zu zwei Kisten, 7 zum Ausgang. Die Kiste am Schützenweg holst du am Anfang mit.',bretter:'Blick von der Seite. Am Start läufst du dafür Richtung Kamera. In Road to Nowhere liegt derselbe Trick hinter dem Ausgang.',cortex:'L lila, B blau, G grün. Nur Grün drehst du zurück.'};
 const zu={papu,roo,frucht,tnt,power,bretter,cortex};
 const fuer=k=>`<figure>${zu[k]()}<figcaption>${UNTER[k]}</figcaption></figure>`;
 const klein=(i,k='',v='-32 -32 64 64')=>`<svg class="${k}" viewBox="${v}" aria-hidden="true">${i}</svg>`;
 return{karte,abhaengig,fuer,kiste:(a,k)=>klein(kiste(a),k),stein:(f,k='st')=>klein(stein(f),k,'-20 -16 40 36'),fels:k=>klein(fels(0,0,30),k),schluessel:(k='st')=>klein(schluessel(-2,0),k,'-24 -18 44 36'),felsRoh:fels}
})();
