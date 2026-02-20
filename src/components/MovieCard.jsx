import { useNavigate } from "react-router-dom";

export default function MovieCard({ movie, isFav, onToggleFav }) {
  const navigate = useNavigate();
  const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : null;

  return (
    <div className="card" onClick={() => navigate(`/movie/${movie.imdbID}`)}>
      {poster ? (
        <img className="card-img" src={poster} alt={movie.Title} loading="lazy" />
      ) : (
        <div className="no-poster">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.4 }}>
            <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
            <line x1="7" y1="2" x2="7" y2="22" />
            <line x1="17" y1="2" x2="17" y2="22" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <line x1="2" y1="7" x2="7" y2="7" />
            <line x1="2" y1="17" x2="7" y2="17" />
            <line x1="17" y1="7" x2="22" y2="7" />
            <line x1="17" y1="17" x2="22" y2="17" />
          </svg>
        </div>
      )}
      <div className="card-body">
        <div className="card-title">{movie.Title}</div>
        <div className="card-year">📅 {movie.Year}</div>
        <div className="card-actions" onClick={(e) => e.stopPropagation()}>
          <button
            className="btn btn-outline btn-sm"
            onClick={() => navigate(`/movie/${movie.imdbID}`)}
          >
            🎬 Details
          </button>
          <button
            className={`btn btn-sm ${isFav ? "btn-danger" : "btn-primary"}`}
            onClick={() => onToggleFav(movie.imdbID)}
          >
            {isFav ? "💔 Saved" : "❤️ Fav"}
          </button>
        </div>
      </div>
    </div>
  );
}
