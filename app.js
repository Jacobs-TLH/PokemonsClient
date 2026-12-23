const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const pokemonList = document.getElementById("pokemonList");

searchBtn.addEventListener("click", searchPokemon);
searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchPokemon();
    }
});

function searchPokemon() {

    const name = searchInput.value.trim().toLowerCase();

    if (name === "") {
        message.textContent = "Please enter a Pokemon name";
        return;
    }

    const url = "https://pokeapi.co/api/v2/pokemon/" + name;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Pokemon not found");
            }
            return response.json();
        })
        .then(data => {
            console.log("Pokemon type:", data.types[0].type.name);
            message.textContent = "";
            displayPokemon(data);
        })
        .catch(error => {
            message.textContent = error.message;
        });
}

function displayPokemon(pokemon) {
    const type = pokemon.types[0].type.name;
    const typeClasses = {
        bug: "card--bug",
        dark: "card--dark",
        dragon: "card--dragon",
        electric: "card--electric",
        fairy: "card--fairy",
        fighting: "card--fighting",
        fire: "card--fire",
        flying: "card--flying",
        ghost: "card--ghost",
        grass: "card--grass",
        ground: "card--ground",
        ice: "card--ice",
        normal: "card--normal",
        poison: "card--poison",
        psychic: "card--psychic",
        rock: "card--rock",
        steel: "card--steel",
        water: "card--water"
    };
    const typeClass = typeClasses[type] || "";

    pokemonList.innerHTML = `
        <div class="card ${typeClass}">
            <h2>${pokemon.name}</h2>
            <img src="${pokemon.sprites.front_default}"
                 alt="${pokemon.name}">
            <p>ID: ${pokemon.id}</p>
            <p>Height: ${pokemon.height / 10} m</p>
            <p>Weight: ${pokemon.weight / 10} kg</p>
            <p>Type: ${type}</p>
        </div>
    `;
}