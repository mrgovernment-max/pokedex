// Types for the PokéAPI responses this app uses.
// Only the fields the app needs are typed. The real responses have many more.

// PokéAPI uses this { name, url } shape everywhere:
// list items, types, stats...
export type NamedResource = {
  name: string
  url: string
}

// ---------- List endpoint ----------
// GET https://pokeapi.co/api/v2/pokemon?limit=20&offset=0
// { "count": 1351, "next": "https://...", "previous": null, "results": [ { name, url }, ... ] }
export type PokemonListResponse = {
  count: number              // total number of Pokémon
  next: string | null        // URL of the next page (null on the last page)
  previous: string | null    // URL of the previous page (null on the first page)
  results: NamedResource[]   // the 20 Pokémon on this page (name + url only)
}

// ---------- Single Pokémon endpoint ----------
// GET https://pokeapi.co/api/v2/pokemon/pikachu

// One item in "types": { "slot": 1, "type": { "name": "electric", "url": "..." } }
export type PokemonType = {
  slot: number
  type: NamedResource
}

// One item in "stats": { "base_stat": 35, "effort": 0, "stat": { "name": "hp", "url": "..." } }
export type PokemonStat = {
  base_stat: number
  stat: NamedResource
}

// Only the picture paths we use:
// sprites.front_default                              (small picture)
// sprites.other["official-artwork"].front_default    (big picture)
export type PokemonSprites = {
  front_default: string | null
  other: {
    'official-artwork': {      // quotes needed because the name has a dash
      front_default: string | null
    }
  }
}

export type Pokemon = {
  id: number
  name: string
  height: number             // in DECIMETRES (Pikachu: 4 = 0.4 m)
  weight: number             // in HECTOGRAMS (Pikachu: 60 = 6.0 kg)
  sprites: PokemonSprites
  types: PokemonType[]
  stats: PokemonStat[]
}

export type PaginationType = 'next' | 'previous'


// Pokemon filter 

export type PokemonFilterType =
    | 'all'
    | 'normal'
    | 'fire'
    | 'water'
    | 'electric'
    | 'grass'
    | 'ice'
    | 'fighting'
    | 'poison'
    | 'ground'
    | 'flying'
    | 'psychic'
    | 'bug'
    | 'rock'
    | 'ghost'
    | 'dragon'
    | 'dark'
    | 'steel'
    | 'fairy'