import { useEffect, useState } from 'react'
import PokemonCard from './PokemonCard'
import PokemonDetail from './PokemonDetail'
import SearchBar from './SearchBar'
// import the defined data structure
import type { Pokemon, PokemonListResponse,PaginationType } from '../types'


export default function PokemonList() {
    // Initialise the pokemon state to use the defined Pokemon structure
   
    const [pokemon, setPokemon] = useState<Pokemon[]>([])
    const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null)
    const [searchError, setSearchError] = useState<boolean>(false)
    const [searchLoading, setSearchLoading] = useState(false)
    const [loading, setLoading] = useState(true)
    const [offset, setOffset] = useState(0)
    const [currentpage, setCurrentpage] = useState(1)
    const [error, setError] = useState<string | null>(null)
    const [hasNext, setHasNext] = useState(false)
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
                    `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`
                )

                if (!res.ok) {
                    throw new Error('Failed to fetch Pokemon list')
                }

                const data: PokemonListResponse = await res.json()

                //check if the next is null (last run)
                setHasNext(data.next !== null)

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
    
        
    }, [attempt,offset])

 function handlePagination(paginationtype: PaginationType) {
    if (paginationtype === 'next') {
        setOffset((prev) => prev + 20)
        setCurrentpage((prev)=>prev + 1)
    } else {
        setOffset((prev) => Math.max(0, prev - 20))
        setCurrentpage((prev)=>prev - 1)
        
    }
}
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
    if (selectedPokemon) {
        return (
            <div className="detail-page">
                <button className="back-button" onClick={() => setSelectedPokemon(null)}>
                    ← Back to Pokémon
                </button>

                <PokemonDetail pokemon={selectedPokemon} />
            </div>
        )
    }

     

    return (
        
      <>

      <SearchBar onSearch={setSelectedPokemon} onSearchError={setSearchError} onSearchLoading= {setSearchLoading} />

      <div className='pagination'>

     <button disabled={offset === 0 || searchLoading} onClick={()=>handlePagination('previous')} className='previousbutton'>Previous</button>
     <span className="page-info">Page {currentpage}</span>
        <button disabled={!hasNext || loading || searchLoading}  onClick={()=>handlePagination('next')} className='nextbutton'>Next</button>
      
      </div>

      {searchError ? (
    <div className="status status-error" role="alert">
        <p>Pokémon not found. Check the spelling and try again.</p>
        <button className="btn" onClick={() => setSearchError(false)}>
            Refresh
        </button>
    </div>
    
) : (  searchLoading ? (
    <div className="status" role="status">
        <div className="spinner" aria-hidden="true"></div>
        <p>Searching Pokémon…</p>
    </div>
) :
      <ul className="grid">
            {pokemon.map((p) => (
                <li key={p.name}>
                    <PokemonCard pokemon={p} onSelect={setSelectedPokemon} />
                </li>
            ))}
        </ul>
)}

      </>
       
    )
 
}
