import { defineConfig, devices } from '@playwright/test';

const PORT = process.env.TEST_PORT || 3000;
const baseURL = `http://127.0.0.1:${PORT}`;

export default defineConfig({
  retries: 2,
  testDir: './tests/integration',
  snapshotPathTemplate: '.playwright-approved/{arg}-{projectName}{ext}',
  updateSnapshots: 'none',
  timeout: 30 * 1000,
  fullyParallel: true,
  expect: {
    timeout: 5 * 1000
  },
  use: {
    baseURL,
    headless: true,
    actionTimeout: 5 * 1000
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        // History from other tests can change link colors in Firefox screenshots.
        launchOptions: { firefoxUserPrefs: { 'layout.css.visited_links_enabled': false } }
      }
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] }
    }
  ],
  webServer: {
    command: `pnpm dev --hostname 127.0.0.1 --port ${PORT}`,
    env: { PLAYWRIGHT_TEST: '1', NEXT_PUBLIC_API_MOCKING: 'false', NEXT_PUBLIC_SENTRY_DSN: '' },
    url: baseURL,
    timeout: 120 * 1000
  }
});
