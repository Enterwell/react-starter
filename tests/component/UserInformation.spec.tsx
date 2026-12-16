import { test, expect } from '@playwright/test';

test.describe('User information', () => {
  test('shows the name field and default greeting', async ({ mount }) => {
    const component = await mount('UserInformation');

    await expect(component.getByRole('textbox', { name: 'Name' })).toBeVisible();
    await expect(component).toContainText('Hi John Doe!');
  });

  test('restores a saved name', async ({ mount, page }) => {
    await page.addInitScript(() => localStorage.setItem('user', JSON.stringify({ name: 'Matej' })));
    const component = await mount('UserInformation');

    await expect(component).toContainText('Hi Matej!');
  });

  test('falls back to the default greeting for invalid user data', async ({ mount, page }) => {
    await page.addInitScript(() => localStorage.setItem('user', JSON.stringify({ name: 123 })));
    const component = await mount('UserInformation');

    await expect(component).toContainText('Hi John Doe!');
  });

  test('updates the greeting and saves the name when Enter is pressed', async ({ mount, page }) => {
    const component = await mount('UserInformation');
    const input = component.getByRole('textbox', { name: 'Name' });

    await input.fill('Custom Name');
    await input.press('Enter');

    await expect(input).toHaveValue('');
    await expect(component).toContainText('Hi Custom Name!');
    await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('user') ?? 'null')))
      .toMatchObject({ name: 'Custom Name' });
  });
});
