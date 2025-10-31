document.addEventListener('DOMContentLoaded', function() {
    const gamesUl = document.getElementById('games');
    const typesUl = document.getElementById('types');
    const generationUl = document.getElementById('generations');

    fetch('https://pokeapi.co/api/v2/version?limit=100').then(response => {
        return response.json();
    }).then(data => {
        for (let index = 0; index < data.results.length; index++) {
            const element = data.results[index];
            const li = document.createElement('li');
            li.addEventListener('click', function(){
                window.location.href = 'pokemonsByGame.html?game=' + element.name;
            });
            li.innerText = element.name;
            gamesUl.appendChild(li);
        }
    })

    fetch('https://pokeapi.co/api/v2/type?limit=100').then(response => {
        return response.json();
    }).then(data => {
        for (let index = 0; index < data.results.sort((a, b)=> a.name.localeCompare(b.name)).length; index++) {
            const element = data.results[index];
            const li = document.createElement('li');
            li.innerText = element.name;
            li.addEventListener('click', function(){
                window.location.href = 'pokemonsByType.html?type=' + element.name;
            });
            typesUl.appendChild(li);
        }
    })

    fetch('https://pokeapi.co/api/v2/generation?limit=100').then(response => {
        return response.json();
    }).then(data => {
        console.log(data);
        
        for (let index = 0; index < data.results.sort((a, b)=> a.name.localeCompare(b.name)).length; index++) {
            const element = data.results[index];
            const li = document.createElement('li');
            li.innerText = element.name;
            li.addEventListener('click', function(){
                window.location.href = 'pokemonsByGeneration.html?generation=' + element.name;
            });
            generationUl.appendChild(li);
        }
    })
});