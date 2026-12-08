import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:8787';

export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHROME === '1' ? 'chrome' : undefined,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run preview -- --port 8787',
    url: baseURL,
    env: { WRANGLER_SEND_METRICS: 'false' },
    timeout: 60_000,
  },
});
