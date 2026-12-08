import type { PokemonFilterType } from '../types'

type PokemonFilterTypeProp = {
filterValue:(filtervalue : PokemonFilterType)=> void

}

export default function Filter({filterValue}:PokemonFilterTypeProp) {
    return (
        
        <div className="filter">
        <label htmlFor="typefilter" className="search-label">Filter by type</label>
        <select id="typefilter" className="filter-select" onChange={(e)=>filterValue(e.target.value as PokemonFilterType)} >
    <option value="all">All</option>
    <option value="normal">Normal</option>
    <option value="fire">Fire</option>
    <option value="water">Water</option>
    <option value="electric">Electric</option>
    <option value="grass">Grass</option>
    <option value="ice">Ice</option>
    <option value="fighting">Fighting</option>
    <option value="poison">Poison</option>
    <option value="ground">Ground</option>
    <option value="flying">Flying</option>
    <option value="psychic">Psychic</option>
    <option value="bug">Bug</option>
    <option value="rock">Rock</option>
    <option value="ghost">Ghost</option>
    <option value="dragon">Dragon</option>
    <option value="dark">Dark</option>
    <option value="steel">Steel</option>
    <option value="fairy">Fairy</option>
</select>
        </div>
        
    )
}