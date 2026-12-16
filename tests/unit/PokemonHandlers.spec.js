/** @jest-environment node */

import { getResponse } from 'msw/utils/get-response';

import { createPokemonHandlers } from '@/mocks/PokemonHandlers';

const baseUrl = 'https://api.example.test/v1/';
const collection = `${baseUrl}pokemon`;

const initialData = [
  { id: 1, name: 'bulbasaur', height: 7, weight: 69, base_experience: 64, abilities: [] },
  { id: 2, name: 'ivysaur', height: 10, weight: 130, base_experience: 142, abilities: [{ ability: { name: 'overgrow' } }] }
];

function createApi() {
  const handlers = createPokemonHandlers(baseUrl, { initialData });

  return (path = '', method = 'GET', body) => getResponse(handlers, new Request(collection + path, {
    method,
    body: JSON.stringify(body)
  }));
}

describe('Pokemon mock API', () => {
  it('paginates the collection and links to details in the format expected by the mapper', async () => {
    const request = createApi();
    const page = await request('?offset=1&limit=1');

    expect(await page.json()).toEqual({
      count: 2,
      results: [{ name: 'ivysaur', url: `${collection}/2/` }]
    });
    const details = await request('/2/');
    expect(await details.json()).toMatchObject({
      id: 2,
      name: 'ivysaur',
      abilities: [{ ability: { name: 'overgrow' } }]
    });
  });

  it('persists writes across requests and resets with a new set of handlers', async () => {
    const request = createApi();
    const created = await request('', 'POST', { id: 1, name: 'charmander' });
    expect(created.status).toBe(201);
    const { id } = await created.json();
    expect(id).not.toBe(1);

    const path = `/${id}`;
    const updated = await request(path, 'PUT', { id: 1, name: 'charmeleon', height: 11 });
    expect(updated.status).toBe(200);
    expect(await (await request(path)).json()).toMatchObject({ id, name: 'charmeleon', height: 11 });
    expect(await (await request('?offset=2')).json()).toEqual({
      count: 3,
      results: [{ name: 'charmeleon', url: `${collection}${path}/` }]
    });
    expect((await createApi()(path)).status).toBe(404);

    expect((await request(path, 'DELETE')).status).toBe(204);
    expect((await request(path)).status).toBe(404);
    expect((await request(path, 'PUT', { name: 'missing' })).status).toBe(404);
    expect((await request(path, 'DELETE')).status).toBe(404);
    expect((await (await request()).json()).count).toBe(2);
  });

  it('rejects invalid input without changing the collection', async () => {
    const request = createApi();
    expect((await request('?limit=-1')).status).toBe(400);
    expect((await request('', 'POST', { name: ' ' })).status).toBe(400);
    expect((await request('/1', 'PUT', { name: 'bad', abilities: [null] })).status).toBe(400);
    expect((await (await request('/1')).json()).name).toBe('bulbasaur');
  });

  it('delays simulated failures before responding', async () => {
    const handlers = createPokemonHandlers(baseUrl, { delayMs: 100, errorStatus: 503 });
    jest.useFakeTimers();
    try {
      const response = getResponse(handlers, new Request(collection));
      const onResponse = jest.fn();
      response.then(onResponse);
      await jest.advanceTimersByTimeAsync(99);
      expect(onResponse).not.toHaveBeenCalled();
      await jest.advanceTimersByTimeAsync(1);
      expect((await response).status).toBe(503);
    } finally {
      jest.useRealTimers();
    }
  });

  it('leaves other APIs alone', async () => {
    const handlers = createPokemonHandlers(baseUrl);
    const unrelated = new Request('https://other.example.test/v1/pokemon');
    expect(await getResponse(handlers, unrelated)).toBeUndefined();
  });
});
