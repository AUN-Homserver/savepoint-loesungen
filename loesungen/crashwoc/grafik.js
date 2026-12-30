// Alle Zeichnungen. Beschriftung im SVG mindestens 14 Einheiten bei 340 Breite.
const svg=(w,h,label,inh,k='')=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" class="z ${k}">${inh}</svg>`;
const txt=(x,y,t,a='middle',k='')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${k}">${t}</text>`;
const KANTE={
 erde:'M0 60V34L60 12 110 30 170 4 260 36 330 16 400 40 500 8 570 28 640 10 740 38 820 14 900 34 980 6 1060 30 1130 12 1200 32V60Z',
 wasser:'M0 60V26Q50 0 100 26T200 26 300 26 400 26 500 26 600 26 700 26 800 26 900 26 1000 26 1100 26 1200 26V60Z',
 feuer:'M0 60V40Q30 38 36 8 60 22 70 40 100 36 118 2 142 24 150 42 200 40 220 14 246 28 254 42 320 38 340 4 366 24 374 42 430 40 450 16 470 28 480 42 540 38 562 2 588 24 596 42 660 40 680 12 704 28 712 42 770 38 792 6 818 24 826 42 890 40 910 14 934 28 942 42 1000 38 1022 2 1048 24 1056 42 1110 40 1130 16 1160 28 1200 40V60Z',
 luft:'M0 60V40A34 34 0 0 1 66 32 46 46 0 0 1 150 30 30 30 0 0 1 206 40H330A30 30 0 0 1 388 32 44 44 0 0 1 470 30 28 28 0 0 1 522 40H680A34 34 0 0 1 746 32 46 46 0 0 1 830 30 30 30 0 0 1 886 40H1010A30 30 0 0 1 1068 32 44 44 0 0 1 1150 30 28 28 0 0 1 1200 40V60Z',
 raum:'M0 60V30H90V14H190V30H240V22H360V38H470V10H520V38H640V24H760V40H820V14H930V30H1010V20H1100V34H1200V60Z',
 geheim:'M0 60V36H140L160 16H300L320 36H560L580 16H720L740 36H980L1000 16H1140L1160 36H1200V60Z'
};
const kante=r=>`<svg class="kante" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path d="${KANTE[r]}"/></svg>`;
const KERN={
 erde:'<path d="M170 78l38 14 22 32-6 38-30 24-46-2-32-28-2-38 20-30z" fill="#8a9a3a"/><path d="M170 78l38 14-20 30-44 2-10-22z" fill="#b9c65a"/><path d="M224 162l-30 24-46-2 26-32 40-12z" fill="#5a6622"/>',
 wasser:'<circle cx="170" cy="132" r="54" fill="#1d8fb8"/><path d="M117 124q13-16 26 0t27 0 27 0 26 0q2 12-1 24-13 14-26 0t-26 0-27 0-25 0q-3-12-1-24z" fill="#5fd0e6"/><circle cx="150" cy="102" r="7" fill="#c9f4fb"/>',
 feuer:'<path d="M122 140q-6-36 18-58 0 18 12 24 0-34 24-54-2 28 16 40 6-10 4-22 32 30 20 74z" fill="#ff7a2f"/><circle cx="170" cy="142" r="46" fill="#e8402a"/><path d="M142 154q2-28 18-38 0 16 10 20 2-16 14-26 0 16 10 26 6 12 4 22-8 18-28 18t-28-22z" fill="#ffc02e"/>',
 luft:'<circle cx="170" cy="132" r="54" fill="#a9bdf6"/><g fill="none" stroke-width="8" stroke-linecap="round"><path d="M126 118h56a13 13 0 1 0-13-13" stroke="#fff"/><path d="M132 140h68a12 12 0 1 1-12 12" stroke="#5f7bd6"/><path d="M130 162h34" stroke="#fff"/></g>',
 raum:'<path d="M146 78h48l10 34v50l-14 26h-40l-14-26v-50z" fill="#cfc4ec"/><path d="M176 78h18l10 34v50l-14 26h-14z" fill="#9486c4"/><ellipse cx="170" cy="138" rx="68" ry="20" fill="none" stroke="#6a55b0" stroke-width="13"/><rect x="154" y="94" width="32" height="16" rx="8" fill="#2a2470"/>',
 geheim:'<path d="M152 78h36v32l34 62q6 16-12 18H130q-18-2-12-18l34-62z" fill="#e9dcc9"/><path d="M136 142h68l18 30q6 16-12 18H130q-18-2-12-18z" fill="#e58a1f"/><path d="M146 72h48v12h-48z" fill="#9c7440"/><circle cx="158" cy="164" r="7" fill="#ffd89a"/><circle cx="182" cy="154" r="5" fill="#ffd89a"/>'
};
const PL=[[42,132],[106,48],[234,48],[298,132],[234,216],[106,216]];
function bahn(r){
 const l=ORTE.filter(o=>o.r===r.id&&(o.nr||o.boss));
 return `<svg viewBox="0 0 340 264" class="bahn" role="group" aria-label="Umlaufbahn ${r.n}: Sprung zu den Leveln"><ellipse cx="170" cy="132" rx="128" ry="96" class="ring"/>${KERN[r.id]}${l.map((o,i)=>{const [x,y]=PL[i];return `<a href="#${o.id}" data-m="${o.id}" aria-label="${o.n}"><circle cx="${x}" cy="${y}" r="24"/>${o.boss?`<path d="M${x-11} ${y+8}l-3-16 8 6 6-10 6 10 8-6-3 16z"/>`:txt(x,y+6,o.nr)}</a>`}).join('')}</svg>`;
}
const stein=(f,g=22)=>`<svg class="stein" width="${g}" height="${g}" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10l5 7-10 12L2 10z" fill="${f}"/><path d="M7 3h10l-2 7H9z" fill="#fff" opacity=".45"/><path d="M12 22L9 10h6z" fill="#000" opacity=".16"/></svg>`;
const RELF=['#2f6bff','#d9a400','#9fb3bd'];

const ZEICHNUNG={
 rokko:()=>{const runde=(x,n)=>{const p=[[-26,-20],[28,-6],[-14,28],[18,30]].slice(0,n);return `<circle cx="${x}" cy="66" r="52" class="fl"/><circle cx="${x}" cy="66" r="52" class="li"/>${p.map(([a,b])=>`<circle cx="${x+a}" cy="${66+b}" r="11" fill="#2f7fd6"/>`).join('')}<circle cx="${x+4}" cy="24" r="9" fill="#e8702a"/><circle cx="${x+40}" cy="${66+32}" r="7" class="ich"/>${txt(x,140,n+' Felsen')}`};
  return [svg(340,150,'Drei Runden gegen Rok-Ko mit zwei, drei und vier Felsen',runde(56,2)+runde(170,3)+runde(284,4)),'Runde 1 bis 3. Blau: von dir berührte Felsen. Orange: Crunch. Kleine Kugel am Rand: du.']},
 wawa:()=>[svg(340,190,'Zwei Wellen: flache blaue überspringen, hohe grüne ducken',
  `<rect x="0" y="150" width="340" height="40" fill="#2a7f9e" opacity=".35"/><path d="M12 140h58v14H12zM96 140h58v14H96z" class="pl"/><path d="M190 140h58v14h-58zM272 140h58v14h-58z" class="pl"/>
  <path d="M92 140q10-22 34-20 20 2 32 20z" fill="#2f7fd6"/><path d="M36 128q50-108 118-24" class="pf"/><circle cx="84" cy="66" r="13" class="ich"/>
  <path d="M244 92q18-34 60-34 20 0 28 12-34-2-44 24z" fill="#1f9d6d"/><ellipse cx="216" cy="131" rx="17" ry="9" class="ich"/><path d="M300 104H236" class="pf"/>
  ${txt(84,180,'Blau: springen')}${txt(258,180,'Grün: ducken')}`),'Die flache blaue Welle überspringst du, unter der hohen grünen duckst du dich.'],
 lolo:()=>{const z=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="21" fill="#3b52a3"/><text x="${x}" y="${y+7}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:18px">${n}</text>`;
  return [svg(340,250,'Trefferzonen im Kampf gegen Lo-Lo',`<path d="M170 14q34 0 34 38 0 22-12 32l52 14q24 8 32 36l22 54-28 12-32-52v64H102v-64l-32 52-28-12 22-54q8-28 32-36l52-14q-12-10-12-32 0-38 34-38z" class="fl"/>${z(284,186,1)}${z(170,50,2)}${z(56,186,3)}${z(170,142,4)}${txt(284,232,'Kugel')}${txt(216,42,'Kugelhagel','start')}${txt(56,232,'Strahl')}${txt(170,190,'Vorhang')}`),'Reihenfolge der Angriffe. Du siehst Crunch von vorn: seine linke Hand ist rechts im Bild.']},
 crunchtime:()=>[svg(340,196,'Ablauf eines Treffers im Endkampf',`${[['1','ausweichen'],['2','Bazooka'],['3','Cortex drehen']].map(([n,t],i)=>{const x=58+i*112;return `<circle cx="${x}" cy="82" r="46" class="fl"/><circle cx="${x}" cy="82" r="46" class="li"/>${i<2?`<path d="M${x+48} 82h14" class="pf"/>`:''}${txt(x,152,t)}`}).join('')}
  <path d="M34 60l10-12 12 6-2 14-14 4zM70 48l12 2 2 12-12 4z" fill="#8a9a3a"/><ellipse cx="44" cy="100" rx="13" ry="5" class="sch"/><ellipse cx="76" cy="92" rx="12" ry="5" class="sch"/><circle cx="60" cy="112" r="8" class="ich"/>
  <circle cx="190" cy="66" r="15" fill="#e8702a"/><circle cx="148" cy="102" r="8" class="ich"/><path d="M156 96l20-18" class="pf"/>
  <circle cx="282" cy="82" r="13" fill="#d9b33a"/><path d="M262 98a26 26 0 1 0 0-34" class="pf"/><circle cx="256" cy="82" r="7" class="ich"/>${txt(170,184,'viermal hintereinander')}`),'So sieht jeder Treffer aus. Schatten am Boden kündigen Felsen an.'],
 ghosttown:()=>{const sp=[60,170,280];return [svg(340,236,'Gleiswahl in den drei Runden von Ghost Town',[0,1,2].map(i=>{const y=36+i*62;return `${txt(6,y+5,'Runde '+(i+1),'start')}${[0,1,2].map(j=>{const x=116+j*56;return `<path d="M${x-9} ${y-22}v44M${x+9} ${y-22}v44M${x-14} ${y-14}h28M${x-14} ${y}h28M${x-14} ${y+14}h28" class="${i===j?'gl an':'gl'}"/>`}).join('')}${`<rect x="282" y="${y-13}" width="26" height="26" rx="3" class="kiste"/><text x="295" y="${y+7}" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:18px">!</text>`}`}).join('')+txt(172,222,'links, Mitte, rechts')+txt(295,222,'Schalter')),'Kräftig: das richtige Gleis. In jeder Runde eine Schalterkiste, sonst kommt kein Nitro-Schalter.']},
 bamboozled:()=>[svg(340,170,'Abkürzung durch Fallenlassen in der Bambusspirale',`<path d="M24 40H250q50 0 50 26t-50 26H110q-50 0-50 26t50 26H320" class="bam"/><path d="M166 48V84" class="pf"/><path d="M158 76l8 12 8-12" class="pf"/><circle cx="166" cy="34" r="12" class="ich"/>${txt(30,22,'Start','start')}${txt(300,166,'weiter')}${txt(178,71,'fallen lassen','start')}`),'Nur im Zeitrennen: mit Schwung über die Kante auf die Bahn darunter.']
};
function wegkarte(){
 const w=[['blau','arctic','tsunami'],['gruen','wizards','cortexvortex'],['violett','gauntlet','droidvoid'],['rot','crashburn','banzai'],['gelb','goldrush','compactor']];
 const o=i=>ORTE.find(x=>x.id===i);
 return `<div class="wk">${w.map(([f,a,b])=>`<div class="wz" style="--g:${FARBEN[f].f}"><a href="#${a}"><b>${o(a).n}</b><span>Level ${o(a).nr}, Totenkopfweg</span></a><svg viewBox="0 0 120 44" aria-hidden="true"><path d="M2 22H112" class="wp"/><path d="M106 12l12 10-12 10" class="wp" style="stroke-dasharray:none"/><g transform="translate(40 2) scale(1.65)"><path d="M7 3h10l5 7-10 12L2 10z" fill="${FARBEN[f].f}"/><path d="M7 3h10l-2 7H9z" fill="#fff" opacity=".45"/></g></svg><a href="#${b}"><b>${o(b).n}</b><span>Level ${o(b).nr}, ${f==='rot'?'klarer Edelstein und Super-Bauchplatscher':'klarer Edelstein'}</span></a></div>`).join('')}</div>`;
}
function schwellen(n){
 const x=v=>20+v*10;
 return svg(340,92,`${n} von 30 Relikten, Geheimlevel bei 5, 10, 15, 20 und 25`,`<path d="M20 40H320" class="sb"/><path d="M20 40H${x(n)}" class="sv"/>${[5,10,15,20,25].map((v,i)=>`<circle cx="${x(v)}" cy="40" r="13" class="${n>=v?'so an':'so'}"/><text x="${x(v)}" y="45" text-anchor="middle" class="${n>=v?'anT':''}">${26+i}</text>${txt(x(v),78,v)}`).join('')}${txt(x(30),78,30)}${txt(20,20,'Geheimlevel','start')}`);
}
