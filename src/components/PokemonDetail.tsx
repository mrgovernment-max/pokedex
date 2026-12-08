import type { Pokemon } from '../types'

type PokemonDetailProps = {
    pokemon: Pokemon
}

// Highest base stat any Pokémon has, used to size the stat bars
const MAX_STAT = 255

export default function PokemonDetail({ pokemon }: PokemonDetailProps) {

    //padSTart only works with strings
    const number = "#" + String(pokemon.id).padStart(3, '0')

    return (
        <article className="detail">
            <div className="detail-picture">
                <img
                    src={pokemon.sprites.other['official-artwork'].front_default || undefined}
                    alt={pokemon.name}
                />
            </div>

            <div className="detail-info">
                <p className="detail-number">{number}</p>
                <h2 className="detail-name">{pokemon.name}</h2>

                <ul className="detail-types">
                    {pokemon.types.map((t) => (
                        <li key={t.type.name} className="type-chip">{t.type.name}</li>
                    ))}
                </ul>

                <dl className="detail-measures">
                    <div>
                        <dt>Height</dt>
                        <dd>{(pokemon.height / 10).toFixed(1)} m</dd>
                    </div>
                    <div>
                        <dt>Weight</dt>
                        <dd>{(pokemon.weight / 10).toFixed(1)} kg</dd>
                    </div>
                </dl>

                <h3 className="detail-subheading">Base stats</h3>
                <ul className="detail-stats">
                    {pokemon.stats.map((t) => (
                        <li key={t.stat.name} className="stat">
                            <span className="stat-name">{t.stat.name}</span>
                            <span className="stat-value">{t.base_stat}</span>
                            <span className="stat-bar" aria-hidden="true">
                                <span style={{ width: `${(t.base_stat / MAX_STAT) * 100}%` }}></span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    )
}
