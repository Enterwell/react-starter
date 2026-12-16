import { delay } from 'msw/utils/delay';
import { http, HttpResponse, type HttpResponseResolver } from 'msw/http';

import type { Pokemon } from '@/services/PokemonService';

import { pokemons } from './pokemons';

type MockOptions = {
  initialData?: Pokemon[];
  delayMs?: number;
  errorStatus?: 400 | 401 | 403 | 404 | 500 | 503;
};

/**
 * Accept a name and optional measurements. The server owns the ID.
 */
async function readPokemon(request: Request): Promise<Omit<Pokemon, 'id'> | null> {
  const data = await request.json().catch(() => null) as Partial<Pokemon> | null;
  if (!data || typeof data.name !== 'string' || !data.name.trim()) {
    return null;
  }

  const { height = 0, weight = 0, base_experience = 0, abilities = [] } = data;
  if (![height, weight, base_experience].every(Number.isFinite)
    || !Array.isArray(abilities) || !abilities.every(item => typeof item?.ability?.name === 'string')) {
    return null;
  }

  return { name: data.name.trim(), height, weight, base_experience, abilities };
}

/**
 * Creates an isolated in-memory collection for the starter's Pokemon API.
 */
export function createPokemonHandlers(baseUrl: string, options: MockOptions = {}) {
  const { initialData = pokemons, delayMs = 0, errorStatus } = options;
  const collection = `${baseUrl}pokemon`;
  const item = `${collection}/:id`;
  const records = new Map(initialData.map(pokemon => [pokemon.id, pokemon]));
  let nextId = Math.max(0, ...Array.from(records.keys())) + 1;

  // Simulate failures before running the handler so failed writes never change the collection.
  function respond(resolve: HttpResponseResolver): HttpResponseResolver {
    return async (info) => {
      if (delayMs > 0) {
        await delay(delayMs);
      }
      if (errorStatus) {
        return HttpResponse.json({ message: 'Simulated API error' }, { status: errorStatus });
      }
      return resolve(info);
    };
  }

  const notFound = () => HttpResponse.json({ message: 'Pokemon not found' }, { status: 404 });
  const invalidBody = () => HttpResponse.json({ message: 'Invalid Pokemon data' }, { status: 400 });

  return [
    http.get(collection, respond(({ request }) => {
      const { searchParams } = new URL(request.url);
      const offset = Number(searchParams.get('offset') ?? 0);
      const limit = Number(searchParams.get('limit') ?? records.size);
      if (![offset, limit].every(value => Number.isInteger(value) && value >= 0)) {
        return HttpResponse.json({ message: 'Invalid pagination' }, { status: 400 });
      }

      const results = Array.from(records.values())
        .slice(offset, offset + limit)
        .map(({ id, name }) => ({ name, url: `${collection}/${id}/` }));

      return HttpResponse.json({ count: records.size, results });
    })),
    http.get(item, respond(({ params }) => {
      const pokemon = records.get(Number(params.id));
      return pokemon ? HttpResponse.json(pokemon) : notFound();
    })),
    http.post(collection, respond(async ({ request }) => {
      const data = await readPokemon(request);
      if (!data) {
        return invalidBody();
      }

      const pokemon = { ...data, id: nextId++ };
      records.set(pokemon.id, pokemon);
      return HttpResponse.json(pokemon, { status: 201 });
    })),
    http.put(item, respond(async ({ params, request }) => {
      const id = Number(params.id);
      const data = await readPokemon(request);
      if (!records.has(id)) {
        return notFound();
      }
      if (!data) {
        return invalidBody();
      }

      const pokemon = { ...data, id };
      records.set(id, pokemon);
      return HttpResponse.json(pokemon);
    })),
    http.delete(item, respond(({ params }) => {
      return records.delete(Number(params.id)) ? new HttpResponse(null, { status: 204 }) : notFound();
    }))
  ];
}
