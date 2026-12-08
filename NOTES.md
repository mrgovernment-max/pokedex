# Notes
A running log while building. Newest entries at the bottom of each section.

## Decisions
Initially was making the pokemoncard component fetch the data itself
This is inefficient ,, maybe okay for this project. 
Changed it for PokemonList to fetch both the lists and Individual Pokemons and pass it on so the PokemonCard just renders it 

-Loading and errors (Step 3): the list has three states: loading (spinner), error (friendly message + "Try again") and loaded.

-Pagination (Step 4): I was going to do "Load more", but went with Previous/Next.
You can move both ways through the list, the page never holds more than 20 cards (so it doesn't get heavy),
and keeping track of the current page will make "Back keeps the page" easier in Step 5. Next is disabled when the API's `next` is `null` (last page), and Previous when `offset` is 0.

-Detailed View `PokemonList`(Step 5) is whaat contains the state and passes the function to update it onto the chid (``PokemonCard)
this helps to determine which pokemon was selected and `PokemonDetail` displays it (loading state will be implemeted later)

-Search (step 6) created a searchbar compponet .
search is run and the pokemon searched is fetched
the recived data is then passed on to the `selectedPokemon` by the setSelectedPokemon function recived from the parent..
it is then rendered ,, error and loading is also passed on from parent and set in child to render properly

## Problems & fixes
- Types (Step 1): got stuck on the nested JSON (types, stats, sprites). Generated the types with Claude Code, then checked each one against the real API response.
- Step 2: my first version had each `PokemonCard` fetch its own details. That mixed data and display, and each card showed a blank id until its fetch finished. I moved all the fetching up into `PokemonList`, so the card is display-only.
-searchbar had disappeard after a successful pokemon serach .. i had to move it from the initial conditional rendering to the main return block so it persists and ept the serachbar outside the condition so it remain visible

## What I'd do next (if i had time / if it was really needed)
-allow the user to choose how many pokemons they want displayed on every page

