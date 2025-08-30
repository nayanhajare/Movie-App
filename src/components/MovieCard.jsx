const MovieCard = ({ movie, onClick }) => {
  const posterUrl = movie.Poster && movie.Poster !== 'N/A' 
    ? movie.Poster
    : 'https://via.placeholder.com/300x450/374151/FFFFFF?text=No+Image';

  const releaseYear = movie.Year || 'N/A';
  const rating = movie.imdbRating || 'N/A';

  return (
    <div 
      className="movie-card"
      onClick={onClick}
    >
      <div className="movie-poster-container">
        <img 
          src={posterUrl}
          alt={movie.Title}
          className="movie-poster"
          loading="lazy"
        />
        <div className="movie-rating">
          ⭐ {rating}
        </div>
      </div>
      
      <div className="movie-info">
        <h3 className="movie-title">
          {movie.Title}
        </h3>
        <p className="movie-year">
          {releaseYear}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
