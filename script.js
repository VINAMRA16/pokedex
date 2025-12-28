
const pokeContainer = document.getElementById('pokedex-container');
const searchInput = document.getElementById('search');
const modal = document.getElementById('pokemon-modal');
const closeBtn = document.querySelector('.close-btn');
const themeToggleBtn = document.getElementById('theme-toggle');

const pokemonCount = 150; 

const colors = {
    fire: '#FDDFDF',
    grass: '#DEFDE0',
    electric: '#FCF7DE',
    water: '#DEF3FD',
    ground: '#f4e7da',
    rock: '#d5d5d4',
    fairy: '#fceaff',
    poison: '#98d7a5',
    bug: '#f8d5a3',
    dragon: '#97b3e6',
    psychic: '#eaeda1',
    flying: '#F5F5F5',
    fighting: '#E6E0D4',
    normal: '#F5F5F5'
};

const mainTypes = Object.keys(colors);

// Add this line at the top with other elements
const loader = document.getElementById('loader-wrapper');

const fetchPokemons = async () => {
    // 1. Show Loader initially (it's visible by default in HTML, but good practice)
    loader.style.display = 'flex';

    for (let i = 1; i <= pokemonCount; i++) {
        await getPokemon(i);
    }
    
    // 2. Hide Loader when loop finishes
    loader.style.opacity = '0'; // Start fade out
    
    // Wait 0.5s for fade animation, then remove from screen
    setTimeout(() => {
        loader.style.display = 'none';
    }, 300);
};

const getPokemon = async (id) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    const res = await fetch(url);
    const data = await res.json();
    createPokemonCard(data);
};

// 2. Create Card
const createPokemonCard = (pokemon) => {
    const pokemonEl = document.createElement('div');
    pokemonEl.classList.add('pokemon-card');

    const name = pokemon.name[0].toUpperCase() + pokemon.name.slice(1);
    const id = pokemon.id.toString().padStart(3, '0');
    
    const poke_types = pokemon.types.map(type => type.type.name);
    const type = mainTypes.find(type => poke_types.indexOf(type) > -1);
    

    const pokemonInnerHTML = `
        <div class="img-container">
            <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png" alt="${name}">
        </div>
        <div class="info">
            <span class="number">#${id}</span>
            <h3 class="name">${name}</h3>
            <small class="type">Type: <span>${type || 'Normal'}</span></small>
        </div>
    `;

    pokemonEl.innerHTML = pokemonInnerHTML;

    pokemonEl.addEventListener('click', () => {
        openModal(pokemon);
    });

    pokeContainer.appendChild(pokemonEl);
};

// 3. Search
searchInput.addEventListener('input', (e) => {
    const searchValue = e.target.value.toLowerCase();
    const pokemonCards = document.querySelectorAll('.pokemon-card');

    pokemonCards.forEach((card) => {
        const name = card.querySelector('.name').innerText.toLowerCase();
        if (name.includes(searchValue)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

// 4. Modal
function openModal(pokemon) {
    const name = pokemon.name[0].toUpperCase() + pokemon.name.slice(1);
    const id = pokemon.id.toString().padStart(3, '0');
    
    document.getElementById('modal-name').innerText = name;
    document.getElementById('modal-id').innerText = `#${id}`;
    document.getElementById('modal-img').src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;
    
    document.getElementById('modal-height').innerText = pokemon.height / 10;
    document.getElementById('modal-weight').innerText = pokemon.weight / 10;

    const hp = pokemon.stats[0].base_stat;
    const attack = pokemon.stats[1].base_stat;
    const defense = pokemon.stats[2].base_stat;

    document.getElementById('modal-hp').style.width = `${Math.min((hp/200)*100, 100)}%`;
    document.getElementById('modal-attack').style.width = `${Math.min((attack/200)*100, 100)}%`;
    document.getElementById('modal-defense').style.width = `${Math.min((defense/200)*100, 100)}%`;

    modal.style.display = 'flex';
}

closeBtn.onclick = () => {
    modal.style.display = 'none';
};

window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
};

// --- 5. THEME TOGGLE LOGIC ---
themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        themeToggleBtn.innerText = '☀️ Light Mode';
    } else {
        themeToggleBtn.innerText = '🌙 Dark Mode';
    }
});

fetchPokemons();