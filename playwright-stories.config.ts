import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:6007';

export default defineConfig({
  testDir: './tests/stories',
  snapshotPathTemplate: '.stories-approved/{arg}{ext}',
  updateSnapshots: 'none',
  use: { baseURL },
  webServer: {
    command: 'pnpm exec vite preview --outDir storybook-static --host 127.0.0.1 --port 6007 --strictPort',
    url: baseURL
  }
});
