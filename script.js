const container = document.getElementById("pokemon-container");
const searchInput = document.getElementById("search");
const themeToggle = document.getElementById("theme-toggle");
let favorites =
  JSON.parse(localStorage.getItem("favorites")) || [];

const modal = document.getElementById("modal");
const modalContent = document.querySelector(".modal-content");
const pokeball = document.querySelector(".pokeball-animation");

const closeBtn = document.getElementById("close-btn");

const modalImg = document.getElementById("modal-img");
const modalName = document.getElementById("modal-name");
const modalId = document.getElementById("modal-id");
const modalType = document.getElementById("modal-type");
const modalHeight = document.getElementById("modal-height");
const modalWeight = document.getElementById("modal-weight");
const modalAbility = document.getElementById("modal-ability");
const modalDescription = document.getElementById("modal-description");

const totalPokemons = 151;

// Tradução dos tipos
const typeTranslations = {
  grass: "Planta",
  fire: "Fogo",
  water: "Água",
  bug: "Inseto",
  normal: "Normal",
  poison: "Veneno",
  electric: "Elétrico",
  ground: "Terra",
  fairy: "Fada",
  fighting: "Lutador",
  psychic: "Psíquico",
  rock: "Pedra",
  ghost: "Fantasma",
  ice: "Gelo",
  dragon: "Dragão",
  dark: "Sombrio",
  steel: "Metal",
  flying: "Voador"
};

const typeColors = {
  grass: "#78C850",
  fire: "#F08030",
  water: "#6890F0",
  bug: "#A8B820",
  normal: "#A8A878",
  poison: "#A040A0",
  electric: "#F8D030",
  ground: "#E0C068",
  fairy: "#EE99AC",
  fighting: "#C03028",
  psychic: "#F85888",
  rock: "#B8A038",
  ghost: "#705898",
  ice: "#98D8D8",
  dragon: "#7038F8",
  dark: "#705848",
  steel: "#B8B8D0",
  flying: "#A890F0"
};

// Buscar Pokémons na ordem da Pokédex
async function fetchPokemons() {

  for (let i = 1; i <= totalPokemons; i++) {

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
    const pokemon = await response.json();

    createCard(pokemon);
  }
}

function createCard(pokemon) {

  const card = document.createElement("div");
  card.classList.add("card");

// guardar dados para pesquisa
card.dataset.name = pokemon.name.toLowerCase();

card.dataset.name = pokemon.name.toLowerCase();

card.dataset.id = pokemon.id;

card.dataset.type = pokemon.types
  .map(type => {

    const english = type.type.name.toLowerCase();

    const portuguese =
      (
        typeTranslations[type.type.name] ||
        type.type.name
      ).toLowerCase();

    return `${english} ${portuguese}`;

  })
  .join(" ");

  const pokemonType = pokemon.types[0].type.name;

  const translatedType =
    typeTranslations[pokemonType] || pokemonType;

  // cor do tipo
  const cardColor =
    typeColors[pokemonType] || "#777";

  // aplicar cor
  card.style.background = `
    linear-gradient(145deg, ${cardColor}, #1e293b)
  `;

  const isFavorite = favorites.includes(pokemon.id);

card.innerHTML = `
  <button class="favorite-btn">
    ${isFavorite ? "⭐" : "☆"}
  </button>

  <p class="number">
    #${pokemon.id.toString().padStart(3, "0")}
  </p>

  <img src="${pokemon.sprites.other["official-artwork"].front_default}" alt="${pokemon.name}">

  <h2>${pokemon.name}</h2>

  <span class="type">${translatedType}</span>
`;

  card.addEventListener("click", () => {
    openModal(pokemon.id);
  });
const favoriteBtn = card.querySelector(".favorite-btn");

favoriteBtn.addEventListener("click", (event) => {

  // impedir abrir modal
  event.stopPropagation();

  const isFavorite =
    favorites.includes(pokemon.id);

  if (isFavorite) {

    favorites = favorites.filter(
      fav => fav !== pokemon.id
    );

    favoriteBtn.textContent = "☆";

  } else {

    favorites.push(pokemon.id);

    favoriteBtn.textContent = "⭐";
  }

  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );
});
  container.appendChild(card);
}

// Abrir modal
async function openModal(id) {

  modal.classList.remove("hidden");

  modalContent.classList.add("hidden-content");

  pokeball.style.display = "block";

  // Dados principais
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const pokemon = await response.json();

  // Dados da Pokédex
  const speciesResponse = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`);
  const species = await speciesResponse.json();

  // Descrição em português
  const description = species.flavor_text_entries.find(
    entry => entry.language.name === "pt"
  ) || species.flavor_text_entries.find(
    entry => entry.language.name === "en"
  );

  // Traduzir tipos
  const translatedTypes = pokemon.types.map(type =>
    typeTranslations[type.type.name] || type.type.name
  );

  // Traduzir habilidade
  const abilityResponse = await fetch(pokemon.abilities[0].ability.url);
  const abilityData = await abilityResponse.json();

  const abilityName =
    abilityData.names.find(name => name.language.name === "pt")?.name ||
    pokemon.abilities[0].ability.name;

const mainType = pokemon.types[0].type.name;

const modalColor =
  typeColors[mainType] || "#777";

// fundo do modal baseado no tipo
modalContent.style.background = `
  linear-gradient(145deg, ${modalColor}, #0f172a)
`;

// brilho externo
modalContent.style.boxShadow = `
  0 0 30px ${modalColor}
`;

  modalImg.src =
    pokemon.sprites.other["official-artwork"].front_default;

  modalName.textContent = pokemon.name;

  modalId.textContent = `#${pokemon.id}`;

  modalType.textContent = translatedTypes.join(", ");

  modalHeight.textContent = `${pokemon.height / 10} m`;

  modalWeight.textContent = `${pokemon.weight / 10} kg`;

  modalAbility.textContent = abilityName;

  modalDescription.textContent = description
    ? description.flavor_text.replace(/\f/g, " ")
    : "Descrição não encontrada.";

  // Espera animação
  setTimeout(() => {

    pokeball.style.display = "none";

    modalContent.classList.remove("hidden-content");

  }, 1000);
}

// Fechar modal
closeBtn.addEventListener("click", () => {

  modalContent.classList.add("hidden-content");

  pokeball.style.display = "block";

  pokeball.style.animation = "none";
  pokeball.offsetHeight;
  pokeball.style.animation = "openBall 1s forwards";

  setTimeout(() => {

    modal.classList.add("hidden");

  }, 900);
});

// Pesquisa em tempo real
searchInput.addEventListener("input", () => {

  const search = searchInput.value.toLowerCase();

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {

    const pokemonName = card.dataset.name;

    const pokemonType = card.dataset.type;

    const matches =
      pokemonName.includes(search) ||
      pokemonType.includes(search);

    card.style.display = matches
      ? "block"
      : "none";
  });

});

// alternar tema
themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light-theme");

  const isLight =
    document.body.classList.contains("light-theme");

  themeToggle.textContent = isLight
    ? "☀️ Tema Claro"
    : "🌙 Tema Escuro";

});

const showAllBtn = document.getElementById("show-all");

const showFavoritesBtn =
  document.getElementById("show-favorites");

// mostrar todos
showAllBtn.addEventListener("click", () => {

  const cards =
    document.querySelectorAll(".card");

  cards.forEach(card => {
    card.style.display = "block";
  });

  showAllBtn.classList.add("active-filter");

  showFavoritesBtn.classList.remove("active-filter");
});

// mostrar favoritos
showFavoritesBtn.addEventListener("click", () => {

  const cards =
    document.querySelectorAll(".card");

  cards.forEach(card => {

    const pokemonId =
      Number(card.dataset.id);

    const isFavorite =
      favorites.includes(pokemonId);

    card.style.display =
      isFavorite ? "block" : "none";
  });

  showFavoritesBtn.classList.add("active-filter");

  showAllBtn.classList.remove("active-filter");
});
fetchPokemons();