import { useEffect, useState } from 'react'
import PokemonCard from './PokemonCard'
import PokemonDetail from './PokemonDetail'
import SearchBar from './SearchBar'
import Filter from './Filter'

// Import the defined data types
import type {
    Pokemon,
    PokemonListResponse,
    PaginationType,
    PokemonFilterType
} from '../types'

export default function PokemonList() {

    // Store the fetched Pokemon and the currently selected Pokemon
    const [pokemon, setPokemon] = useState<Pokemon[]>([])
    const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null)

    // States for handling search errors and loading
    const [searchError, setSearchError] = useState<boolean>(false)
    const [searchLoading, setSearchLoading] = useState(false)

    // Keep track of the selected filter
    const [selectedType, setSelectedType] = useState<PokemonFilterType>('all')

    // Display all Pokemon if 'all' is selected,
    // otherwise only return Pokemon that match the selected type
    const filteredPokemon = selectedType === 'all'
        ? pokemon
        : pokemon.filter(t =>
            t.types.some(p => p.type.name === selectedType)
        )

    // States for fetching and pagination
    const [loading, setLoading] = useState(true)
    const [offset, setOffset] = useState(0)
    const [currentpage, setCurrentpage] = useState(1)
    const [error, setError] = useState<string | null>(null)
    const [hasNext, setHasNext] = useState(false)

    // Increment this value to trigger another fetch when the user clicks Try again
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        async function fetchPokemon() {

            // Reset loading and error before making a new request
            setLoading(true)
            setError(null)

            try {
                // Fetch 20 Pokemon based on the current offset
                const res = await fetch(
                    `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`
                )

                // Fetch does not automatically throw HTTP errors
                if (!res.ok) {
                    throw new Error('Failed to fetch Pokemon list')
                }

                const data: PokemonListResponse = await res.json()

                // Check if there is another page available
                setHasNext(data.next !== null)

                // The first request only returns names and URLs.
                // Use Promise.all to fetch the individual details concurrently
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

                // Update the Pokemon state once all the details have been fetched
                setPokemon(details)

            } catch (err) {
                console.error(err)

                // Display a friendly error message instead of the actual error
                setError("Couldn't load Pokémon. Check your connection and try again.")

            } finally {
                // Stop loading whether the request succeeds or fails
                setLoading(false)
            }
        }

        fetchPokemon()

        // Fetch again when the offset or retry attempt changes
    }, [attempt, offset])

    // Handle moving between pages
    function handlePagination(paginationtype: PaginationType) {
        if (paginationtype === 'next') {
            setOffset((prev) => prev + 20)
            setCurrentpage((prev) => prev + 1)
            setSelectedType('all')
        } else {
            setOffset((prev) => Math.max(0, prev - 20))
            setCurrentpage((prev) => prev - 1)
            setSelectedType('all')
        }

        // The filter is reset to 'all' whenever the page changes
    }

    // Display a loading screen while fetching Pokemon
    // role="status" helps screen readers announce the loading message
    if (loading) {
        return (
            <div className="status" role="status">
                <div className="spinner" aria-hidden="true"></div>
                <p>Loading Pokémon…</p>
            </div>
        )
    }

    // Allow the user to retry if fetching fails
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
        <>
            <div className='locators'>

                {/* Keep the search bar visible even when viewing Pokemon details */}
                <SearchBar
                    onSearch={setSelectedPokemon}
                    onSearchError={setSearchError}
                    onSearchLoading={setSearchLoading}
                />

                {/* Only display the filter when viewing the Pokemon list */}
                {!selectedPokemon && (
                    <Filter filterValue={setSelectedType} />
                )}
            </div>

            {/* Hide pagination when a Pokemon is selected */}
            {!selectedPokemon && (
                <div className='pagination'>
                    <button
                        disabled={offset === 0 || searchLoading}
                        onClick={() => handlePagination('previous')}
                        className='previousbutton'
                    >
                        Previous
                    </button>

                    <span className="page-info">Page {currentpage}</span>

                    <button
                        disabled={!hasNext || loading || searchLoading}
                        onClick={() => handlePagination('next')}
                        className='nextbutton'
                    >
                        Next
                    </button>
                </div>
            )}

            {/* Decide what to display based on the current states */}
            {searchError ? (
                <div className="status status-error" role="alert">
                    <p>Pokémon not found. Check the spelling and try again.</p>

                    <button
                        className="btn"
                        onClick={() => setSearchError(false)}
                    >
                        Refresh
                    </button>
                </div>
            ) : (
                searchLoading ? (
                    <div className="status" role="status">
                        <div className="spinner" aria-hidden="true"></div>
                        <p>Searching Pokémon…</p>
                    </div>
                ) : selectedPokemon ? (

                    // Display the details of the selected or searched Pokemon
                    <div className="detail-page">
                        <button
                            className="back-button"
                            onClick={() => setSelectedPokemon(null)}
                        >
                            ← Back to Pokémon
                        </button>

                        <PokemonDetail pokemon={selectedPokemon} />
                    </div>
                ) : filteredPokemon.length === 0 ? (

                    // Let the user know if no Pokemon match the selected filter
                    <div className="status empty-state" role="status">
                        <p>
                            No <span className="type-chip">{selectedType}</span> type Pokémon on this page.
                        </p>

                        <p className="empty-hint">
                            Try another type, or go to the next page.
                        </p>
                    </div>
                ) : (

                    // Loop through the filtered array and pass each Pokemon to its card
                    <ul className="grid">
                        {filteredPokemon.map(p => (
                            <li key={p.name}>
                                <PokemonCard
                                    pokemon={p}
                                    onSelect={setSelectedPokemon}
                                />
                            </li>
                        ))}
                    </ul>
                )
            )}
        </>
    )
}