import { useEffect } from 'react';

const MovieModal = ({ movie, onClose }) => {
  const posterUrl = movie.Poster && movie.Poster !== 'N/A' 
    ? movie.Poster
    : 'https://via.placeholder.com/300x450/374151/FFFFFF?text=No+Image';

  const backdropUrl = null; // OMDb doesn't provide backdrop images

  const releaseYear = movie.Year || 'N/A';
  const runtime = movie.Runtime || 'N/A';
  const rating = movie.imdbRating || 'N/A';
  const votes = movie.imdbVotes || 'N/A';

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <div 
      className="movie-modal"
      onClick={onClose}
    >
      <div 
        className="movie-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Backdrop Image */}
        {backdropUrl && (
          <div className="movie-modal-backdrop">
            <img 
              src={backdropUrl}
              alt={movie.title}
            />
            <div className="movie-modal-gradient"></div>
          </div>
        )}

        <div className="movie-modal-body">
          {/* Header */}
          <div className="movie-modal-header">
            <h2 className="movie-modal-title">{movie.Title}</h2>
            <button 
              onClick={onClose}
              className="movie-modal-close"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>

          <div className="movie-modal-grid">
            {/* Poster */}
            <div>
              <img 
                src={posterUrl}
                alt={movie.Title}
                className="movie-modal-poster"
              />
            </div>

            {/* Movie Details */}
            <div className="movie-modal-details">
              {/* Basic Info */}
              <div className="movie-modal-info">
                <span>⭐ {rating}/10</span>
                <span>📅 {releaseYear}</span>
                <span>⏱️ {runtime}</span>
                <span>🗳️ {votes} votes</span>
              </div>

              {/* Overview */}
              <div className="movie-modal-section">
                <h3 className="movie-modal-section-title">Plot</h3>
                <p className="movie-modal-overview">
                  {movie.Plot || 'No plot available.'}
                </p>
              </div>

              {/* Genres */}
              {movie.Genre && (
                <div className="movie-modal-section">
                  <h3 className="movie-modal-section-title">Genres</h3>
                  <div className="movie-modal-genres">
                    {movie.Genre.split(', ').map((genre, index) => (
                      <span 
                        key={index}
                        className="movie-modal-genre"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Director and Cast */}
              <div className="movie-modal-section">
                <h3 className="movie-modal-section-title">Director</h3>
                <p className="movie-modal-overview">{movie.Director || 'N/A'}</p>
              </div>

              <div className="movie-modal-section">
                <h3 className="movie-modal-section-title">Cast</h3>
                <p className="movie-modal-overview">{movie.Actors || 'N/A'}</p>
              </div>

              {/* Awards */}
              {movie.Awards && movie.Awards !== 'N/A' && (
                <div className="movie-modal-section">
                  <h3 className="movie-modal-section-title">Awards</h3>
                  <p className="movie-modal-overview">{movie.Awards}</p>
                </div>
              )}

              {/* Box Office */}
              {movie.BoxOffice && movie.BoxOffice !== 'N/A' && (
                <div className="movie-modal-financial">
                  <div className="movie-modal-financial-item">
                    <span className="movie-modal-financial-label">Box Office:</span>
                    <span className="movie-modal-financial-value">
                      {movie.BoxOffice}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
