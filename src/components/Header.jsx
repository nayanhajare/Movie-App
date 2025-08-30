import { useState, useRef, useEffect } from 'react';

const Header = ({ onSearch, searchHistory, showSearchHistory, setShowSearchHistory }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [debounceTimer, setDebounceTimer] = useState(null);
  const searchRef = useRef(null);

  // Debounced search
  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    // Clear existing timer
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    // Set new timer
    const newTimer = setTimeout(() => {
      onSearch(query);
    }, 500);

    setDebounceTimer(newTimer);
  };

  // Handle search history click
  const handleHistoryClick = (query) => {
    setSearchQuery(query);
    onSearch(query);
    setShowSearchHistory(false);
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery('');
    onSearch('');
    setShowSearchHistory(false);
  };

  // Close search history when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchHistory(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <h1 className="logo">
            <i className="fas fa-film"></i>Movie Explorer
          </h1>
          
          {/* Search Bar */}
          <div className="search-container" ref={searchRef}>
            <input 
              type="text" 
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => setShowSearchHistory(true)}
              placeholder="Search movies..."
              className="search-input"
            />
            <i className="fas fa-search search-icon"></i>
            
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="clear-search"
              >
                <i className="fas fa-times"></i>
              </button>
            )}
            
            {/* Search History Dropdown */}
            {showSearchHistory && searchHistory.length > 0 && (
              <div className="search-history">
                <div className="search-history-header">
                  Recent Searches
                </div>
                {searchHistory.map((query, index) => (
                  <button
                    key={index}
                    onClick={() => handleHistoryClick(query)}
                    className="search-history-item"
                  >
                    <i className="fas fa-history"></i>
                    {query}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
