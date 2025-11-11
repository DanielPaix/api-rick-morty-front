// URL base da API
const API_URL = "https://rickandmortyapi.com/api/character";

// Função principal: buscar personagens
async function fetchCharacters() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        renderCharacters(data.results);
    } catch (error) {
        console.error("Erro ao buscar personagens:", error);
    }
}

// Função que cria os cards dinamicamente
// Função para traduzir o status
function traduzirStatus(status) {
    const mapa = {
        Alive: "Vivo",
        Dead: "Morto",
        unknown: "Desconhecido"
    };
    return mapa[status] || status;
}

// Função para traduzir a espécie
function traduzirEspecie(species) {
    const mapa = {
        Human: "Humano",
        Alien: "Alienígena",
        Humanoid: "Humanoide",
        Robot: "Robô",
        Animal: "Animal",
        "Mythological Creature": "Criatura Mitológica",
        unknown: "Desconhecida"
    };
    return mapa[species] || species;
}


function renderCharacters(characters) {
    const container = document.getElementById("characters-container");
    container.innerHTML = ""; // limpa o container

    characters.forEach(character => {
        const card = document.createElement("div");
        card.classList.add("card");

        const img = document.createElement("img");
        img.src = character.image;
        img.alt = character.name;

        const content = document.createElement("div");
        content.classList.add("card-content");

        const name = document.createElement("h3");
        name.textContent = character.name;

        const status = document.createElement("p");
        status.textContent = `Status: ${traduzirStatus(character.status)}`;


        const species = document.createElement("p");
        species.textContent = `Espécie: ${traduzirEspecie(character.species)}`;


        content.appendChild(name);
        content.appendChild(status);
        content.appendChild(species);
        card.appendChild(img);
        card.appendChild(content);
        container.appendChild(card);
    });
}

// Chama a função ao carregar a página
fetchCharacters();
