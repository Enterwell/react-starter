import { test, expect } from '@playwright/test';

test.describe('Team modal', () => {
  test('opens with the supplied team and closes with the Close button', async ({ mount, page }) => {
    const members = ['Pikachu', 'Eevee'];
    const component = await mount('TeamModal', { members });
    // Material UI renders the dialog in a portal outside the mounted component.
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeHidden();

    await component.getByRole('button', { name: 'View team' }).click();
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleName('Pokémon team');
    await expect(dialog.getByRole('listitem')).toHaveText(members);

    await dialog.getByRole('button', { name: 'Close' }).click();
    await expect(dialog).toBeHidden();
  });

  test('Escape closes the dialog and restores keyboard focus', async ({ mount, page }) => {
    const component = await mount('TeamModal');
    const trigger = component.getByRole('button', { name: 'View team' });
    await trigger.press('Enter');
    await expect(page.getByRole('dialog')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect(trigger).toBeFocused();
  });
});
