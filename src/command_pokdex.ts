import type { State } from "./state.js";

export async function commandPokedex(state: State) {
  const pokemon = await state.caughtPokemon;

  console.log('Your pokedex:');

  for (const poke in pokemon) {
    console.log(`  - ${poke}`);
  }
}
