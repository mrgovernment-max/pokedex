import { useState } from "react"
import type { Pokemon } from '../types'

//define type
type searchPropType = {
onSearch : (pokemon : Pokemon) => void
onSearchError: (error: boolean) => void
onSearchLoading : (error:boolean) => void
}

export default function SearchBar({onSearch,onSearchError,onSearchLoading}:searchPropType){
const [searchinput, setSearchinput] = useState<string>('')


async function handleSearch(){
   
    //catch empty searches 
    if(!searchinput.trim()){
       return
    }
    onSearchError(false)
    onSearchLoading(true)

//format the name
    const pokemonName = searchinput.trim().toLowerCase()
  try{

    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
    if (!res.ok) {
    throw new Error("Not Found");
    
}

    const data : Pokemon = await res.json()
    onSearch(data)

  }
  catch(err){
    console.log(err)
   onSearchError(true)
 

  }
  finally{
    setSearchinput('')
    onSearchLoading(false)
  }

}


    return(
       <form onSubmit={(e) => {e.preventDefault() 
       handleSearch()}} className="form">
        <label htmlFor="searchpokemon" className="search-label">Search Pokémon</label>
        <div className="search-row">
            <input
             onChange={(e)=>setSearchinput(e.target.value)}
             value={searchinput}
             className="pokemoninput" id="searchpokemon" placeholder="e.g. pikachu" type="text" />
            <button className="btn">Search</button>
        </div>
        </form>
    )

}