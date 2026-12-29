import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { liesDateien, wurzel } from '../scripts/dateien.ts';

/** Hier sind die Nummern feste Angaben aus den Daten (Dragoon: Nummer des Stardust), keine Zählung */
const FESTE_NUMMERN = ['dragoon'];

// Läuft gegen das veröffentlichte Savepoint: Was hier durchgeht, lässt sich auch einspielen und abhaken
for (const id of readdirSync(wurzel)) {
  test(`${id}: lässt sich einspielen, läuft ohne Internet und Fehler, jede Station hat ihren Haken`, async ({ page, request, baseURL }) => {
    const r = await request.put(`/api/loesungen/${id}`, { data: { dateien: liesDateien(join(wurzel, id)) } });
    expect(r.ok(), await r.text()).toBe(true);

    const fehler: string[] = [];
    page.on('pageerror', (e) => fehler.push(e.message));
    page.on('response', (a) => a.status() >= 400 && fehler.push(`${a.status()} ${a.url()}`));
    page.on('requestfailed', (a) => fehler.push(`${a.failure()?.errorText} ${a.url()}`));
    await page.route((u) => u.origin !== new URL(baseURL!).origin, (a) => {
      fehler.push(`Zugriff ins Internet: ${a.request().url()}`);
      return a.abort();
    });
    await page.goto(`/l/${id}/`);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'error').map((f) => f.family))).toEqual([]);

    expect(fehler).toEqual([]); // vor allem anderen: Ein Fehler im Skript erklärt, warum danach etwas fehlt
    const { stationen } = JSON.parse(readFileSync(join(wurzel, id, 'savepoint.json'), 'utf8')) as { stationen: { id: string; name: string }[] };
    const haken = await page.locator('[data-k^="o:"]').evaluateAll((l) => l.map((e) => (e as HTMLElement).dataset.k!.slice(2)));
    expect(haken, 'Stationsliste veraltet? npm run paket').toEqual(stationen.map((s) => s.id));
    for (const s of stationen) await expect(page.locator(`[id="${s.id}"]`)).toHaveCount(1);

    // Schlüssel hängen am gespeicherten Fortschritt. Durchnummerierte verrutschen, sobald etwas dazukommt
    const nummeriert = await page.locator('[data-k]').evaluateAll((l) => l.map((e) => (e as HTMLElement).dataset.k!).filter((k) => /^s:\d+$/.test(k)));
    if (!FESTE_NUMMERN.includes(id)) expect(nummeriert).toEqual([]);

    const suchtext = JSON.parse(readFileSync(join(wurzel, id, 'suche.json'), 'utf8')) as { anker: string; text: string }[];
    const seite = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('[id]')].map((e) => [e.id, e.textContent!.replace(/\s+/g, '').toLowerCase()])));
    for (const { anker, text } of suchtext) {
      expect(seite[anker]?.replace('erledigt', ''), `Suchtext von „${anker}“ veraltet? npm run paket`).toContain(text.replace(/\s+/g, '').toLowerCase().slice(-60));
    }

    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'seitliches Scrollen auf dem Handy').toBeLessThanOrEqual(0);
    expect(fehler).toEqual([]);
  });
}

