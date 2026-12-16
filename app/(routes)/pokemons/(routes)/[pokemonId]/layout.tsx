import type { Metadata } from 'next';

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

export default function PokemonDetailsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
