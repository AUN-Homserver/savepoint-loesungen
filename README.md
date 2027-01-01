# Savepoint-Lösungen

Deutsche Komplettlösungen für das Spieleregal Savepoint. Jede hat ihr eigenes Design und läuft ohne Internet im Browser.

| Spiel | Ordner |
|---|---|
| Baphomets Fluch: Der schlafende Drache | `bf3` |
| Crash Bandicoot | `crash1` |
| Crash Bandicoot 2: Cortex Strikes Back | `crash2` |
| Crash Bandicoot 3: Warped | `crash3` |
| Crash Team Racing | `ctr` |
| Crash Bash | `crashbash` |
| Crash Bandicoot: Der Zorn des Cortex | `crashwoc` |
| Crash Nitro Kart | `crashnk` |
| Crash Twinsanity | `crashtwin` |
| Crash Tag Team Racing | `crashttr` |
| Crash of the Titans | `crashtitans` |
| Crash: Mind over Mutant | `crashmom` |
| Final Fantasy IV (Anthology) | `ff4` |
| Final Fantasy V (Anthology) | `ff5` |
| Final Fantasy IX | `ff9` |
| Grandia 2 | `grandia2` |
| Kingdom Hearts | `kh1` |
| Legend of Legaia | `legaia` |
| The Legend of Dragoon | `dragoon` |
| MediEvil | `medievil` |
| Red Dead Redemption 2 | `rdr2` |
| The Legend of Spyro: A New Beginning | `spyro-anb` |
| The Wolf Among Us | `wolfamongus` |

## Ins eigene Regal holen

Savepoint zeigt im Regal unter „Sammlung“, welche Lösungen neu sind oder sich geändert haben. Übernommen wird nur, was du anklickst.
Dein Fortschritt bleibt auf deinem Server und kommt nie hierher.

Fehlt „Sammlung“ im Regal, ist dein Savepoint älter: am besten aktualisieren. Von Hand geht es auch, dafür das Repo herunterladen und
unter „Lösungen verwalten“ den Ordner `loesungen/<id>` auswählen.

## Eine Lösung beitragen

1. Im Regal „Neue Lösung erstellen“ öffnen, das Spiel eintragen und den Prompt in Claude einfügen. Er beschreibt den Aufbau, den das
   Regal braucht.
2. Die Dateien nach `loesungen/<id>/` legen (`index.html`, `daten.js`, `grafik.js`, `seite.js`, `stil.css`). Schriften gehören mit ihrer
   Lizenz nach `schriften/`, nicht von Google laden.
3. Dort `savepoint.json` anlegen: `{ "titel": "…", "untertitel": "…", "plattform": "PlayStation", "farbe": "#ffd23f" }`
4. `npm run paket -- <id>` ergänzt Stationsliste, Titelbilder und Suchtext. Nach jeder Änderung erneut ausführen.
5. Pull Request öffnen. GitHub spielt jede Lösung in ein echtes Savepoint ein und prüft sie. Nach dem Merge steht sie im Katalog.

```bash
npm ci
npx playwright install chromium   # einmalig
npm run paket -- ff5
npm test                          # braucht Docker
```

Braucht Node 26.

**Vor dem Merge den Code ansehen.** Eine Lösung ist JavaScript und darf im Regal alles, was Savepoint selbst darf.

**Schlüssel nie ändern.** Am `id` einer Station und an den Schlüsseln der Haken (`o:…`, `s:…`) hängt der gespeicherte Fortschritt aller,
die die Lösung nutzen.

## Technisch

Nach jedem Merge baut GitHub den Branch `katalog`: `katalog.json` mit Titel und Prüfsumme jeder Lösung und je ein Paket unter `pakete/`.
Savepoint liest nur diesen Branch und lehnt Pakete ab, deren Prüfsumme nicht stimmt.

Geprüft wird gegen eine feste Version von Savepoint (`playwright.config.ts`). Erscheint eine neue, öffnet Renovate einen Pull Request, und
alle Lösungen laufen dort gegen sie. Ist die Prüfung grün, wird er übernommen, sonst bleibt er offen und die alte Version gilt weiter.

## Rechtliches

Private Fan-Lösungen, aus den jeweils genannten Quellen zusammengestellt und in eigenen Worten geschrieben. Alle Zeichnungen sind eigene
Schemata, keine Spielgrafiken. Die Spielnamen sind Marken ihrer Inhaber, die mit diesem Projekt nichts zu tun haben. Die Schriften stehen
unter der SIL Open Font License, der Text liegt jeweils daneben.
