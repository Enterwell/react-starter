import { Metadata } from 'next';

import PokemonDetailsView from '@/views/PokemonDetailsView/PokemonDetailsView';
import { getPokemons } from '@/repositories/PokemonsRepository';

// Static hosts need a file for every ID, including noncontiguous alternate forms.
export async function generateStaticParams() {
  if (process.env.STATIC_EXPORT !== 'true') {
    return [];
  }

  const { results } = await getPokemons({ limit: 100000 });
  return results.map(({ id }) => ({ pokemonId: String(id) }));
}

/**
 * Pokemon details page metadata.
 */
export const metadata: Metadata = {
  title: 'Pokemon details'
};

/**
 * Function representing the PokemonDetailsPage component.
 *
 * @returns PokemonDetailsPage component
 */
export default function PokemonDetailsPage() {
  return <PokemonDetailsView />;
}
