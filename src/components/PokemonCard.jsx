import React from "react";

export default function PokemonCard({ pokemonData }) {
    const [isShiny, setIsShiny] = React.useState(false);
    if (!pokemonData) {
        return <h1>Cargando...</h1>
    }
  return (
    <div className= 'bg-black rounded-lg p-4 m-2'>
        <img src={isShiny ? pokemonData.sprites.front_shiny : pokemonData.sprites.front_default} 
        alt={pokemonData.name} 
        className="w-full h-48 object-cover"/>
        <div>
            <h2 className="text-xl font-bold">{pokemonData.name}</h2>
            <p>ID: {pokemonData.id}</p>
        </div>
        <div>
            <button className="bg-blue-500 text-white py-2 px-4 rounded" onClick={() => setIsShiny(!isShiny)}>Ver Detallesq</button>
        </div>

    </div>
  );
}
 