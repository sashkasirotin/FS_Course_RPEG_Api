class pokemonServiceGateway {
    constructor() {

    }
    getPokemonData = async function (pokemonId) {
        try {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}/`).then(r => r.json());
            if (!response) {
                throw new error('user call failed')
            }

            return { response }
        } catch (error) {
            console.error("user api error")
            throw new error("api badGateway", error.status)
        }
    }
}
