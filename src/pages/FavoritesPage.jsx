import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getMovieById } from "../utils/api";
import { getNote } from "../utils/storage";

export default function FavoritesPage({ favIds, onRemoveFav }) {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const exportRef = useRef(null);

    useEffect(() => {
        if (favIds.length === 0) { setMovies([]); return; }
        setLoading(true);
        Promise.all(favIds.map((id) => getMovieById(id).catch(() => null)))
            .then((results) => { setMovies(results.filter(Boolean)); setLoading(false); });
    }, [favIds.join(",")]);

    const handleExport = async () => {
        try {
            const html2canvas = (await import("html2canvas")).default;
            const canvas = await html2canvas(exportRef.current, { backgroundColor: "#06060e" });
            const link = document.createElement("a");
            link.download = "filmvault-favorites.png";
            link.href = canvas.toDataURL();
            link.click();
        } catch (err) {
            alert("Export failed: " + err.message);
        }
    };

    return (
        <div className="page">
            <div className="page-header-row">
                <div className="page-title">❤️ My Favorites</div>
                {movies.length > 0 && (
                    <button className="btn btn-outline btn-sm" onClick={handleExport}>📥 Export as Image</button>
                )}
            </div>
            {loading && <div className="loading">Loading your favorites…</div>}
            {!loading && favIds.length === 0 && (
                <div className="empty">💔 No favorites yet. Start exploring and save movies you love!</div>
            )}
            <div className="grid" ref={exportRef}>
                {movies.map((movie) => {
                    const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : null;
                    const note = getNote(movie.imdbID);
                    return (
                        <div key={movie.imdbID} className="card">
                            {poster ? (
                                <img className="card-img" src={poster} alt={movie.Title} loading="lazy" />
                            ) : (
                                <div className="no-poster">🎬</div>
                            )}
                            <div className="card-body">
                                <div className="card-title">{movie.Title}</div>
                                <div className="card-year">📅 {movie.Year}</div>
                                {note && <div className="card-note">📝 {note.slice(0, 40)}…</div>}
                                <div className="card-actions">
                                    <button className="btn btn-outline btn-sm" onClick={() => navigate(`/movie/${movie.imdbID}`)}>🎬 Details</button>
                                    <button className="btn btn-danger btn-sm" onClick={() => onRemoveFav(movie.imdbID)}>🗑️ Remove</button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
