import MovieCard from './MovieCard';

const MovieGrid = ({ movies, onMovieClick, lastMovieElementRef }) => {
  if (movies.length === 0) {
    return null;
  }

  return (
    <div className="movie-grid">
      {movies.map((movie, index) => (
        <div
          key={`${movie.id}-${index}`}
          ref={index === movies.length - 1 ? lastMovieElementRef : null}
        >
          <MovieCard 
            movie={movie} 
            onClick={() => onMovieClick(movie)}
          />
        </div>
      ))}
    </div>
  );
};

export default MovieGrid;
