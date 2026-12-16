import type { Metadata } from 'next';

import { getPokemonId, getPokemons } from '@/services/PokemonService';

// Static hosts need a file for every ID, including noncontiguous alternate forms.
export async function generateStaticParams() {
  if (process.env.STATIC_EXPORT !== 'true') {
    return [];
  }

  const { results } = await getPokemons({ limit: 100000 });
  return results.map(({ url }) => ({ pokemonId: getPokemonId(url) }));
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
