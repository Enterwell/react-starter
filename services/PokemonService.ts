import { http } from './HttpService';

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

export async function getPokemons(params: { offset?: number; limit: number }, signal?: AbortSignal) {
  const { data } = await http.get<PokemonList>('pokemon', { params, signal });
  return data;
}

export async function getPokemon(id: string, signal: AbortSignal) {
  const { data } = await http.get<Pokemon>(`pokemon/${encodeURIComponent(id)}`, { signal });
  return data;
}

// PokéAPI list entries link to the resource instead of including its ID.
export function getPokemonId(url: string) {
  return url.split('/').filter(Boolean).at(-1);
}

export function getPokemonImage(id: string | number) {
  return `https://assets.pokemon.com/assets/cms2/img/pokedex/full/${String(id).padStart(3, '0')}.png`;
}
