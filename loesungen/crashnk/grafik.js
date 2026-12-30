// Schema-Zeichnungen, alle selbst gezeichnet. Keine Streckenkarten: Die Runde ist immer nur ein gerader Streifen.
const GRAFIK=(()=>{
 const spur={L:34,M:62,R:90};
 const pfeil=(x,y)=>`<path class="g-pfeil" d="M${x} ${y-7}l8 7-8 7"/>`;
 // Eine Runde als Streifen mit drei Spuren
 const runde=(marken,titel,art)=>{const n=marken.length,x=i=>84+(n===1?80:i*(162/(n-1)));
  return `<svg class="runde ${art}" viewBox="0 0 300 116" role="img" aria-label="${titel}"><path class="g-bahn" d="M58 18h228l10 44-10 44H58z"/><path class="g-spur" d="M62 48h222M62 76h222"/><path class="g-start" d="M58 18h8v88h-8z"/>${[0,1].map(i=>pfeil(276+i*7,62)).join('')}
  <text class="g-klein" x="0" y="39">links</text><text class="g-klein" x="0" y="67">Mitte</text><text class="g-klein" x="0" y="95">rechts</text>
  ${marken.map((m,i)=>art==='bu'?`<circle class="g-m${i}" cx="${x(i)}" cy="${spur[m.s]}" r="15"/><text class="g-buch" x="${x(i)}" y="${spur[m.s]+6}">${m.t}</text>`:`<rect class="g-kiste" x="${x(i)-13}" y="${spur[m.s]-13}" width="26" height="26" rx="3"/><text class="g-x" x="${x(i)}" y="${spur[m.s]+6}">X</text>`).join('')}</svg>`};
 const wort={L:'links',M:'in der Mitte',R:'rechts'};
 const buchstaben=(o)=>runde(o.bu.map((b,i)=>({s:b[0],t:'CNK'[i]})),'Reihenfolge in einer Runde: '+o.bu.map((b,i)=>'CNK'[i]+' '+wort[b[0]]).join(', '),'bu');
 const kisten=(o)=>runde([...o.kisten].map(s=>({s})),'Mehrfachkisten in einer Runde der Reihe nach: '+[...o.kisten].map(s=>wort[s]).join(', '),'ki');
 const planet=(id)=>{const k=(f,r=34)=>`<circle cx="50" cy="50" r="${r}" fill="${f}"/>`,z={
  terra:k('#2f8fb0')+'<path fill="#4fb35c" d="M20 40c10-20 34-26 46-18-2 10-16 8-18 16s-16 4-18 12-8-2-10-10zM56 48c12-6 24-2 27 8-4 14-14 22-24 25-2-12-10-20-3-33z"/>',
  barin:k('#8fd3ea')+'<path fill="#e6f8fb" d="M21 33a34 34 0 0 1 56-4c-16 10-38 12-56 4zM24 72c16-8 36-8 53-2a34 34 0 0 1-53 2z"/><path fill="none" stroke="#4d9dbf" stroke-width="4" d="M18 52c20 8 42 6 65-2"/>',
  fenomena:k('#e58a4e')+'<path fill="#f4b871" d="M18 42c22 8 44 6 65-1l1 11c-22 7-46 8-68 2z"/><path fill="none" stroke="#a884d6" stroke-width="5" d="M20 62C-2 78 12 84 42 72s58-36 52-46c-3-5-9-4-15-2"/>',
  teknee:k('#6f7f3a')+'<path fill="#c9dc4c" d="M46 16h8v20h16v-8h7v15H46zM24 48h26v26h-8V56H20zM60 54h20v7H67v17h-7z"/><circle cx="50" cy="50" r="6" fill="#20301a"/>',
  zitadelle:'<path fill="#5b4a82" d="M14 58l10-28 18-12 28 4 18 24-6 26-24 14-30-6z"/><path fill="#3b2f5c" d="M14 58l28-8 16 36-30-6z"/><ellipse cx="54" cy="38" rx="27" ry="10" fill="#d9c4ff"/><ellipse cx="54" cy="39" rx="18" ry="6" fill="#5b4a82"/><path fill="#b8f27c" d="M50 14h8v24h-8z"/>',
  rueckreise:k('#1f7a5e',22)+'<path fill="none" stroke="#b8f27c" stroke-width="7" stroke-linecap="round" d="M79 34a34 34 0 1 0 5 22"/><path fill="#b8f27c" d="M86 14l1 28-24-12z"/>',
  tresor:'<path fill="#e2553d" d="M50 10l20 14-20 16-20-16z"/><path fill="#4fb35c" d="M26 38l18 12-12 24-18-20z"/><path fill="#4aa3e0" d="M74 38L56 50l12 24 18-20z"/><path fill="#a06be0" d="M50 58l14 22-14 12-14-12z"/>'};
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${z[id]}</svg>`};
 const kasten=(x,y,b,t,u,c='')=>`<g class="${c}"><rect class="g-kasten" x="${x}" y="${y}" width="${b}" height="50" rx="10"/><text class="g-fett" x="${x+b/2}" y="${y+22}">${t}</text><text class="g-mitte" x="${x+b/2}" y="${y+40}">${u}</text></g>`;
 const ablauf=()=>`<svg viewBox="0 0 320 408" role="img" aria-label="Ablauf im Abenteuer: zwölf Trophäen und vier Bosse, dann Velo. Danach Marken und Relikte, vier Cups, das 13. Relikt und Velo zum zweiten Mal.">
  <path class="g-weg" d="M160 56v28M160 134v28M160 212v14M80 226h160M80 226v12M240 226v12M80 288v14M80 352v10M240 288v74M240 362l-80 0M80 362h80v0"/>
  ${kasten(50,6,220,'12 Trophäen','je drei pro Welt')}${kasten(50,84,220,'4 Schlüssel','Boss nach jeder dritten Trophäe')}${kasten(50,162,220,'Velo, erstes Rennen','erstes Ende','hell')}
  ${kasten(4,238,150,'16 CNK-Marken','12 Strecken, 4 Arenen')}${kasten(166,238,150,'12 Relikte','eins je Strecke')}${kasten(4,302,150,'4 Edelstein-Cups','öffnen das 13. Relikt')}
  <g class="hell"><rect class="g-kasten" x="50" y="362" width="220" height="42" rx="10"/><text class="g-fett" x="160" y="388">Velo, zweites Rennen</text></g></svg>`;
 const rutschen=()=>{const b=(x,h,i)=>`<g><rect class="g-gruen" x="${x}" y="112" width="56" height="16"/><rect class="g-rot" x="${x+38}" y="112" width="18" height="16"/><path class="g-zeiger" d="M${x+49} 104v32"/><text class="g-mitte" x="${x+28}" y="154">L1</text><path class="g-flamme" d="M${x+28} ${62-h}l9 ${h+10}h-18z"/><text class="g-fett" x="${x+28}" y="${96}">${i}. Turbo</text></g>`;
  return `<svg viewBox="0 0 320 190" role="img" aria-label="Rutschen: R1 halten und lenken. Dreimal steigt die Anzeige von Grün nach Rot, jedes Mal im Rot L1 drücken. Danach loslassen."><path class="g-halt" d="M10 168h270"/><circle class="g-halt" cx="10" cy="168" r="4"/><text x="10" y="186">R1 halten und lenken</text><text x="234" y="186">loslassen</text><path class="g-pfeil" d="M276 161l8 7-8 7"/>
  ${b(24,12,1)}${b(118,26,2)}${b(212,42,3)}</svg>`};
 const schwere=[
  ['Looping','M8 84h30c26 0 44-14 44-36S68 14 52 14 26 28 26 48s16 36 44 36h32','M46 20h12v7H46z','Tiny Temple, Thunder Struck, Electron Avenue'],
  ['Wand','M8 88h34c22 0 34-10 34-32V10','M62 28h7v13h-7z','Barin Ruins, Out of Time, Assembly Lane, Android Alley'],
  ['Außen auf der Röhre','M24 50a31 31 0 1 0 62 0 31 31 0 1 0-62 0','M49 8h12v8H49z','Deep Sea Driving'],
  ['Innen in der Röhre','M14 50a41 41 0 1 0 82 0 41 41 0 1 0-82 0','M49 14h12v8H49z','Hyper Spaceway']
 ].map(([n,d,k,t])=>`<li><svg viewBox="0 0 110 100" aria-hidden="true"><path class="g-band" d="${d}"/><path class="g-kart" d="${k}"/></svg><div><b>${n}</b><span>${t}</span></div></li>`).join('');
 const kristall=()=>`<svg viewBox="0 0 220 60" aria-hidden="true">${Array.from({length:20},(_,i)=>`<path class="g-kristall" d="M${14+(i%10)*21} ${i<10?6:34}l7 9-7 13-7-13z"/>`).join('')}</svg>`;
 const edelstein=()=>'<svg viewBox="0 0 60 60" aria-hidden="true"><path class="e1" d="M30 4l24 18-24 34L6 22z"/><path class="e2" d="M30 4l11 18-11 34-11-34z"/><path class="e3" d="M6 22h48L30 4z"/></svg>';
 return{buchstaben,kisten,planet,ablauf,rutschen,schwere,kristall,edelstein};
})();
