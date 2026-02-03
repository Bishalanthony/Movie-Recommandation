// TMDB API Configuration
// You need to get your own API key from https://www.themoviedb.org/settings/api
const API_KEY = '2c2833aaf3c7586f53d26dba5af740d1'; // Replace with your API key
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Cache for movies
let movieCache = {
    trending: [],
    topRated: [],
    action: [],
    comedy: [],
    drama: [],
    recommendations: []
};

// User preferences for recommendations
let userPreferences = {
    watchedMovies: [],
    likedGenres: [],
    watchlist: []
};

// Initialize the app
window.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    setupScrollListener();
});

async function initializeApp() {
    if (API_KEY === 'YOUR_TMDB_API_KEY_HERE') {
        alert('Please add your TMDB API key in script.js file. Get it from https://www.themoviedb.org/settings/api');
        return;
    }
    
    showLoading();
    try {
        await Promise.all([
            loadTrendingMovies(),
            loadTopRatedMovies(),
            loadMoviesByGenre(28, 'action-movies'), // Action
            loadMoviesByGenre(35, 'comedy-movies'), // Comedy
            loadMoviesByGenre(18, 'drama-movies'), // Drama
        ]);
        await loadFeaturedMovie();
        loadRecommendations();
    } catch (error) {
        console.error('Error initializing app:', error);
    }
    hideLoading();
}

// API Fetch Functions
async function fetchFromAPI(endpoint) {
    const url = `${BASE_URL}${endpoint}${endpoint.includes('?') ? '&' : '?'}api_key=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`API Error: ${response.status}`);
    return await response.json();
}

async function loadTrendingMovies() {
    const data = await fetchFromAPI('/trending/movie/week');
    movieCache.trending = data.results;
    displayMovies(data.results, 'trending-movies');
}

async function loadTopRatedMovies() {
    const data = await fetchFromAPI('/movie/top_rated');
    movieCache.topRated = data.results;
    displayMovies(data.results, 'top-rated-movies');
}

async function loadMoviesByGenre(genreId, containerId) {
    const data = await fetchFromAPI(`/discover/movie?with_genres=${genreId}&sort_by=popularity.desc`);
    movieCache[containerId.replace('-movies', '')] = data.results;
    displayMovies(data.results, containerId);
}

async function loadFeaturedMovie() {
    const featured = movieCache.trending[0];
    if (featured) {
        window.featuredMovie = featured;
        const heroSection = document.getElementById('heroSection');
        heroSection.style.backgroundImage = `url(${IMAGE_BASE_URL}/original${featured.backdrop_path})`;
        document.getElementById('heroTitle').textContent = featured.title;
        document.getElementById('heroDescription').textContent = featured.overview;
    }
}

function displayMovies(movies, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    movies.slice(0, 20).forEach(movie => {
        const movieCard = createMovieCard(movie);
        container.appendChild(movieCard);
    });
}

function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.onclick = () => showMovieDetails(movie);
    
    const posterPath = movie.poster_path 
        ? `${IMAGE_BASE_URL}/w500${movie.poster_path}` 
        : 'https://via.placeholder.com/500x750?text=No+Image';
    
    card.innerHTML = `
        <img src="${posterPath}" alt="${movie.title}">
        <div class="movie-card-rating">⭐ ${movie.vote_average.toFixed(1)}</div>
        <div class="movie-card-title">${movie.title}</div>
    `;
    
    return card;
}

// Movie Details Modal
async function showMovieDetails(movie) {
    window.currentMovie = movie;
    showLoading();
    
    try {
        const details = await fetchFromAPI(`/movie/${movie.id}`);
        const credits = await fetchFromAPI(`/movie/${movie.id}/credits`);
        const similar = await fetchFromAPI(`/movie/${movie.id}/similar`);
        
        const modal = document.getElementById('movieModal');
        
        // Set backdrop
        const backdropPath = details.backdrop_path 
            ? `${IMAGE_BASE_URL}/original${details.backdrop_path}` 
            : `${IMAGE_BASE_URL}/original${details.poster_path}`;
        document.getElementById('modalBackdrop').src = backdropPath;
        
        // Set details
        document.getElementById('modalTitle').textContent = details.title;
        document.getElementById('modalRating').textContent = `⭐ ${details.vote_average.toFixed(1)}`;
        document.getElementById('modalYear').textContent = details.release_date ? details.release_date.split('-')[0] : 'N/A';
        document.getElementById('modalRuntime').textContent = details.runtime ? `${details.runtime} min` : 'N/A';
        document.getElementById('modalOverview').textContent = details.overview;
        
        // Set genres
        const genres = details.genres.map(g => g.name).join(', ');
        document.getElementById('modalGenres').textContent = genres;
        
        // Set cast
        const cast = credits.cast.slice(0, 5).map(c => c.name).join(', ');
        document.getElementById('modalCast').textContent = cast || 'N/A';
        
        // Set director
        const director = credits.crew.find(c => c.job === 'Director');
        document.getElementById('modalDirector').textContent = director ? director.name : 'N/A';
        
        // Display similar movies
        displayMovies(similar.results, 'similar-movies');
        
        modal.style.display = 'block';
        
        // Track for recommendations
        trackMovieView(movie);
    } catch (error) {
        console.error('Error loading movie details:', error);
    }
    
    hideLoading();
}

function closeModal() {
    document.getElementById('movieModal').style.display = 'none';
}

// Search Functionality
let searchTimeout;
function searchMovies(event) {
    if (event.key === 'Enter') {
        performSearch();
    } else {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            if (event.target.value.length > 2) {
                performSearch();
            }
        }, 500);
    }
}

async function performSearch() {
    const query = document.getElementById('searchInput').value.trim();
    if (!query) return;
    
    showLoading();
    try {
        const data = await fetchFromAPI(`/search/movie?query=${encodeURIComponent(query)}`);
        const resultsSection = document.getElementById('search-results-section');
        resultsSection.style.display = 'block';
        displayMovies(data.results, 'search-results');
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        console.error('Error searching movies:', error);
    }
    hideLoading();
}

// Recommendation System
function trackMovieView(movie) {
    // Add to watched movies
    if (!userPreferences.watchedMovies.find(m => m.id === movie.id)) {
        userPreferences.watchedMovies.push(movie);
    }
    
    // Update genre preferences
    if (movie.genre_ids) {
        movie.genre_ids.forEach(genreId => {
            const index = userPreferences.likedGenres.findIndex(g => g.id === genreId);
            if (index >= 0) {
                userPreferences.likedGenres[index].count++;
            } else {
                userPreferences.likedGenres.push({ id: genreId, count: 1 });
            }
        });
    }
    
    // Save to localStorage
    localStorage.setItem('userPreferences', JSON.stringify(userPreferences));
}

async function loadRecommendations() {
    // Load preferences from localStorage
    const saved = localStorage.getItem('userPreferences');
    if (saved) {
        userPreferences = JSON.parse(saved);
    }
    
    let recommendedMovies = [];
    
    if (userPreferences.likedGenres.length > 0) {
        // Sort genres by count
        userPreferences.likedGenres.sort((a, b) => b.count - a.count);
        const topGenre = userPreferences.likedGenres[0].id;
        
        try {
            const data = await fetchFromAPI(`/discover/movie?with_genres=${topGenre}&sort_by=vote_average.desc&vote_count.gte=100`);
            recommendedMovies = data.results.filter(movie => 
                !userPreferences.watchedMovies.find(w => w.id === movie.id)
            );
        } catch (error) {
            console.error('Error loading recommendations:', error);
        }
    }
    
    // Fallback to trending if no recommendations
    if (recommendedMovies.length === 0) {
        recommendedMovies = movieCache.trending.slice(5, 25);
    }
    
    movieCache.recommendations = recommendedMovies;
    displayMovies(recommendedMovies, 'recommended-movies');
}

// Watchlist
function addToWatchlist(movie) {
    if (!userPreferences.watchlist.find(m => m.id === movie.id)) {
        userPreferences.watchlist.push(movie);
        localStorage.setItem('userPreferences', JSON.stringify(userPreferences));
        alert(`${movie.title} added to your watchlist!`);
    } else {
        alert(`${movie.title} is already in your watchlist!`);
    }
}

function playMovie() {
    alert('This is a demo system. In a real application, this would play the movie trailer or redirect to the streaming service.');
}

// UI Helpers
function showLoading() {
    document.getElementById('loadingSpinner').style.display = 'block';
}

function hideLoading() {
    document.getElementById('loadingSpinner').style.display = 'none';
}

function showSection(section) {
    const sectionMap = {
        'trending': 'trending-section',
        'top-rated': 'top-rated-section',
        'action': 'action-section',
        'comedy': 'comedy-section'
    };
    
    const element = document.getElementById(sectionMap[section]);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function setupScrollListener() {
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('movieModal');
    if (event.target === modal) {
        closeModal();
    }
}