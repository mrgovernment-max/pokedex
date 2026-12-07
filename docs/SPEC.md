# Pokédex: build spec

Before writing any code, I drafted this plan with AI help (Claude) and reviewed it myself. Then I worked through it one step at a time:
build the step → check it against "Done when" → commit → move on.
My decisions, problems and ideas for later are logged in [`NOTES.md`](../NOTES.md).

## Progress
- [x] 0. Clean up the starter
- [x] 1. Types
- [ ] 2. List of the first 20
- [ ] 3. Loading and error states
- [ ] 4. Pagination
- [ ] 5. Detail view
- [ ] 6. Search
- [ ] 7. Accessibility
- [ ] 8. README

---

## 0. Clean up the starter
Remove the Vite demo content (counter, logos, unused CSS). `App.tsx` shows just a "Pokédex" heading. Create `src/components/`.

**Done when:** the page shows only the heading, with no console errors.

## 1. Types
Look at the real JSON from the list endpoint and the single-Pokémon endpoint. Write TypeScript types in `src/types.ts` for only the fields the app uses (list response, list item, and Pokémon details: id, name, height, weight, sprites, types, stats).

**Done when:** the types compile and match the real responses.

## 2. List of the first 20
- `PokemonList`: fetches the first page and shows a grid of cards.
- `PokemonCard`: takes one Pokémon as a typed prop, and shows its name and picture.
- The list endpoint doesn't include pictures, so pick an approach for getting them and record it in NOTES.md.

**Done when:** 20 cards, each with a name and a picture.

## 3. Loading and error states
Show a loading state while fetching, and a friendly error with a retry option if the request fails.

**Done when:** all three states (loading, error and loaded) have been seen working. Test the error by going offline or using a bad URL.

## 4. Pagination
Previous/Next (or Load more). Disable the buttons at the ends, and show the current position.

**Done when:** you can page forward and back, and the buttons disable correctly.

## 5. Detail view
`PokemonDetail`: name, number (e.g. #025), a larger picture, type(s), height in metres, weight in kg, and base stats. It has its own loading and error state. Back returns to the same list page.

**Done when:** Pikachu shows 0.4 m and 6.0 kg, and Back keeps the page.

## 6. Search
`SearchBar`: a labelled form. A name goes straight to that Pokémon's detail. Handle case and extra spaces. Unknown names show a friendly message. An empty search does nothing.

**Done when:** `Pikachu`, ` pikachu ` and `PIKACHU` all work, and `pikachoo` shows a friendly message.

## 7. Accessibility
Meaningful `alt` text, keyboard-operable cards (real buttons or links), labelled inputs, visible focus.

**Done when:** the whole app is usable without a mouse.

## 8. README
What it does, how to install and run it, the tech used, key decisions, and what I'd do next.

---

## Nice to have (after the must-haves)
- Stat bars
- Caching (don't refetch the same Pokémon)
- Filter by type
- Mobile layout
- Deploy (Vercel or Netlify)
- Tests
