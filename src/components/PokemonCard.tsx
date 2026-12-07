import type { Pokemon } from '../types'

type PokemonCardProps = {
    pokemon: Pokemon
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
    return (
        <div>
            <h3>#{pokemon.id} {pokemon.name}</h3>

            <img
                src={pokemon.sprites.other['official-artwork'].front_default || undefined}
                alt={pokemon.name}
            />
        </div>
    )
}
