// General imports
import { test, expect } from '@playwright/test';

import { screenshot, mockPokemonApi } from '@/playwright/helpers/PlaywrightHelpers';

/**
 * Index page tests.
 */
test.describe('Index page', () => {
  /**
   * Testing that the index page has link to page with pokemons.
   */
  test('has link to pokemons page', async ({ page, browserName }) => {
    await mockPokemonApi(page);
    await page.goto('/');

    await screenshot(page, browserName, __filename, 'indexPage');

    // Click the link to pokemons page
    await page.getByTestId('pokemons-link')
      .click();

    // Expect the URL to contain pokemons
    await expect(page).toHaveURL('/pokemons');
  });
});

test('keeps the selected theme across reloads', async ({ page }) => {
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Dark mode toggle button' });

  await expect(toggle.getByTestId('LightModeIcon')).toBeVisible();
  await toggle.click();
  await expect(toggle.getByTestId('DarkModeIcon')).toBeVisible();

  await page.reload();
  await expect(toggle.getByTestId('DarkModeIcon')).toBeVisible();
});
