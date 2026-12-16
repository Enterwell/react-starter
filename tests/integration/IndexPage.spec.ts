import { test, expect } from '@playwright/test';

import { mockPokemonApi } from '@/playwright/helpers/PlaywrightHelpers';

test('links to the Pokémon list', async ({ page }) => {
  await mockPokemonApi(page);
  await page.goto('/');

  await expect(page).toHaveScreenshot(['IndexPage', 'indexPage.png']);
  await page.getByRole('link', { name: 'Pokemons page' }).click();
  await expect(page).toHaveURL('/pokemons');
});

test('recovers from a damaged theme and saves the new selection across reloads', async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem('isDarkMode')) localStorage.setItem('isDarkMode', '{broken');
  });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Dark mode toggle button' });

  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');

  await page.reload();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
});
