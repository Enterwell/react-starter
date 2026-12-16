import { test, expect } from '@playwright/test';

test.describe('Loading container', () => {
  test('No loading indicator by default', async ({ mount }) => {
    const component = await mount('LoadingContainer', { children: 'Content inside loading container' });

    await expect(component).toHaveText('Content inside loading container');
  });

  test('Loading indicator when the "isLoading" flag is true', async ({ mount }) => {
    const component = await mount('LoadingContainer', { isLoading: true, children: 'Content inside loading container' });

    await expect(component).toBeEmpty();

    await expect(component.getByRole('progressbar')).toBeVisible();
  });
});
