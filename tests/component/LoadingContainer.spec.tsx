import { test, expect } from '@playwright/test';

/**
 * Loading container component tests.
 */
test.describe('Loading container', () => {
  /**
   * Testing that the loading indicator is not shown when using the component
   * without passing any props.
   */
  test('No loading indicator by default', async ({ mount }) => {
    const component = await mount('LoadingContainer', { children: 'Content inside loading container' });

    await expect(component).toHaveText('Content inside loading container');
  });

  /**
   * Testing that the loading indicator is show when passing 'true' to 'isLoading' prop.
   */
  test('Loading indicator when the "isLoading" flag is true', async ({ mount }) => {
    const component = await mount('LoadingContainer', { isLoading: true, children: 'Content inside loading container' });

    await expect(component).toBeEmpty();

    await expect(component.locator('[role=progressbar]')).toBeVisible();
  });
});
