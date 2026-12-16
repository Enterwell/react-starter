/** @jest-environment node */

import { getPokemon, getPokemonId, getPokemons } from '@/services/PokemonService';

jest.mock('@/config/constants', () => ({ API_ENDPOINT: '/mock-api/' }));

describe('Pokemon service', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('extracts IDs from absolute and relative resource URLs', () => {
    expect(getPokemonId('https://pokeapi.co/api/v2/pokemon/10001/')).toBe('10001');
    expect(getPokemonId('/mock-api/pokemon/12?view=short')).toBe('12');
  });

  it.each(['', '/', '/pokemon/', '/pokemon/invalid/'])('rejects a missing or invalid ID in "%s"', (url) => {
    expect(() => getPokemonId(url)).toThrow('Expected a numeric Pokémon ID');
  });

  it('passes an offset of zero and the query signal to fetch', async () => {
    const page = { count: 0, results: [] };
    const request = jest.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json(page));
    const { signal } = new AbortController();

    await expect(getPokemons({ offset: 0, limit: 10 }, signal)).resolves.toEqual(page);
    expect(request).toHaveBeenCalledWith('/mock-api/pokemon?offset=0&limit=10', { signal });
  });

  it('omits the offset when loading all IDs for static export', async () => {
    const request = jest.spyOn(globalThis, 'fetch').mockResolvedValue(Response.json({ count: 0, results: [] }));

    await getPokemons({ limit: 100000 });
    expect(request).toHaveBeenCalledWith('/mock-api/pokemon?limit=100000', expect.anything());
  });

  it('encodes the ID and rejects HTTP failures before parsing the body', async () => {
    const response = new Response('Not found', { status: 404 });
    const request = jest.spyOn(globalThis, 'fetch').mockResolvedValue(response);
    const { signal } = new AbortController();

    await expect(getPokemon('a/b', signal)).rejects.toMatchObject({ cause: response });
    expect(request).toHaveBeenCalledWith('/mock-api/pokemon/a%2Fb', { signal });
    expect(response.bodyUsed).toBe(false);
  });
});
