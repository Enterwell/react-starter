import { test, expect } from '@playwright/test';

test.describe('Pagination', () => {
  test('shows a single page by default', async ({ mount }) => {
    const component = await mount('Pagination');

    await expect(component.getByRole('button')).toHaveCount(3);
    await expect(component.getByRole('button', { name: 'page 1' })).toHaveAttribute('aria-current', 'page');
    await expect(component.getByRole('button', { name: 'Go to previous page' })).toBeDisabled();
    await expect(component.getByRole('button', { name: 'Go to next page' })).toBeDisabled();
  });

  test('selects a page by number', async ({ mount }) => {
    const component = await mount('Pagination', { count: 2 });
    const first = component.getByRole('button', { name: /page 1$/ });
    const second = component.getByRole('button', { name: /page 2$/ });

    await expect(first).toHaveAttribute('aria-current', 'page');
    await expect(second).not.toHaveAttribute('aria-current', 'page');
    await second.click();
    await expect(first).not.toHaveAttribute('aria-current', 'page');
    await expect(second).toHaveAttribute('aria-current', 'page');
  });

  test('disables arrow buttons at the first and last pages', async ({ mount }) => {
    const component = await mount('Pagination', { count: 2 });
    const previous = component.getByRole('button', { name: 'Go to previous page' });
    const next = component.getByRole('button', { name: 'Go to next page' });

    await expect(previous).toBeDisabled();
    await expect(next).toBeEnabled();
    await next.click();
    await expect(component.getByRole('button', { name: 'page 2' })).toHaveAttribute('aria-current', 'page');
    await expect(previous).toBeEnabled();
    await expect(next).toBeDisabled();
    await previous.click();
    await expect(component.getByRole('button', { name: 'page 1' })).toHaveAttribute('aria-current', 'page');
  });
});
