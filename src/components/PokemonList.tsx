import { useEffect, useState } from 'react'
import PokemonCard from './PokemonCard'
// import the defined data structure
import type { Pokemon, PokemonListResponse } from '../types'

export default function PokemonList() {
    // Initialise the pokemon state to use the defined Pokemon structure
    const [pokemon, setPokemon] = useState<Pokemon[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchPokemon() {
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
            } catch (error) {
                console.error(error)
            } finally {
                setLoading(false)
            }
        }

        fetchPokemon()
    }, [])

    return (
        <>
            {loading && <p className="loader">loading</p>}

            {pokemon.map((p) => (
                <PokemonCard key={p.name} pokemon={p} />
            ))}
        </>
    )
}
