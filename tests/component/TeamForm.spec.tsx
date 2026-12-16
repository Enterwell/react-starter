import { test, expect } from '@playwright/test';

test.describe('Team form', () => {
  test('adds members by button or Enter and clears the input', async ({ mount }) => {
    const component = await mount('TeamForm');
    const name = component.getByRole('textbox', { name: 'Pokémon name' });

    await name.fill('  Bulbasaur  ');
    await component.getByRole('button', { name: 'Add to team' }).click();
    await expect(name).toHaveValue('');

    await name.fill('Squirtle');
    await name.press('Enter');
    await expect(component.getByRole('listitem')).toHaveText(['Bulbasaur', 'Squirtle']);
  });

  test('rejects a blank name and accepts a correction', async ({ mount }) => {
    const component = await mount('TeamForm');
    const name = component.getByRole('textbox', { name: 'Pokémon name' });

    await name.fill('   ');
    await name.press('Enter');
    await expect(name).toHaveAccessibleDescription('Enter a Pokémon name.');
    await expect(component.getByRole('listitem')).toHaveCount(0);

    await name.fill('Charmander');
    await name.press('Enter');
    await expect(name).toHaveAccessibleDescription('');
    await expect(component.getByRole('listitem')).toHaveText(['Charmander']);
  });

  test('prevents duplicates regardless of capitalization', async ({ mount }) => {
    const component = await mount('TeamForm');
    const name = component.getByRole('textbox', { name: 'Pokémon name' });

    await name.fill('Pikachu');
    await name.press('Enter');
    await name.fill('pikachu');
    await name.press('Enter');

    await expect(name).toHaveAccessibleDescription('This Pokémon is already on your team.');
    await expect(component.getByRole('listitem')).toHaveText(['Pikachu']);
  });
});
