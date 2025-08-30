// OMDb API Configuration
const API_BASE_URL = 'http://www.omdbapi.com';
const API_KEY = '37fcc0e2';

// Helper function to make API requests
const makeRequest = async (url) => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    if (data.Response === 'False') {
      throw new Error(data.Error || 'API request failed');
    }
    return data;
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// Popular movie titles for different categories
const POPULAR_MOVIES = {
  now_playing: [
    'Avatar: The Way of Water', 'Black Panther: Wakanda Forever', 'Top Gun: Maverick',
    'Jurassic World Dominion', 'Doctor Strange in the Multiverse of Madness',
    'Thor: Love and Thunder', 'Minions: The Rise of Gru', 'Lightyear',
    'The Batman', 'Uncharted', 'Sonic the Hedgehog 2', 'Fantastic Beasts: The Secrets of Dumbledore'
  ],
  popular: [
    'The Shawshank Redemption', 'The Godfather', 'The Dark Knight', 'Pulp Fiction',
    'Forrest Gump', 'Inception', 'The Matrix', 'Goodfellas', 'The Lord of the Rings: The Fellowship of the Ring',
    'Fight Club', 'Star Wars: Episode IV - A New Hope', 'The Lord of the Rings: The Return of the King'
  ],
  top_rated: [
    'The Shawshank Redemption', 'The Godfather', 'The Dark Knight', 'The Godfather Part II',
    '12 Angry Men', 'Schindler\'s List', 'The Lord of the Rings: The Return of the King',
    'Pulp Fiction', 'The Good, the Bad and the Ugly', 'Forrest Gump', 'Fight Club',
    'The Lord of the Rings: The Fellowship of the Ring'
  ],
  upcoming: [
    'Dune: Part Two', 'Avatar 3', 'Spider-Man: Across the Spider-Verse', 'Mission: Impossible 8',
    'Fast X', 'Indiana Jones and the Dial of Destiny', 'Guardians of the Galaxy Vol. 3',
    'The Flash', 'Aquaman and the Lost Kingdom', 'Transformers: Rise of the Beasts',
    'Elemental', 'Oppenheimer'
  ]
};

// Fetch movies by category (using popular movie titles)
export const fetchMovies = async (category = 'now_playing', page = 1) => {
  const movies = POPULAR_MOVIES[category] || POPULAR_MOVIES.now_playing;
  const startIndex = (page - 1) * 10;
  const endIndex = startIndex + 10;
  const pageMovies = movies.slice(startIndex, endIndex);
  
  const moviePromises = pageMovies.map(title => searchMovieByTitle(title));
  const movieResults = await Promise.allSettled(moviePromises);
  
  const successfulMovies = movieResults
    .filter(result => result.status === 'fulfilled' && result.value)
    .map(result => result.value);
  
  return {
    results: successfulMovies,
    total_pages: Math.ceil(movies.length / 10),
    page: page,
    total_results: movies.length
  };
};

// Search movies by title
export const searchMovies = async (query, page = 1) => {
  const url = `${API_BASE_URL}/?s=${encodeURIComponent(query)}&apikey=${API_KEY}&page=${page}&type=movie`;
  const data = await makeRequest(url);
  
  if (data.Search) {
    // Fetch detailed information for each movie
    const detailedMovies = await Promise.allSettled(
      data.Search.map(movie => fetchMovieDetails(movie.imdbID))
    );
    
    const successfulMovies = detailedMovies
      .filter(result => result.status === 'fulfilled' && result.value)
      .map(result => result.value);
    
    return {
      results: successfulMovies,
      total_pages: Math.ceil(parseInt(data.totalResults) / 10),
      page: page,
      total_results: parseInt(data.totalResults)
    };
  }
  
  return {
    results: [],
    total_pages: 0,
    page: page,
    total_results: 0
  };
};

// Search for a single movie by title
const searchMovieByTitle = async (title) => {
  try {
    const url = `${API_BASE_URL}/?t=${encodeURIComponent(title)}&apikey=${API_KEY}&type=movie`;
    const data = await makeRequest(url);
    return data;
  } catch (error) {
    console.error(`Failed to fetch movie: ${title}`, error);
    return null;
  }
};

// Fetch movie details by IMDB ID
export const fetchMovieDetails = async (imdbId) => {
  const url = `${API_BASE_URL}/?i=${imdbId}&apikey=${API_KEY}&plot=full`;
  return makeRequest(url);
};

// Get genres (OMDb doesn't have a genres endpoint, so we'll return common genres)
export const fetchGenres = async () => {
  return [
    { id: 28, name: 'Action' },
    { id: 12, name: 'Adventure' },
    { id: 16, name: 'Animation' },
    { id: 35, name: 'Comedy' },
    { id: 80, name: 'Crime' },
    { id: 99, name: 'Documentary' },
    { id: 18, name: 'Drama' },
    { id: 10751, name: 'Family' },
    { id: 14, name: 'Fantasy' },
    { id: 36, name: 'History' },
    { id: 27, name: 'Horror' },
    { id: 10402, name: 'Music' },
    { id: 9648, name: 'Mystery' },
    { id: 10749, name: 'Romance' },
    { id: 878, name: 'Science Fiction' },
    { id: 10770, name: 'TV Movie' },
    { id: 53, name: 'Thriller' },
    { id: 10752, name: 'War' },
    { id: 37, name: 'Western' }
  ];
};
