import { useEffect, useState } from 'react'
import PokemonCard from './PokemonCard'
// import the defined data structure
import type { Pokemon, PokemonListResponse } from '../types'

export default function PokemonList() {
    // Initialise the pokemon state to use the defined Pokemon structure
    const [pokemon, setPokemon] = useState<Pokemon[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    // Bumps this number so the effects reruns upon user clicking `Try again` 
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        async function fetchPokemon() {
            // Reset before every fetch, so a retry starts clean
            setLoading(true)
            setError(null)

            try {
                // First fetch: the list (names + urls only)
                const res = await fetch(
                    'https://pokeapi.co/api/v2/pokemon?limit=20&offset=0'
                )

                if (!res.ok) {
                    throw new Error('Failed to fetch Pokemon list')
                }

                const data: PokemonListResponse = await res.json()

                // Second fetch: details for each Pokémon, all at the same time
                const details = await Promise.all(
                    data.results.map(async (p) => {
                        const res = await fetch(p.url)

                        if (!res.ok) {
                            throw new Error('Failed to fetch individual Pokemon')
                        }

                        const detail: Pokemon = await res.json()
                        return detail
                    })
                )

                setPokemon(details)
            } catch (err) {
                console.error(err)
                // Friendly message for the user(triggers the effects)
                setError("Couldn't load Pokémon. Check your connection and try again.")
            } finally {
                setLoading(false)
            }
        }

        fetchPokemon()
    }, [attempt])

    //role plays an important role in accessibilty (blind users)
    if (loading) {
        return (
            <div className="status" role="status">
                <div className="spinner" aria-hidden="true"></div>
                <p>Loading Pokémon…</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="status status-error" role="alert">
                <p>{error}</p>
                <button className="btn" onClick={() => setAttempt(attempt + 1)}>
                    Try again
                </button>
            </div>
        )
    }

    return (
        <ul className="grid">
            {pokemon.map((p) => (
                <li key={p.name}>
                    <PokemonCard pokemon={p} />
                </li>
            ))}
        </ul>
    )
}
