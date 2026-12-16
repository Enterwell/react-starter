export type Pokemon = {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  abilities: { ability: { name: string } }[];
};

// Initial API responses. Each browser tab gets its own copy of this collection.
export const pokemons: Pokemon[] = [
  {
    id: 1,
    name: 'bulbasaur',
    height: 7,
    weight: 69,
    base_experience: 64,
    abilities: [{ ability: { name: 'overgrow' } }]
  },
  {
    id: 2,
    name: 'ivysaur',
    height: 10,
    weight: 130,
    base_experience: 142,
    abilities: [{ ability: { name: 'overgrow' } }]
  },
  {
    id: 3,
    name: 'venusaur',
    height: 20,
    weight: 1000,
    base_experience: 263,
    abilities: [{ ability: { name: 'overgrow' } }]
  }
];
