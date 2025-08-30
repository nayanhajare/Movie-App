const NoResults = () => {
  return (
    <div className="no-results">
      <i className="fas fa-search no-results-icon"></i>
      <p className="no-results-text">No movies found. Try a different search or filter.</p>
    </div>
  );
};

export default NoResults;
