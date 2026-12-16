// General imports
import { test, expect } from '@playwright/test';

import { screenshot, mockPokemonApi } from '@/playwright/helpers/PlaywrightHelpers';

/**
 * Before each.
 */
test.beforeEach(async ({ page }) => {
  await mockPokemonApi(page);
  await page.goto('/pokemons');

  await expect(page.getByTestId('pokemon-item')).toHaveCount(10);
});

/**
 * Pokemons page tests.
 */
test.describe('Pokemons page', () => {
  test('keeps error notifications full size and closes gaps after dismissal', async ({ page }) => {
    await page.route('**/pokemon?offset=10&limit=10', (route) => route.fulfill({ status: 500 }));

    const notifications = page.locator('[data-sonner-toast]');
    for (let count = 1; count <= 3; count++) {
      const name = count === 1 ? 'Go to next page' : 'Retry';
      await page.getByRole('button', { name }).click();
      await expect(notifications).toHaveCount(count);
    }

    // Check the stack before hovering, since hovering also expands a collapsed stack.
    const readStack = () => notifications.evaluateAll((items) => items.map((item, index) => {
      const style = getComputedStyle(item);
      const bounds = item.getBoundingClientRect();
      return {
        fullSize: bounds.width === parseFloat(style.width),
        filter: style.filter,
        opacity: style.opacity,
        gap: index === 0 ? 0 : Math.round(items[index - 1].getBoundingClientRect().top - bounds.bottom)
      };
    }));

    const bottom = { fullSize: true, filter: 'none', opacity: '1', gap: 0 };
    const gap = await notifications.first().evaluate((item) => parseFloat(getComputedStyle(item).getPropertyValue('--gap')));
    const above = { ...bottom, gap };
    await expect.poll(readStack).toEqual([bottom, above, above]);

    await notifications.nth(1).click();
    await page.mouse.move(0, 0);
    await expect.poll(readStack).toEqual([bottom, above]);

    await notifications.first().getByRole('button').press('Enter');
    await expect(notifications).toHaveCount(1);
  });

  /**
   * Testing that the page has list of 10 pokemons and that the first one is correct.
   */
  test('shows the Pokemons data', async ({ page, browserName }) => {
    await expect(page.getByTestId('pokemon-item'))
      .toHaveCount(10);

    await expect(page.getByTestId('pokemon-item').first())
      .toContainText('bulbasaur');

    await screenshot(page, browserName, __filename, 'pokemonList');
  });

  /**
   * Testing that the page contains working pagination with which we can change pages.
   */
  test('has working pagination', async ({ page, browserName }) => {
    await page.locator('[class*="MuiPaginationItem-previousNext"]')
      .last()
      .click();

    await expect(page.getByTestId('pokemon-item'))
      .toHaveCount(9);

    await expect(page).toHaveURL('/pokemons?page=2');
    await screenshot(page, browserName, __filename, 'pokemon-list-second-page');

    await expect(page.getByTestId('pokemon-item').nth(1))
      .toContainText('butterfree');

    await page.locator('[class*="MuiPaginationItem-previousNext"]')
      .first()
      .click();

    await expect(page.getByTestId('pokemon-item'))
      .toHaveCount(10);

    await expect(page).toHaveURL('/pokemons');
    await expect(page.getByTestId('pokemon-item').nth(1))
      .toContainText('ivysaur');
  });

  test('restores pages from history and reloads a shared URL', async ({ page }) => {
    const firstItem = page.getByTestId('pokemon-item').first();
    await page.getByRole('button', { name: 'Go to next page' }).click();
    await expect(page).toHaveURL('/pokemons?page=2');
    await expect(firstItem).toHaveText('metapod');

    await page.goBack();
    await expect(page).toHaveURL('/pokemons');
    await expect(firstItem).toHaveText('bulbasaur');

    await page.goForward();
    await expect(page).toHaveURL('/pokemons?page=2');
    await page.reload();
    await expect(firstItem).toHaveText('metapod');
  });

  test('keeps the selected page when returning from details and reuses the cached list', async ({ page }) => {
    await page.route('**/pokemon/11', route => route.fulfill({ json: { id: 11, name: 'metapod' } }));
    await page.getByRole('button', { name: 'Go to next page' }).click();
    const firstItem = page.getByTestId('pokemon-item').first();
    await expect(firstItem).toHaveText('metapod');
    await firstItem.click();
    await expect(page).toHaveURL('/pokemons/11?page=2');
    await expect(page.getByTestId('pokemon-name')).toHaveText('metapod');

    const requests: string[] = [];
    page.on('request', request => {
      if (request.url().includes('pokemon?offset=')) requests.push(request.url());
    });
    await page.getByTestId('pokemon-link').click();
    await expect(page).toHaveURL('/pokemons?page=2');
    await expect(firstItem).toHaveText('metapod');
    expect(requests).toEqual([]);
  });

  test('falls back to the first page for invalid page numbers', async ({ page }) => {
    await page.goto('/pokemons?page=-2');
    await expect(page.getByTestId('pokemon-item').first()).toHaveText('bulbasaur');
  });

  test('lets users recover from a shared URL beyond the last page', async ({ page }) => {
    await page.route('**/pokemon?offset=20&limit=10', route => route.fulfill({ json: { count: 19, results: [] } }));
    await page.goto('/pokemons?page=3');
    await page.getByRole('button', { name: 'Go to first page' }).click();
    await expect(page).toHaveURL('/pokemons');
    await expect(page.getByTestId('pokemon-item').first()).toHaveText('bulbasaur');
  });

  /**
   * Testing that clicking on first pokemon from the page's list opens the
   * correct pokemon details page.
   */
  test('correctly opens Pokemon\'s details', async ({ page }) => {
    await page.getByTestId('pokemon-item')
      .first()
      .click();

    await expect(page).toHaveURL('/pokemons/1');
    await expect(page).toHaveTitle('Pokemon details - development');
  });
});
