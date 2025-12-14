import axios from "axios";
import type { Card } from '../interfaces/card.interface.ts';


const TCG_BASE_URL = 'https://api.tcgdex.net/v2/en';
const POKEAPI_URL = 'https://pokeapi.co/api/v2/pokemon?limit=2000&offset=0';

export const getRandomCard = async(): Promise<Card|null> =>{
try {
        // Obtenengo un nombre de Pokémon aleatorio de la api (PokéAPI)
        // Esto soluciona el hecho de cargar 15.000 cartas de golpe. (tardaba mas de 3 minutos por intento)
        const pokeResponse = await axios.get(POKEAPI_URL);
        const pokemonList = pokeResponse.data.results;

        if (!pokemonList || pokemonList.length === 0) {
            throw new Error("No se pudo obtener la lista de Pokémon");
        }

        // Elijo un Pokémon al azar de la lista
        const randomPokemonIndex = Math.floor(Math.random() * pokemonList.length);
        const randomPokemonName = pokemonList[randomPokemonIndex].name;

        // Busco cartas solo de ese Pokémon en la otra api (TCGDex) ---
        // Ahora filtro por nombre, lo que  devuelve una lista pequeña (y tarda mucho menos que cargar todo de golpe)
        const tcgResponse = await axios.get(`${TCG_BASE_URL}/cards?name=${randomPokemonName}`);
        
        // La API devuelve un array de cartas que coinciden con el nombre y filtro por los que tienen una imagem
        const cardsList = tcgResponse.data.filter((c: any) => c.image); 

     
        if (!cardsList || cardsList.length === 0) {
            console.warn(`El Pokémon ${randomPokemonName} no tiene cartas TCG, reintentando...`);
            //Si sale un pokemon sin cartas vuelvo a llamar a la funcion de forma recursiva
            return getRandomCard(); 
        }

        // Elijo una carta aleatoria de ese Pokémon 
        const randomCardIndex = Math.floor(Math.random() * cardsList.length);
        const selectedCard = cardsList[randomCardIndex];

        //Construyo el objeto final
        return {
            id: selectedCard.id,
            name: selectedCard.name,
            // En la búsqueda por nombre, TCGDex devuelve la ruta base de la imagen, busco la low.webp para que tarde menos en cargar
            image: `${selectedCard.image}/low.webp`
        };

    } catch (error) {
        console.error("Error consiguiendo una carta:", error);
        return null;
    }
}
