import { test, expect } from '@playwright/test';

test.describe('Team list', () => {
  test('shows an empty state without members', async ({ mount }) => {
    const component = await mount('TeamList');

    await expect(component.getByText('Your team is empty.')).toBeVisible();
    await expect(component.getByRole('list')).toHaveCount(0);
  });

  test('renders members in order and replaces them when the team changes', async ({ mount }) => {
    const component = await mount('TeamList', { members: ['Squirtle', 'Bulbasaur'] });
    const list = component.getByRole('list', { name: 'Team members' });
    await expect(list.getByRole('listitem')).toHaveText(['Squirtle', 'Bulbasaur']);

    await component.update({ members: ['Charmander'] });
    await expect(list.getByRole('listitem')).toHaveText(['Charmander']);
  });
});
