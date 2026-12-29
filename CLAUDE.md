# CLAUDE.md – Savepoint-Lösungen

Quelle aller Komplettlösungen für Savepoint. **Das Repo ist öffentlich:** keine privaten Adressen, Zugänge oder Server-Namen, auch nicht in
Commits. Zuerst die [README.md](README.md) lesen.

- Deutsch, auch Bezeichner und Commits. Bezeichner ohne Umlaute.
- Jede Lösung behält ihr eigenes Design. Keine gemeinsame Vorlage, keine gemeinsamen Dateien.
- Schlüssel der Haken (`o:<id>`, `s:…`, `a:…`, `k:…`, `f:…`) nie ändern, daran hängt gespeicherter Fortschritt auf fremden Servern.
- `stationen`, `grund`, `schrift`, `titelmass` in `savepoint.json`, `suche.json` und die Titelbilder erzeugt `npm run paket -- <id>`, nie
  von Hand ändern. Das Skript führt den Code der Lösung aus.
- Fremde Beiträge vor dem Ausführen und Mergen lesen: kein Netzwerkzugriff, kein Aufruf von `/api/…`, nichts Verschleiertes.
- `scripts/katalog.ts` muss dieselbe Prüfsumme bilden wie `src/server/paket.ts` in Savepoint, und Savepoint kennt nur `format: 1`.
- Der Branch `katalog` ist erzeugt, nie von Hand ändern.
- Ein Thema = ein Branch (`feature/…`, `fix/…`), dann PR gegen `main`, Merge-Commit nach grüner Prüfung, Branch löschen.
