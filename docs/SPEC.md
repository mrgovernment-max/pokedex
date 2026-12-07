> **About this spec:** I drafted this with AI help (Claude) before writing any code, then reviewed it and followed it step by step. Each step maps to a commit. Changes I make along the way are recorded here, and my decisions and problems are in `NOTES.md`.

## Progress
- [ ] Step 0: Clean up and plan
- [ ] Step 1: Types
- [ ] Step 2: List of first 20
- [ ] Step 3: Loading and error states
- [ ] Step 4: Pagination
- [ ] Step 5: Detail view
- [ ] Step 6: Search
- [ ] Step 7: Accessibility
- [ ] Step 8: README
- [ ] Step 9: Pushed to GitHub and link sent

# Pokédex: build spec (do it in this order)

Work in `~/Desktop/prep/pokedex`. Run it with `npm run dev`.
After each step: check the "Done when" boxes, then **commit** with the suggested message.
Never move on with a broken step. If you get stuck, write down WHY in NOTES.md (it's interview gold).

The rules from the brief: React + TypeScript, a public GitHub repo, commit as you go, and be able to explain every line.

---

## Step 0: Clean up and plan (10 min)
- Delete the Vite starter content: the counter, logos, and the starter CSS you don't need.
- `App.tsx` shows just a heading: "Pokédex".
- Create a `src/components/` folder.
- Create `NOTES.md` in the repo root. Keep a log there: decisions, problems, and what you'd do next.

**Done when:** the page shows only "Pokédex", with no console errors.
**Commit:** `Clean up Vite starter`

---

## Step 1: Types first (10 min)
- Create `src/types.ts`.
- Open these in the browser and **look at the JSON yourself**:
  - `https://pokeapi.co/api/v2/pokemon?limit=20&offset=0`
  - `https://pokeapi.co/api/v2/pokemon/pikachu`
- Write TypeScript types for ONLY the fields you need:
  - the list response (count, next, previous, results)
  - one list item
  - the Pokémon details (id, name, height, weight, sprites, types, stats)

**Done when:** the types file compiles and matches what you saw in the JSON.
**Commit:** `Add API types`

---

## Step 2: The list of the first 20 (main step)
- Component: `PokemonList`
  - Fetches the first page when it first appears.
  - Shows a grid of cards.
- Component: `PokemonCard`
  - Receives ONE Pokémon as a prop (typed).
  - Shows the **name** and the **picture**.
- ⚠️ The list endpoint gives no picture. Work out how to get one (read the brief's "Things worth knowing" section).
  Write in NOTES.md which approach you chose and why.

**Done when:** 20 cards, each with a name and a picture, all showing.
**Commit:** `Show first 20 Pokémon with pictures`

---

## Step 3: Loading and error states
- While the list is loading, show a loading message (or a spinner).
- If the request fails, show a friendly error message, ideally with a **Try again** button.
- Test the error: turn your wifi off, or break the URL on purpose, then put it back.

**Done when:** you've SEEN all three states: loading, error, and loaded.
**Commit:** `Add loading and error states to list`

---

## Step 4: Pagination
- Add **Previous** and **Next** buttons (or **Load more**; pick one and say why in NOTES.md).
- Previous is disabled on the first page. Next is disabled on the last page.
- Show where you are, e.g. "Page 2" or "21–40 of 1302".

**Done when:** you can go forward and back, and the buttons disable at the ends.
**Commit:** `Add pagination`

---

## Step 5: Detail view
- Component: `PokemonDetail`
- Clicking a card opens the detail (a separate view or a panel, your choice).
- Shows:
  - the name and the **number** (e.g. #025)
  - a bigger picture
  - the type(s), e.g. Electric
  - **height in metres** and **weight in kg** (read the units note in the brief carefully: Pikachu = 0.4 m, 6.0 kg)
  - base stats (HP, Attack, Defense, Sp. Atk, Sp. Def, Speed)
- It has its own loading and error state.
- A **Back** button returns you to the list, **on the same page you were on**.

**Done when:** Pikachu shows exactly 0.4 m and 6.0 kg, and Back keeps your page.
**Commit:** `Add Pokémon detail view`

---

## Step 6: Search
- Component: `SearchBar`, a form with a **label**, a text input and a Search button.
- Searching for a name goes straight to that Pokémon's detail.
- Make it work for `Pikachu`, ` pikachu ` (with spaces) and `PIKACHU`.
- If it doesn't exist (e.g. `pikachoo`), show a friendly message, not a crash or a blank screen.
- Empty search: do nothing (or show a hint).

**Done when:** all 3 spellings work, and `pikachoo` shows a friendly message.
**Commit:** `Add search by name`

---

## Step 7: Accessibility check (15 min). Invuse cares about this (WCAG).
- Every image has a sensible `alt`.
- Cards can be opened with the **keyboard** (Tab, then Enter). Use real `<button>`s or links, not clickable `<div>`s.
- The search input has a `<label>`.
- There's a visible focus outline.

**Done when:** you can use the whole app with no mouse.
**Commit:** `Accessibility fixes`

---

## Step 8: README (must have)
Replace the Vite README with:
- What the app does (1–2 lines)
- How to install and run it (`npm install`, `npm run dev`)
- Tech used
- Decisions you made (copy them from NOTES.md)
- **What you'd do next** (copy them from NOTES.md)

**Commit:** `Write README`

---

## Step 9: Push to GitHub (do this EARLY, e.g. after Step 2, then push after every step)
- Create a **public** repo on GitHub called `pokedex`. Don't open a PR against theirs.
- Push. Check that the repo page shows your commits.
- **Email the link to Lisa before 1pm Wednesday.**

---

## Nice to have (only once the must-haves are done)
Pick 1–2 at most:
- Stat bars instead of plain numbers
- Caching (don't fetch the same Pokémon twice)
- Filter by type
- Looks good on a phone
- Deploy it (Vercel or Netlify) and add the live link to the README
- A couple of tests

---

## Before the interview: can you explain these? (They WILL ask)
- Why did you split it into these components?
- Where does the state live, and why there?
- How do you get the pictures for the list? What are the trade-offs?
- How do loading and error work in your code?
- How does the unit conversion work?
- What happens if I search with capital letters or spaces?
- What would you do next, and what would you change with more time?
- If you used AI for any part, which part, and how did you check it?
