import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:3100/playwright/index.html';

export default defineConfig({
  retries: 2,
  testDir: './tests/component',
  fullyParallel: true,
  use: { baseURL, serviceWorkers: 'block' },
  webServer: {
    command: 'pnpm exec vite --host 127.0.0.1 --port 3100 --strictPort',
    url: baseURL
  },
  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] }
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] }
    }
  ]
});
