import { test, expect } from '@playwright/test';

test('shows a 404 for an unknown route', async ({ page }) => {
  await page.goto('/this/is/some/bad/url');

  await expect(page.getByRole('heading', { name: '404' })).toBeVisible();
  await expect(page).toHaveScreenshot(['404Page', '404page.png']);
});
