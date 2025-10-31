document.addEventListener('DOMContentLoaded', function () {
    const parsedUrl = new URL(window.location.href);
    const gameName = parsedUrl.searchParams.get('game');
    const pokemonsDiv = document.getElementById('pokemons');
    const searchInput = document.getElementById('search');
    let allPokemons = [];

    searchInput.addEventListener('input', function (e) {
        const filteredPokemon = allPokemons.filter(pokemon => {
            return pokemon.name.toLowerCase().includes(searchInput.value.toLowerCase());
        })
        displayPokemons(filteredPokemon);
    })

    fetch("https://pokeapi.co/api/v2/version/" + gameName).then(response => {
        return response.json();
    }).then(data => {
        console.log(data.version_group.url);
        fetch(data.version_group.url).then(response => {
            return response.json();
        }).then(dataBis => {
            fetch(dataBis.generation.url).then(response => {
                return response.json();
            }).then(dataTer => {
                displayPokemons(dataTer.pokemon_species);
                allPokemons = dataTer.pokemon_species;
            })
        });
    });

    function displayPokemons(pokemons) {
        pokemonsDiv.innerHTML = '';
        for (let index = 0; index < pokemons.length; index++) {
            const pokemon = pokemons[index];
            console.log(pokemon);

            const h2 = document.createElement('h2');
            h2.innerText = pokemon.name;
            const div = document.createElement('div');
            div.classList.add('card');
            div.id = 'pokemon-' + index;
            pokemonsDiv.appendChild(div);
            div.addEventListener('click', function () {
                window.location.href = "pokemonDetails.html?pokemon=" + pokemon.name;
            })
            fetch("https://pokeapi.co/api/v2/pokemon/" + pokemon.name).then(response => {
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