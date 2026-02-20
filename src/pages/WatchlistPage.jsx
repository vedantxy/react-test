import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getMovieById } from "../utils/api";

export default function WatchlistPage({ watchIds, onRemoveWatch }) {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (watchIds.length === 0) { setMovies([]); return; }
        setLoading(true);
        Promise.all(watchIds.map((id) => getMovieById(id).catch(() => null)))
            .then((results) => { setMovies(results.filter(Boolean)); setLoading(false); });
    }, [watchIds.join(",")]);

    return (
        <div className="page">
            <div className="page-title">📋 My Watchlist</div>
            {loading && <div className="loading">Loading your watchlist…</div>}
            {!loading && watchIds.length === 0 && (
                <div className="empty">📭 Your watchlist is empty. Add movies you want to watch!</div>
            )}
            <div className="grid">
                {movies.map((movie) => {
                    const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : null;
                    return (
                        <div key={movie.imdbID} className="card">
                            {poster ? <img className="card-img" src={poster} alt={movie.Title} loading="lazy" /> : <div className="no-poster">🎬</div>}
                            <div className="card-body">
                                <div className="card-title">{movie.Title}</div>
                                <div className="card-year">📅 {movie.Year}</div>
                                <div className="card-actions">
                                    <button className="btn btn-outline btn-sm" onClick={() => navigate(`/movie/${movie.imdbID}`)}>🎬 Details</button>
                                    <button className="btn btn-danger btn-sm" onClick={() => onRemoveWatch(movie.imdbID)}>✅ Watched</button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
