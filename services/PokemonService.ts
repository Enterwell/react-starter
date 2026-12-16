import { fetchApi } from './HttpService';

type PokemonList = {
  count: number;
  results: { name: string; url: string }[];
};

export type Pokemon = {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  abilities: { ability: { name: string } }[];
};

export async function getPokemons({ offset, limit }: { offset?: number; limit: number }, signal?: AbortSignal) {
  const params = new URLSearchParams();
  if (offset !== undefined) params.set('offset', String(offset));
  params.set('limit', String(limit));

  const response = await fetchApi(`pokemon?${params}`, { signal });
  return response.json() as Promise<PokemonList>;
}

export async function getPokemon(id: string, signal: AbortSignal) {
  const response = await fetchApi(`pokemon/${encodeURIComponent(id)}`, { signal });
  return response.json() as Promise<Pokemon>;
}

// PokéAPI list entries link to the resource instead of including its ID.
export function getPokemonId(url: string) {
  const [path] = url.split(/[?#]/);
  const id = path.split('/').filter(Boolean).at(-1);
  if (!id || !/^\d+$/.test(id)) {
    throw new Error('Expected a numeric Pokémon ID in the resource URL');
  }
  return id;
}

export function getPokemonImage(id: string | number) {
  return `https://assets.pokemon.com/assets/cms2/img/pokedex/full/${String(id).padStart(3, '0')}.png`;
}
