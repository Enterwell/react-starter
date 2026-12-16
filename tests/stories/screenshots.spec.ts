import { readFileSync } from 'node:fs';

import { test, expect } from '@playwright/test';

type StoryIndex = {
  entries: Record<string, { type: string; id: string }>;
};

const { entries } = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as StoryIndex;

for (const { id, type } of Object.values(entries)) {
  if (type !== 'story') continue;

  test(id, async ({ page }) => {
    await page.goto(`/iframe.html?id=${id}&viewMode=story`);
    await expect(page.locator('#storybook-root > :not(style)').first()).toBeAttached();
    await expect(page.locator('body')).toHaveClass(/sb-show-main/);
    await page.screenshot({
      path: `.stories-pending/${id}.png`,
      animations: 'disabled'
    });
  });
}
