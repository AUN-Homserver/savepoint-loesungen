// Baut den Katalog, den Savepoint abruft: je Lösung ein fertiges Paket (wie beim Hochladen) und katalog.json als Übersicht.
// Aufruf: npm run katalog -- <zielordner>
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { liesDateien, wurzel } from './dateien.ts';

const ziel = resolve(process.argv[2] ?? 'katalog');
rmSync(join(ziel, 'pakete'), { recursive: true, force: true });
mkdirSync(join(ziel, 'pakete'), { recursive: true });

const loesungen = readdirSync(wurzel)
  .sort()
  .map((id) => {
    const dateien = liesDateien(join(wurzel, id));
    const { titel, untertitel, plattform, farbe, grund, stationen } = JSON.parse(readFileSync(join(wurzel, id, 'savepoint.json'), 'utf8'));
    const pruefsumme = summe(dateien);
    // Prüfsumme im Namen: Eine neue Fassung ist eine neue Datei, Zwischenspeicher können nichts vermischen
    const paket = `pakete/${id}-${pruefsumme.slice(0, 16)}.json`;
    writeFileSync(join(ziel, paket), JSON.stringify({ dateien }));
    return { id, titel, untertitel, plattform, farbe, grund, stationen: stationen.length, pruefsumme, paket };
  });
writeFileSync(join(ziel, 'katalog.json'), JSON.stringify({ format: 1, loesungen }, null, 1) + '\n');
console.log(`${loesungen.length} Lösungen in ${ziel}`);

/** Genau wie „pruefePaket“ in Savepoint (src/server/paket.ts). Weicht es ab, lehnt Savepoint das Paket ab. */
function summe(dateien: Record<string, string>): string {
  const h = createHash('sha256');
  for (const pfad of Object.keys(dateien).sort()) {
    const inhalt = Buffer.from(dateien[pfad], 'base64');
    h.update(`${pfad}\0${inhalt.length}\0`).update(inhalt);
  }
  return h.digest('hex');
}
