import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

export const wurzel = resolve(import.meta.dirname, '../loesungen');

/** Alle Dateien der Lösung als Base64, ohne versteckte. Was erlaubt ist, prüft Savepoint beim Übernehmen */
export function liesDateien(ordner: string): Record<string, string> {
  const dateien: Record<string, string> = {};
  for (const e of readdirSync(ordner, { withFileTypes: true, recursive: true })) {
    if (!e.isFile()) continue;
    const pfad = relative(ordner, join(e.parentPath, e.name)).split(sep);
    if (pfad.some((t) => t.startsWith('.'))) continue;
    dateien[pfad.join('/')] = readFileSync(join(e.parentPath, e.name), 'base64');
  }
  return dateien;
}
