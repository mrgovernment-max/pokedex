import { useEffect,useState } from "react"
import PokemonCard from './PokemonCard'
//import the defined data structure
import type { NamedResource ,PokemonListResponse } from '../types'


export default  function PokemonList(){
    //Initialise the pokemon state to use the defined structure (name, url) or an empty array
    const [pokemon, setPokemon] = useState<NamedResource[]>([])

  useEffect(() => {

    async function fetchPokemon() {
        const res = await fetch(
            'https://pokeapi.co/api/v2/pokemon?limit=20&offset=0'
        )
       
        //declare to typescript what kinda data we will be workig with from this api and what data type we expect it to be
        const data: PokemonListResponse = await res.json()

        setPokemon(data.results)
    }
    fetchPokemon()

}, [])
   return (
    <>
        {pokemon.map((p) => (
            <PokemonCard key={p.name} pokemon={p} />
        ))}
    </>
)
}