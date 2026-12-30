import { defineConfig } from '@playwright/test';

// Feste Version, damit jede Prüfung wiederholbar ist. Neue Versionen trägt Renovate hier per Pull Request ein (renovate.json)
const SAVEPOINT = 'ghcr.io/aun-homserver/savepoint:v0.3.0';
const url = 'http://127.0.0.1:8470';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  use: { baseURL: url, locale: 'de-DE', serviceWorkers: 'block' },
  webServer: {
    command: `docker run --rm --init -p 127.0.0.1:8470:8430 ${SAVEPOINT}`,
    url: `${url}/gesund`,
    timeout: 120_000,
    gracefulShutdown: { signal: 'SIGTERM', timeout: 5000 },
  },
});
