document.addEventListener('DOMContentLoaded', function () {
    const parsedUrl = new URL(window.location.href);
    const pokemonName = parsedUrl.searchParams.get('pokemon');
    const leftPart = document.getElementById('leftPart');
    const rigthPart = document.getElementById('rightPart');

    const h1 = document.getElementById('pokemonName');
    h1.innerText = pokemonName;

    fetch('https://pokeapi.co/api/v2/pokemon/' + pokemonName).then(response => {
        return response.json();
    }).then(data => {
        const audio = new Audio(data.cries.latest)
        audio.addEventListener("canplaythrough", (event) => {
            /* the audio is now playable; play it if permissions allow */
            audio.play();
        });
        fetch('https://pokeapi.co/api/v2/pokemon-species/' + pokemonName).then(response => {
            return response.json();
        }).then(dataBis => {
            console.log('data => ', data);
            console.log('dataBis => ', dataBis);
            const gif = document.createElement('img');
            gif.src = data.sprites.other.showdown.front_default;
            h1.appendChild(gif);
            // ---------------------------- PARTIE GAUCHE ----------------------------------------------
            // Image du Pokemon
            const img = document.createElement('img');
            img.src = data.sprites.other.dream_world.front_default;
            img.classList.add('imgPokemon');
            leftPart.appendChild(img);

            // Titre
            const h2 = document.createElement('h2');
            h2.innerText = "Statistiques"
            leftPart.appendChild(h2);

            // Statistique du pokemon
            const ulStat = document.createElement('ul');
            for (let index = 0; index < data.stats.length; index++) {
                const element = data.stats[index];

                const li = document.createElement('li');
                li.innerText = element.stat.name + ' : ' + element.base_stat;
                ulStat.appendChild(li);
            }
            leftPart.appendChild(ulStat);

            // ---------------------------- PARTIE DROITE -------------------------------------------
            // Description du pokemon
            const p = document.createElement('p');
            p.classList.add('descriptionPokemon');
            p.innerText = dataBis.flavor_text_entries[16].flavor_text.replaceAll('\n', ' ');
            rigthPart.appendChild(p);

            // Games dans lequel le pokemon est apparu
            const gamesUl = document.createElement('ul');
            for (let index = 0; index < data.game_indices.length; index++) {
                const element = data.game_indices[index];
                const li = document.createElement('li');
                li.addEventListener('click', function () {
                    window.location.href = 'pokemonsByGame.html?game=' + element.version.name;
                });
                li.innerText = element.version.name;
                li.classList.add(element.version.name);
                gamesUl.appendChild(li);
            }
            rigthPart.appendChild(gamesUl);

            // Taille et poids Pokemon
            const div = document.createElement('div');
            div.classList.add('infos');
            const divHeightAndWeight = document.createElement('div');
            const divAbilities = document.createElement('div');
            const h3Height = document.createElement('h3');
            h3Height.innerText = 'Taille';

            const pHeight = document.createElement('p');
            pHeight.innerText = data.height / 10 + ' m';

            const h3Weight = document.createElement('h3');
            h3Weight.innerText = 'Poids';

            const pWeight = document.createElement('p');
            pWeight.innerText = data.weight / 10 + ' kg';

            divHeightAndWeight.appendChild(h3Height);
            divHeightAndWeight.appendChild(pHeight);
            divHeightAndWeight.appendChild(h3Weight);
            divHeightAndWeight.appendChild(pWeight);

            div.appendChild(divHeightAndWeight);

            for (let index = 0; index < data.abilities.length; index++) {
                const element = data.abilities[index];
                console.log(element.ability.name);
                const p = document.createElement('p');
                p.innerText = element.ability.name;
                divAbilities.appendChild(p);
            }
            div.appendChild(divAbilities);
            console.log(data.height);
            console.log(data.weight);
            console.log(data.abilities);
            rigthPart.appendChild(div);

            const h3Types = document.createElement('h3');
            h3Types.innerText = 'Types';
            rigthPart.appendChild(h3Types);

            // Types du pokemon
            const ulTypes = document.createElement('ul');
            ulTypes.classList.add('types');
            const ulWeakness = document.createElement('ul');
            ulWeakness.classList.add('types');
            const ulStrengths = document.createElement('ul');
            ulStrengths.classList.add('types');

            for (let index = 0; index < data.types.length; index++) {
                const element = data.types[index];
                const li = document.createElement('li');
                li.innerText = element.type.name;
                li.classList.add(element.type.name);
                li.classList.add('liType');
                ulTypes.appendChild(li);
                fetch('https://pokeapi.co/api/v2/type/' + element.type.name).then(response => {
                    return response.json()
                }).then(dataTer => {
                    console.log(dataTer);
                    //  On boucle sur les faiblesses du type
                    for (let j = 0; j < dataTer.damage_relations.double_damage_from.length; j++) {
                        const element = dataTer.damage_relations.double_damage_from[j];
                        const liWeakness = document.createElement('li');
                        liWeakness.innerText = element.name;
                        liWeakness.classList.add(element.name);
                        liWeakness.classList.add('liType');
                        ulWeakness.appendChild(liWeakness);
                    }

                    for (let index = 0; index < dataTer.damage_relations.double_damage_to.length; index++) {
                        const element = dataTer.damage_relations.double_damage_to[index];
                        const liStrength = document.createElement('li');
                        liStrength.innerText = element.name;
                        liStrength.classList.add(element.name);
                        liStrength.classList.add('liType');
                        ulStrengths.appendChild(liStrength);
                    }
                    // On boucle sur les points fort du type

                })
            }

            // fetch('https://pokeapi.co/api/v2/type/' + data.types[0].type.name).then(response => {
            //     return response.json()
            // }).then(dataTer => {
            //     console.log(dataTer);
            // })
            rigthPart.appendChild(ulTypes);
            const h3Weeakness = document.createElement('h3');
            h3Weeakness.innerText = 'Faiblesses';
            rigthPart.appendChild(h3Weeakness);
            rigthPart.appendChild(ulWeakness);

            const h3Strengths = document.createElement('h3');
            h3Strengths.innerText = 'Points forts';
            rigthPart.appendChild(h3Strengths);
            rigthPart.appendChild(ulStrengths);

        })
    })
})