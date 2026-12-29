// Ergänzt savepoint.json einer Lösung um die Stationsliste (aus daten.js), erzeugt die Titelbilder fürs Regal und den
// Suchtext (suche.json).
// Aufruf: npm run paket -- <id>
// Führt daten.js und die Seite aus, also nur für eigene Lösungen verwenden.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { chromium } from '@playwright/test';
import { wurzel } from './dateien.ts';

const id = process.argv[2];
if (!id) throw new Error('Aufruf: npm run paket -- <id>');
const ordner = join(wurzel, id);
const lies = (datei: string) => readFileSync(join(ordner, datei), 'utf8');

const stationen = vm.runInNewContext(
  `${lies('daten.js')}\n;JSON.stringify((typeof ORTE!=='undefined'?ORTE:LEVEL).map(o=>({id:o.id,name:o.n})))`,
);

const svg = lies('index.html').match(/<svg id="held"[\s\S]*?<\/svg>/)?.[0];
if (!svg) throw new Error('Kein Titelbild (svg#held) in index.html');
// Derselbe Ausschnitt, den die Seite auf dem Handy zeigt
const hoch = lies('seite.js').match(/innerWidth<800\?'([\d .-]+)'/)?.[1];
if (!hoch) throw new Error('Kein Handy-Ausschnitt in seite.js');
if (/fonts\.(googleapis|gstatic)\.com/.test(lies('index.html') + lies('stil.css'))) {
  throw new Error('Schriften kommen noch von Google. Nach schriften/ legen, die Seite soll ohne Internet laufen');
}
const eigenstaendig = svg.replace('<svg id="held"', '<svg xmlns="http://www.w3.org/2000/svg"');
const angaben = JSON.parse(lies('savepoint.json'));
const { suche, grund, titelschrift, titelmass } = await liesSeite(JSON.parse(stationen).map((s: { id: string }) => s.id), String(angaben.titel));
const schrift = findeSchrift(titelschrift);
if (!grund) console.warn(`${id}: <nav> hat keine dunkle Hintergrundfarbe, das Regal nimmt seine eigene`);
if (!schrift) console.warn(`${id}: Schrift der <h1> liegt nicht in schriften/, das Regal nimmt seine eigene`);
const beschreibung = { ...angaben, grund, schrift, titelmass: schrift && titelmass, stationen: JSON.parse(stationen) };

// Erst schreiben, wenn alles stimmt: Ein Fehler lässt die Lösung, wie sie war
const erzeugt = {
  'savepoint.json': JSON.stringify(beschreibung, null, 2) + '\n',
  'titelbild.svg': eigenstaendig,
  'titelbild-hoch.svg': eigenstaendig.replace(/viewBox="[^"]*"/, `viewBox="${hoch}"`),
  'suche.json': JSON.stringify(suche, null, 1) + '\n',
};
if (!/^#[0-9a-f]{6}$/i.test(angaben.farbe) || !angaben.titel) throw new Error('savepoint.json braucht „titel“ und „farbe“ (#rrggbb)');
for (const [d, t] of Object.entries(erzeugt)) writeFileSync(join(ordner, d), t);
console.log(`${id}: ${beschreibung.stationen.length} Stationen, Titelbilder und Suchtext geschrieben`);

/** Schriftdatei zur Titelschrift, bei mehreren Schnitten die mit dem nächstliegenden */
function findeSchrift({ familie, staerke }: { familie: string; staerke: number }): string | undefined {
  if (!existsSync(join(ordner, 'schriften/schriften.css'))) return;
  const schnitte = [...lies('schriften/schriften.css').matchAll(/@font-face\s*\{([^}]*)\}/g)].flatMap(([, regel]) => {
    const name = /font-family:\s*['"]?([^'";]+)/.exec(regel)?.[1].trim();
    const datei = /url\(['"]?(?:\.\/)?([^'")]+\.woff2)/.exec(regel)?.[1];
    return name === familie && datei ? [{ datei, abstand: Math.abs(Number(/font-weight:\s*(\d+)/.exec(regel)?.[1] ?? 400) - staerke) }] : [];
  });
  const beste = schnitte.sort((a, b) => a.abstand - b.abstand)[0];
  return beste && `schriften/${beste.datei}`;
}

/**
 * Liest den Text so, wie er auf der Seite steht: je Station ein Eintrag, dazu die Abschnitte drumherum (Bosse, Listen …).
 * Dazu Titelschrift und Grundfarbe, damit die Lösung im Regal aussieht wie sie selbst.
 */
async function liesSeite(stationen: string[], name: string) {
  const browser = await chromium.launch();
  try {
    const seite = await browser.newPage();
    await seite.goto(pathToFileURL(join(ordner, 'index.html')).href);
    return await seite.evaluate(async ([ids, name]) => {
      for (const i of ids) {
        const elemente = document.querySelectorAll(`[id="${i}"]`).length;
        const haken = document.querySelectorAll(`[data-k="o:${i}"]`).length;
        if (elemente !== 1 || haken !== 1) throw new Error(`Station „${i}“: ${elemente} Elemente mit dieser id und ${haken} Haken, erwartet ist je eins`);
      }
      const titel = getComputedStyle(document.querySelector('h1') ?? document.body);
      const titelschrift = { familie: titel.fontFamily.split(',')[0].replace(/['"]/g, '').trim(), staerke: Number(titel.fontWeight) };
      // Schmale Schriften wirken bei gleicher Buchstabenhöhe klein: Das längste Wort des Titels soll etwa gleich breit werden
      const probe = document.createElement('div');
      probe.style.cssText = `position:absolute;width:min-content;font:${titel.fontWeight} 100px ${titel.fontFamily};font-size-adjust:cap-height .66`;
      probe.textContent = name;
      document.body.append(probe);
      await document.fonts.ready;
      const titelmass = Math.round(Math.min(1.5, Math.max(1, 300 / probe.offsetWidth)) * 100) / 100;
      probe.remove();
      let grund: string | undefined;
      for (let e = document.querySelector('nav') as Element | null; e && !grund; e = e.parentElement) {
        const [r, g, b, a = 1] = (getComputedStyle(e).backgroundColor.match(/[\d.]+/g) ?? []).map(Number);
        if (a < 1) continue; // durchsichtig, die Farbe kommt von weiter außen
        // Darauf steht im Regal helle Schrift
        if (0.2126 * r + 0.7152 * g + 0.0722 * b > 60) break;
        grund = '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('');
      }
      const glatt = (t = '') => t.replace(/\s+/g, ' ').trim();
      // Haken „Erledigt“ und Bedienelemente wären bei jeder Suche nur Beifang
      for (const e of document.querySelectorAll('[data-k^="o:"]')) e.closest('label')?.remove();
      // Eingeklapptes gehört dazu (Legaia: Teleporter-Wege)
      for (const e of document.querySelectorAll('details')) e.open = true;
      const abschnitte = [...document.querySelectorAll<HTMLElement>('section[id]')].filter(
        (s) => !['suchb', 'quellen'].includes(s.id) && !ids.some((i) => s.querySelector(`[id="${i}"]`)),
      );
      const suche = [...ids.map((i) => document.getElementById(i)!), ...abschnitte].map((e) => {
        const kopf = e.querySelector<HTMLElement>('h2, h3');
        const titel = glatt(kopf?.firstChild?.textContent || kopf?.innerText).replace(/:$/, ''); // „Sammelliste: 0 von 18“
        return { anker: e.id, titel, text: glatt(e.innerText) };
      });
      return { suche, grund, titelschrift, titelmass };
    }, [stationen, name] as const);
  } finally {
    await browser.close();
  }
}
