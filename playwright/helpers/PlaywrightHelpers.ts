import type { Page } from '@playwright/test';

import secondPage from '@/playwright/mockedData/pokemonsOffset10Limit10.json';
import firstPage from '@/playwright/mockedData/pokemonsOffset0Limit10.json';
import details from '@/playwright/mockedData/pokemonId1.json';

// Install routes for both sides of navigation before the first page loads.
export async function mockPokemonApi(page: Page) {
  // Keep the visual tests independent of the Pokémon image CDN.
  await page.route('https://assets.pokemon.com/assets/cms2/img/pokedex/full/*.png', route =>
    route.fulfill({ path: 'public/icons/logo.svg', contentType: 'image/svg+xml' }));
  await page.route('**/pokemon?offset=0&limit=10', route => route.fulfill({ json: firstPage }));
  await page.route('**/pokemon?offset=10&limit=10', route => route.fulfill({ json: secondPage }));
  await page.route('**/pokemon/1', route => route.fulfill({ json: details }));
}
