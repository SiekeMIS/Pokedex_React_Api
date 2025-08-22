import { useState, useEffect } from 'react'

// Componente PokemonCard
function PokemonCard({ pokemonData }) {
  const [isShiny, setIsShiny] = useState(false);
  
  if (!pokemonData) {
    return <h1>Cargando...</h1>
  }
  
  return (
    <div className='bg-black rounded-lg p-4 m-2 text-white'>
      <img 
        src={isShiny ? pokemonData.sprites.front_shiny : pokemonData.sprites.front_default} 
        alt={pokemonData.name} 
        className="w-full h-48 object-contain mx-auto"
      />
      <div className="text-center mt-2">
        <h2 className="text-xl font-bold capitalize">{pokemonData.name}</h2>
        <p className="text-gray-300">ID: {pokemonData.id}</p>
      </div>
      <div className="text-center mt-4">
        <button 
          className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded mr-2" 
          onClick={() => setIsShiny(!isShiny)}
        >
          {isShiny ? 'Normal' : 'Shiny'}
        </button>
      </div>
    </div>
  );
}

// Componente principal App
function App() {
  // CORREGIDO: pokemonData debe ser un array, no un objeto
  const [pokemonData, setPokemonData] = useState([])
  const [loading, setLoading] = useState(true)
  const BASE_URL = 'https://pokeapi.co/api/v2/pokemon/'

  const fetchPokemon = async (id) => {
    try {
      const response = await fetch(`${BASE_URL}${id}`)
      const data = await response.json()
      return data // CORREGIDO: retornamos los datos en lugar de actualizar el estado aquí
    } catch (error) {
      console.error(`Error al obtener Pokémon con ID ${id}:`, error)
      return null
    }
  }

  const fetchAllPokemons = async () => {
    setLoading(true)
    const pokemonPromises = []
    
    // CORREGIDO: Los IDs de Pokémon empiezan desde 1, no desde 0
    for (let i = 1; i <= 20; i++) {
      pokemonPromises.push(fetchPokemon(i))
    }
    
    try {
      // CORREGIDO: Usamos Promise.all para obtener todos los Pokémon en paralelo
      const pokemonResults = await Promise.all(pokemonPromises)
      // Filtramos los resultados nulos (en caso de errores)
      const validPokemons = pokemonResults.filter(pokemon => pokemon !== null)
      setPokemonData(validPokemons)
    } catch (error) {
      console.error('Error al obtener todos los Pokémon:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // CORREGIDO: Cargamos múltiples Pokémon al iniciar la app
    fetchAllPokemons()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <h1 className="text-2xl font-bold">Cargando Pokémon...</h1>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className='text-4xl font-bold text-center mb-8'>Pokédex</h1>
      
      <div className='flex justify-center mb-4'>
        <button 
          className='bg-green-500 hover:bg-green-700 text-white py-2 px-6 rounded'
          onClick={fetchAllPokemons}
        >
          Recargar Pokémon
        </button>
      </div>

      {pokemonData.length > 0 ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
          {pokemonData.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemonData={pokemon} />
          ))}
        </div>
      ) : (
        <div className="text-center">
          <p className="text-xl">No se encontraron Pokémon</p>
        </div>
      )}
    </div>
  )
}

export default App