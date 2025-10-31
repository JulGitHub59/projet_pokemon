document.addEventListener('DOMContentLoaded', function () {
    const parsedUrl = new URL(window.location.href);
    const generationName = parsedUrl.searchParams.get('generation');

    const pokemonsDiv = document.getElementById('pokemons');
    const searchInput = document.getElementById('search');
    let allPokemons = [];

    searchInput.addEventListener('input', function (e) {
        const filteredPokemon = allPokemons.filter(pokemon => {
            const currentPokemon = pokemon.pokemon;
            return currentPokemon.name.toLowerCase().includes(searchInput.value.toLowerCase());
        })
        displayPokemons(filteredPokemon);
    })

    fetch("https://pokeapi.co/api/v2/generation/"+generationName).then(response => {
        return response.json();
    }).then(data => {
        allPokemons = data.pokemon_species;
        displayPokemons(allPokemons);
    })

    function displayPokemons(pokemons) {
        pokemonsDiv.innerHTML = '';
        for (let index = 0; index < pokemons.length; index++) {
            const pokemon = pokemons[index];
            
            const h2 = document.createElement('h2');
            h2.innerText = pokemon.name;
            const div = document.createElement('div');
            div.classList.add('card');
            div.id = 'pokemon-' + index;
            pokemonsDiv.appendChild(div);
            div.addEventListener('click', function () {
                window.location.href = "pokemonDetails.html?pokemon=" + pokemon.name;
            })
            fetch("https://pokeapi.co/api/v2/pokemon/"+pokemon.name).then(response => {
                return response.json();
            }).then(dataPokemon => {
                const img = document.createElement('img');
                if (dataPokemon.sprites.other.dream_world.front_default) {
                    img.src = dataPokemon.sprites.other.dream_world.front_default;
                } else if (dataPokemon.sprites.front_default) {
                    img.src = dataPokemon.sprites.front_default;
                } else {
                    img.src = '../Assets/logo.png';
                }
                div.appendChild(img);
                div.appendChild(h2);
            })
        }
    }

});