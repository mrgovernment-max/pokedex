import type { Pokemon } from '../types'

type PokemonCardProps = {
    pokemon: Pokemon,
    onSelect : (pokemon : Pokemon) => void
}

export default function PokemonCard({ pokemon, onSelect }: PokemonCardProps) {
    

    return (
        <article className="card">
            <img  
            className="card-img"
            src={pokemon.sprites.other['official-artwork'].front_default || undefined}
            alt={pokemon.name}
                
            loading="lazy"
            />
        
            <h3 className="card-name">{pokemon.name}</h3>
            <button className="card-button" onClick={() => onSelect(pokemon)}>View details</button>
        </article>
    )
}
