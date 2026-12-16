// General imports
import { test, expect } from '@playwright/test';

// Mocked data
import mockedSecondDataPage from '@/playwright/mockedData/pokemonsOffset10Limit10.json';
import mockedFirstDataPage from '@/playwright/mockedData/pokemonsOffset0Limit10.json';
import { screenshot } from '@/playwright/helpers/PlaywrightHelpers';

/**
 * Before each.
 */
test.beforeEach(async ({ page }) => {
  await page.route('**/pokemon?offset=0&limit=10', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    json: mockedFirstDataPage
  }));
  await page.route('**/pokemon?offset=10&limit=10', (route) => route.fulfill({
    status: 200,
    contentType: 'application/json',
    json: mockedSecondDataPage
  }));

  await page.goto('/pokemons');

  await page.waitForTimeout(3 * 1000);
});

/**
 * Pokemons page tests.
 */
test.describe('Pokemons page', () => {
  test('keeps error notifications full size and closes gaps after dismissal', async ({ page }) => {
    await page.route('**/pokemon?offset=10&limit=10', (route) => route.fulfill({ status: 500 }));

    const notifications = page.locator('[data-sonner-toast]');
    for (let count = 1; count <= 3; count++) {
      await page.getByRole('button', { name: 'Go to next page' }).click();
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

    await page.waitForTimeout(3 * 1000);

    await expect(page.getByTestId('pokemon-item'))
      .toHaveCount(9);

    await screenshot(page, browserName, __filename, 'pokemon-list-second-page');

    await expect(page.getByTestId('pokemon-item').nth(1))
      .toContainText('butterfree');

    await page.locator('[class*="MuiPaginationItem-previousNext"]')
      .first()
      .click();

    await expect(page.getByTestId('pokemon-item'))
      .toHaveCount(10);

    await expect(page.getByTestId('pokemon-item').nth(1))
      .toContainText('ivysaur');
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
  });
});
