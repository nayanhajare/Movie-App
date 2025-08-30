const Filters = ({ genres, years, filters, onFilterChange, onClearFilters }) => {
  return (
    <div className="filters">
      <div className="filter-group">
        <label htmlFor="yearFilter" className="filter-label">Year:</label>
        <select 
          id="yearFilter"
          value={filters.year}
          onChange={(e) => onFilterChange('year', e.target.value)}
          className="filter-select"
        >
          <option value="">All Years</option>
          {years.map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>
      
      <div className="filter-group">
        <label htmlFor="genreFilter" className="filter-label">Genre:</label>
        <select 
          id="genreFilter"
          value={filters.genre}
          onChange={(e) => onFilterChange('genre', e.target.value)}
          className="filter-select"
        >
          <option value="">All Genres</option>
          {genres.map(genre => (
            <option key={genre.id} value={genre.id}>{genre.name}</option>
          ))}
        </select>
      </div>
      
      <button 
        onClick={onClearFilters}
        className="clear-filters-btn"
      >
        Clear Filters
      </button>
    </div>
  );
};

export default Filters;
