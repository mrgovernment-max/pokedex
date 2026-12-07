import type { Pokemon } from '../types'

type PokemonCardProps = {
    pokemon: Pokemon
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
    
    //padStart works on strings that's why the id goes through String() first.
    const number = '#' + String(pokemon.id).padStart(3, '0')

    return (
        <article className="card">
            <img
                className="card-img"
                src={pokemon.sprites.other['official-artwork'].front_default || undefined}
                alt={pokemon.name}
                loading="lazy"
            />
            <p className="card-number">{number}</p>
            <h3 className="card-name">{pokemon.name}</h3>
        </article>
    )
}
