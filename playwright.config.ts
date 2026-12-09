import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:8787';
const localEnv = {
  ASTRO_TELEMETRY_DISABLED: '1',
  WRANGLER_SEND_METRICS: 'false',
};

export default defineConfig({
  testDir: './tests',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHROME === '1' ? 'chrome' : undefined,
    trace: 'retain-on-failure',
  },
  webServer: [
    {
      command: 'npm run preview -- --port 8787',
      url: baseURL,
      env: localEnv,
      timeout: 60_000,
    },
    {
      command: 'npm run build -- --outDir ./review/release-dist && npm run preview -- --assets ./review/release-dist --port 8788',
      url: 'http://127.0.0.1:8788',
      env: { ...localEnv, PUBLIC_SITE_RELEASE: 'true' },
      timeout: 60_000,
    },
    ...(process.env.REVIEW_BASELINE === '1' ? [{
      command: 'npm run preview -- --assets ./review/baseline-dist --port 8789',
      url: 'http://127.0.0.1:8789',
      env: localEnv,
      timeout: 60_000,
    }] : []),
  ],
});
