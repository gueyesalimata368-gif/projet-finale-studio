// Base de données locale de films pour simuler une API
const moviesData = [
    {
        title: "Inception",
        genre: "Sci-Fi",
        rating: "8.8",
        desc: "Un voleur qualifié s'approprie des secrets précieux des tréfonds du subconscient pendant que sa cible rêve.",
        image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80"
    },
    {
        title: "The Dark Knight",
        genre: "Action",
        rating: "9.0",
        desc: "Batman entreprend de démanteler les organisations criminelles qui infestent les rues de Gotham.",
        image: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=500&q=80"
    },
    {
        title: "Interstellar",
        genre: "Sci-Fi",
        rating: "8.6",
        desc: "Une équipe d'explorateurs voyage au-delà de cette galaxie pour savoir si l'homme peut vivre ailleurs.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&q=80"
    },
    {
        title: "Gladiator",
        genre: "Action",
        rating: "8.5",
        desc: "Un général romain déchu cherche à se venger du fils corrompu de l'empereur qui a massacré sa famille.",
        image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=500&q=80"
    },
    {
        title: "The Joker",
        genre: "Drame",
        rating: "8.4",
        desc: "À Gotham, Arthur Fleck, humoriste méprisé, bascule progressivement dans la folie pour devenir le Joker.",
        image: "https://images.unsplash.com/photo-1601513525393-039382c73839?w=500&q=80"
    },
    {
        title: "Parasite",
        genre: "Drame",
        rating: "8.6",
        desc: "Toute la famille de Ki-taek est au chômage. Elle s'intéresse de près au train de vie de la richissime famille Park.",
        image: "https://images.unsplash.com/photo-1568832359672-e36cf5d74f54?w=500&q=80"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const moviesContainer = document.getElementById("movies-container");
    const searchInput = document.getElementById("search-input");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const themeToggleBtn = document.getElementById("theme-toggle");
    const htmlElement = document.documentElement;

    let activeGenre = "all";
    let searchQuery = "";

    // 1. FONCTION DE RENDU DYNAMIQUE DES CARTES
    function displayMovies() {
        moviesContainer.innerHTML = ""; // Vide le conteneur

        // Filtrage croisé (Recherche textuelle + Catégorie)
        const filteredMovies = moviesData.filter(movie => {
            const matchesGenre = activeGenre === "all" || movie.genre === activeGenre;
            const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesGenre && matchesSearch;
        });

        if (filteredMovies.length === 0) {
            moviesContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">Aucun film ne correspond à votre recherche.</p>`;
            return;
        }

        // Création et injection des cartes avec délai d'animation (Staggered effect)
        filteredMovies.forEach((movie, index) => {
            const card = document.createElement("div");
            card.className = "movie-card";
            card.style.animationDelay = `${index * 0.08}s`; // Effet cascade fluide

            card.innerHTML = `
                <div class="movie-img-box">
                    <img src="${movie.image}" alt="${movie.title}">
                    <span class="rating-badge"><i class="fas fa-star"></i> ${movie.rating}</span>
                </div>
                <div class="movie-info">
                    <span class="movie-genre">${movie.genre}</span>
                    <h3 class="movie-title">${movie.title}</h3>
                    <p class="movie-desc">${movie.desc}</p>
                </div>
            `;
            moviesContainer.appendChild(card);
        });
    }

    // 2. GESTION DE LA RECHERCHE EN TEMPS RÉEL
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        displayMovies();
    });

    // 3. GESTION DES BOUTONS DE FILTRE PAR GENRE
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeGenre = btn.getAttribute("data-genre");
            displayMovies();
        });
    });

    // 4. GESTION UNIQUE DU MODE CLAIR / SOMBRE
    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = htmlElement.getAttribute("data-theme");
        const newTheme = currentTheme === "light" ? "dark" : "light";
        
        htmlElement.setAttribute("data-theme", newTheme);
        themeToggleBtn.querySelector("i").className = newTheme === "dark" ? "fas fa-sun" : "fas fa-moon";
        localStorage.setItem("cinebrowse-theme", newTheme);
    });

    // Initialisation du thème sauvegardé
    const savedTheme = localStorage.getItem("cinebrowse-theme") || "light";
    htmlElement.setAttribute("data-theme", savedTheme);
    themeToggleBtn.querySelector("i").className = savedTheme === "dark" ? "fas fa-sun" : "fas fa-moon";

    // Lancement du premier affichage
    displayMovies();
});