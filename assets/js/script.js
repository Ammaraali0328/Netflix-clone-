document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    renderHero();
    renderRows();
    setupEventListeners();
}

/**
 * Renders the Hero/Billboard section using data from data.js
 */
function renderHero() {
    const heroData = window.netflixData.hero;
    const heroSection = document.getElementById('hero');
    const heroTitleImg = document.getElementById('hero-title-img');
    const heroDesc = document.getElementById('hero-desc');

    // Set background image
    heroSection.style.backgroundImage = `url('${heroData.image}')`;

    // Set text logo or fallback to text if image fails (using image here for simplicity)
    heroTitleImg.src = heroData.logo;
    heroTitleImg.alt = heroData.title;

    // Set description
    heroDesc.innerText = heroData.description;

    // Hero Play Button Logic
    const heroPlayBtn = heroSection.querySelector('.btn-primary');
    heroPlayBtn.onclick = () => openModal(heroData, true); // Auto-play true

    // Hero More Info Logic
    const heroInfoBtn = heroSection.querySelector('.btn-secondary');
    heroInfoBtn.onclick = () => openModal(heroData, false);
}

/**
 * Renders all movie rows based on categories
 */
function renderRows() {
    const container = document.getElementById('movies-container');
    const categories = window.netflixData.categories;

    categories.forEach(category => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'row';

        const title = document.createElement('h2');
        title.className = 'row-title';
        title.innerText = category.title;

        const postersDiv = document.createElement('div');
        postersDiv.className = 'row-posters';

        category.movies.forEach(movie => {
            const img = document.createElement('img');
            img.className = `row-poster ${category.isLarge ? 'row-poster-large' : ''}`;
            img.src = movie.image;
            img.alt = movie.title;
            img.loading = 'lazy'; // Performance boost

            // Add click event for modal
            img.addEventListener('click', () => openModal(movie));

            postersDiv.appendChild(img);
        });

        rowDiv.appendChild(title);
        rowDiv.appendChild(postersDiv);
        container.appendChild(rowDiv);
    });
}

/**
 * Navbar scroll effect
 */
function setupEventListeners() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Close modal on outside click
    const modalOverlay = document.getElementById('modal-overlay');
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // --- Search Logic ---
    const searchIcon = document.getElementById('search-icon');
    const searchInput = document.getElementById('search-input');
    const moviesContainer = document.getElementById('movies-container');
    const searchResults = document.getElementById('search-results');
    const heroSection = document.getElementById('hero');

    // Toggle Search Bar
    searchIcon.addEventListener('click', () => {
        if (searchInput.classList.contains('active')) {
            if (searchInput.value.length > 0) {
                // Clear search if open and has value
                searchInput.value = '';
                performSearch('');
            } else {
                // Close
                searchInput.classList.remove('active');
            }
        } else {
            searchInput.classList.add('active');
            searchInput.focus();
        }
    });

    // Real-time Search
    searchInput.addEventListener('input', (e) => {
        performSearch(e.target.value);
    });

    function performSearch(query) {
        if (!query.trim()) {
            // Restore default view
            moviesContainer.classList.remove('hidden');
            heroSection.classList.remove('hidden');
            searchResults.classList.add('hidden');
            searchResults.innerHTML = '';
            return;
        }

        // Hide main view
        moviesContainer.classList.add('hidden');
        heroSection.classList.add('hidden');
        searchResults.classList.remove('hidden');

        // Prepare Searchable Data
        const allMovies = [];

        // 1. Add Hero Content
        const hero = window.netflixData.hero;
        if (hero) {
            allMovies.push({
                id: hero.id,
                title: hero.title,
                image: hero.image,
                // Combine relevant fields for search
                _searchTerms: `${hero.title} ${hero.genre} ${hero.description}`.toLowerCase()
            });
        }

        // 2. Add Category Movies
        window.netflixData.categories.forEach(cat => {
            const catTitle = cat.title.toLowerCase();
            cat.movies.forEach(movie => {
                allMovies.push({
                    ...movie,
                    _searchTerms: `${movie.title} ${catTitle}`.toLowerCase()
                });
            });
        });

        // 3. De-duplicate by ID
        const uniqueMoviesMap = new Map();
        allMovies.forEach(movie => {
            if (!uniqueMoviesMap.has(movie.id)) {
                uniqueMoviesMap.set(movie.id, movie);
            }
        });
        const uniqueMovies = Array.from(uniqueMoviesMap.values());

        // 4. Filter
        const lowerQuery = query.toLowerCase();
        const results = uniqueMovies.filter(movie =>
            movie._searchTerms.includes(lowerQuery)
        );

        renderSearchResults(results);
    }

    function renderSearchResults(results) {
        searchResults.innerHTML = '';
        if (results.length === 0) {
            searchResults.innerHTML = '<div class="no-results">No movies found matching your search.</div>';
            return;
        }

        results.forEach(movie => {
            const container = document.createElement('div');
            container.className = 'search-result-item';
            container.addEventListener('click', () => openModal(movie));

            const img = document.createElement('img');
            img.className = 'row-poster row-poster-large';
            img.style.margin = '0';
            img.style.width = '100%';
            img.style.height = 'auto'; // Ensure ratio is maintained
            img.src = movie.image;
            img.alt = movie.title;

            // Remove the specific hover transform from the image since the container handles it now
            // or let it stack. Let's reset the scale on the image to avoid double scaling if needed
            // but 'row-poster' class has it. Let's just override inline if it looks weird, 
            // but for now let's leave it, standard Netflix card scaling is on the image usually.
            // Actually, we moved scaling to .search-result-item in CSS.
            // Let's force img to NOT scale individually to be clean.
            img.style.transform = 'none';

            const title = document.createElement('p');
            title.innerText = movie.title;
            title.className = 'search-result-title';

            container.appendChild(img);
            container.appendChild(title);
            searchResults.appendChild(container);
        });
    }
}

// --- Modal Logic ---

function openModal(movie, autoPlay = false) {
    const modalOverlay = document.getElementById('modal-overlay');
    const modalContentArea = document.getElementById('modal-content-area');
    const videoContainer = document.getElementById('video-container');
    const modalVideo = document.getElementById('modal-video');

    // Reset View
    modalContentArea.classList.remove('hidden');
    videoContainer.classList.add('hidden');
    modalVideo.pause();
    modalVideo.src = ''; // Clear source

    const modalBanner = document.getElementById('modal-banner');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalPlayBtn = document.getElementById('modal-play-btn');

    // Populate Data
    modalBanner.style.backgroundImage = `url('${movie.image}')`;
    modalTitle.innerText = movie.title;

    // In a real app, we'd fetch specific details. Here we use generic or reuse existing
    modalDesc.innerText = movie.description || `Experience the drama and excitement of ${movie.title}. This film has captivated audiences worldwide with its stunning visuals and compelling storytelling.`;

    // Play Button Logic Helper
    const playVideo = () => {
        if (movie.videoUrl) {
            modalContentArea.classList.add('hidden');
            videoContainer.classList.remove('hidden');
            modalVideo.src = movie.videoUrl;
            modalVideo.play();
        } else {
            alert('Sorry, no video available for ' + movie.title + ' in this demo.');
        }
    };

    modalPlayBtn.onclick = playVideo;

    // Show Modal
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop background scrolling

    // AutoPlay Check
    if (autoPlay) {
        playVideo();
    }
}

function closeModal() {
    const modalOverlay = document.getElementById('modal-overlay');
    const modalVideo = document.getElementById('modal-video');

    // Stop Video
    modalVideo.pause();
    modalVideo.src = '';

    modalOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Restore background scrolling
}

// Expose closeModal to window for the X button
window.closeModal = closeModal;
