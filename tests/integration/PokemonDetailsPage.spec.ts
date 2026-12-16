import { test, expect } from '@playwright/test';

import { mockPokemonApi } from '@/playwright/helpers/PlaywrightHelpers';

test.beforeEach(async ({ page }) => {
  await mockPokemonApi(page);
  await page.goto('/pokemons/1');

  await expect(page.getByTestId('pokemon-name')).toBeVisible();
});

test.describe('Pokemon details page', () => {
  test('shows the Pokemon\'s details data', async ({ page }) => {
    await expect(page.getByTestId('pokemon-name')).toContainText('bulbasaur');
    await expect(page.getByRole('img', { name: 'bulbasaur' })).toHaveAttribute('src', /\/001\.png$/);

    await expect(page).toHaveScreenshot(['PokemonDetailsPage', 'pokemonDetails.png']);
  });

  test('has working link to Pokemons page', async ({ page }) => {
    await page.getByRole('link', { name: 'Go back' }).click();

    await expect(page).toHaveURL('/pokemons');
    await expect(page).toHaveTitle('Pokemons - development');
  });

  test('updates question when name is changed', async ({ page }) => {
    await expect(page.getByTestId('user-name')).toContainText('John Doe');

    await expect(page.getByTestId('pokemon-user-name')).toContainText('John Doe');

    await page.getByRole('textbox', { name: 'Name' }).fill('Matej');
    await page.getByRole('textbox', { name: 'Name' }).press('Enter');

    await expect(page.getByRole('textbox', { name: 'Name' })).toHaveValue('');

    await expect(page.getByTestId('user-name')).toContainText('Matej');

    await expect(page.getByTestId('pokemon-user-name')).toContainText('Matej');

    await expect(page).toHaveScreenshot(['PokemonDetailsPage', 'pokemon-details-question-name-updated.png']);

    await page.reload();
    await expect(page.getByTestId('user-name')).toHaveText('Matej');
    await expect(page.getByTestId('pokemon-user-name')).toHaveText('Matej');
  });
});
