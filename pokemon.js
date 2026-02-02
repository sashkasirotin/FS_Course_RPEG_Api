class pokemon {
    pokemonImage;
    pokemonName;
    constructor() {

    }
    getPokemonName() {
        return this.pokemonName;
    }
    getPokemonImage() {
        return this.pokemonImage;
    }
    setPokemonData(pokemonData) {
        this.pokemonName = pokemonData.name;
        this.pokemonImage = pokemonData.sprites.front_default;

    }


}