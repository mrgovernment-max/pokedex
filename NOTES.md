# Notes
A running log while building. Newest entries at the bottom of each section.

## Decisions
Initially was making the pokemoncard component fetch the data itself
This is inefficient ,, maybe okay for this project. 
Changed it for PokemonList to fetch both the lists and Individual Pokemons and pass it on so the PokemonCard just renders it 

## Problems & fixes
- Types (Step 1): got stuck on the nested JSON (types, stats, sprites). Generated the types with Claude Code, then checked each one against the real API response.
- Step 2: my first version had each `PokemonCard` fetch its own details. That mixed data and display, and each card showed a blank id until its fetch finished. I moved all the fetching up into `PokemonList`, so the card is display-only.

## What I'd do next