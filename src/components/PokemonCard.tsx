import type { NamedResource } from '../types'
import { useState,useEffect } from 'react'
import type { Pokemon } from '../types'

type PokemonCardProps = {
    pokemon: NamedResource
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
    const [details, setDetails] = useState<Pokemon>()

     useEffect(() => {
    
        async function fetchPokemon() {
            const res = await fetch(pokemon.url)
            const data: Pokemon = await res.json()
    
            setDetails(data)
        }
        fetchPokemon()
    
    }, [pokemon.url])

 return (
    <div>
        <h3>{details?.id} - {pokemon.name}</h3>

        <img
            src={details?.sprites.other['official-artwork'].front_default ?? undefined}
            alt={pokemon.name}
        />
    </div>
)
}