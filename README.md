# Pokédex

## 1. What does this project do?
A Pokédex built with React and TypeScript using PokéAPI.
Browse Pokémon 20 at a time, search by name, filter by type and open a detail view with stats.

## 2. How to install and run it
```bash
git clone https://github.com/mrgovernment-max/pokedex.git
cd pokedex
npm install
npm run dev
```

## 3. Tech used
- React
- TypeScript

## 4. Key decisions
- The list fetches the details so the card only displays them.
- Previous/Next pagination instead of Load more (to keep the layout organised, e.g. to avoid having 800+ Pokémon on the page).
- Selected Pokémon lives in `PokemonList`, so Back keeps the page.
- The filter only works on the current page.
