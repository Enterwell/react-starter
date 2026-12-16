import { test, expect } from '@playwright/test';

test.describe('Theme switcher', () => {
  test('defaults to light mode', async ({ mount }) => {
    const component = await mount('ThemeSwitcher');

    await expect(component.getByRole('button', { name: 'Dark mode toggle button', pressed: false })).toBeVisible();
  });

  for (const isDarkMode of [false, true]) {
    test(`reflects ${isDarkMode ? 'dark' : 'light'} mode in the toggle state`, async ({ mount }) => {
      const component = await mount('ThemeSwitcher', { isDarkMode });

      await expect(component.getByRole('button', { name: 'Dark mode toggle button', pressed: isDarkMode })).toBeVisible();
    });
  }
});
