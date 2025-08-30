import { useState, useEffect, useCallback, useRef } from 'react';
import Header from './components/Header';
import CategoryTabs from './components/CategoryTabs';
import Filters from './components/Filters';
import MovieGrid from './components/MovieGrid';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import NoResults from './components/NoResults';
import BackToTop from './components/BackToTop';
import MovieModal from './components/MovieModal';
import { fetchMovies, fetchGenres, searchMovies } from './services/tmdbApi';
import { MyFilter } from './utils/customFilter';

function App() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [currentCategory, setCurrentCategory] = useState('now_playing');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [genres, setGenres] = useState([]);
  const [filters, setFilters] = useState({
    year: '',
    genre: ''
  });
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchHistory, setSearchHistory] = useState([]);
  const [showSearchHistory, setShowSearchHistory] = useState(false);

  const observerRef = useRef();
  const lastMovieElementRef = useRef();

  // Load initial data
  useEffect(() => {
    loadGenres();
    loadMovies();
  }, []);

  // Load movies when category changes
  useEffect(() => {
    if (searchQuery === '') {
      setCurrentPage(1);
      loadMovies();
    }
  }, [currentCategory]);

  // Apply filters when they change
  useEffect(() => {
    applyFilters();
  }, [movies, filters]);

  // Load genres
  const loadGenres = async () => {
    try {
      const genresData = await fetchGenres();
      setGenres(genresData);
    } catch (err) {
      console.error('Error loading genres:', err);
    }
  };

  // Load movies
  const loadMovies = async (page = 1, append = false) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchMovies(currentCategory, page);
      
      if (append) {
        setMovies(prev => [...prev, ...data.results]);
      } else {
        setMovies(data.results);
      }
      
      setTotalPages(data.total_pages);
      setCurrentPage(page);
    } catch (err) {
      setError('Failed to load movies. Please try again.');
      console.error('Error loading movies:', err);
    } finally {
      setLoading(false);
    }
  };

  // Search movies
  const searchMoviesHandler = async (query, page = 1, append = false) => {
    if (!query.trim()) {
      loadMovies();
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const data = await searchMovies(query, page);
      
      if (append) {
        setMovies(prev => [...prev, ...data.results]);
      } else {
        setMovies(data.results);
      }
      
      setTotalPages(data.total_pages);
      setCurrentPage(page);
      
      // Add to search history
      if (query && !searchHistory.includes(query)) {
        const newHistory = [query, ...searchHistory.slice(0, 4)];
        setSearchHistory(newHistory);
        localStorage.setItem('movieSearchHistory', JSON.stringify(newHistory));
      }
    } catch (err) {
      setError('Failed to search movies. Please try again.');
      console.error('Error searching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  // Apply custom filters
  const applyFilters = () => {
    if (!filters.year && !filters.genre) {
      setFilteredMovies(movies);
      return;
    }

    const filtered = MyFilter(movies, (movie) => {
      const yearMatch = !filters.year || 
        movie.Year === filters.year;
      
      const genreMatch = !filters.genre || 
        movie.Genre && movie.Genre.toLowerCase().includes(
          genres.find(g => g.id === parseInt(filters.genre))?.name.toLowerCase() || ''
        );
      
      return yearMatch && genreMatch;
    });

    setFilteredMovies(filtered);
  };

  // Handle category change
  const handleCategoryChange = (category) => {
    setCurrentCategory(category);
    setSearchQuery('');
    setFilters({ year: '', genre: '' });
  };

  // Handle search
  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
    searchMoviesHandler(query);
  };

  // Handle filter change
  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  // Clear filters
  const clearFilters = () => {
    setFilters({ year: '', genre: '' });
  };

  // Load more movies (infinite scroll)
  const loadMore = useCallback(() => {
    if (loading || currentPage >= totalPages) return;
    
    const nextPage = currentPage + 1;
    if (searchQuery) {
      searchMoviesHandler(searchQuery, nextPage, true);
    } else {
      loadMovies(nextPage, true);
    }
  }, [loading, currentPage, totalPages, searchQuery]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    if (loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (lastMovieElementRef.current) {
      observer.observe(lastMovieElementRef.current);
    }

    return () => {
      if (lastMovieElementRef.current) {
        observer.unobserve(lastMovieElementRef.current);
      }
    };
  }, [loading, loadMore]);

  // Load search history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('movieSearchHistory');
    if (savedHistory) {
      setSearchHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Handle movie click
  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    setShowModal(true);
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedMovie(null);
  };

  // Get unique years from movies
  const getUniqueYears = () => {
    const years = movies
      .map(movie => parseInt(movie.Year))
      .filter(year => !isNaN(year))
      .sort((a, b) => b - a);
    
    return [...new Set(years)];
  };

  return (
    <div>
      <Header 
        onSearch={handleSearch}
        searchHistory={searchHistory}
        showSearchHistory={showSearchHistory}
        setShowSearchHistory={setShowSearchHistory}
      />
      
      <main className="main">
        <div className="container">
          <CategoryTabs 
            currentCategory={currentCategory}
            onCategoryChange={handleCategoryChange}
          />
          
          <Filters 
            genres={genres}
            years={getUniqueYears()}
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={clearFilters}
          />
          
          {loading && movies.length === 0 && <LoadingSpinner />}
          {error && <ErrorMessage message={error} />}
          {!loading && !error && filteredMovies.length === 0 && movies.length > 0 && <NoResults />}
          
          <MovieGrid 
            movies={filteredMovies}
            onMovieClick={handleMovieClick}
            lastMovieElementRef={lastMovieElementRef}
          />
          
          {currentPage < totalPages && (
            <div className="load-more-container">
              <button 
                onClick={loadMore}
                disabled={loading}
                className="load-more-btn"
              >
                {loading ? 'Loading...' : 'Load More Movies'}
              </button>
            </div>
          )}
        </div>
      </main>
      
      <BackToTop />
      
      {showModal && selectedMovie && (
        <MovieModal 
          movie={selectedMovie}
          onClose={closeModal}
        />
      )}
    </div>
  );
}

export default App;