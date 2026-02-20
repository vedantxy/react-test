import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovieById, searchMovies } from "../utils/api";
import { addRecentlyViewed } from "../utils/storage";
import { getNote, setNote } from "../utils/storage";
import RatingChart from "../components/RatingChart";
import ShareButton from "../components/ShareButton";
import MovieCarousel from "../components/MovieCarousel";

export default function MovieDetailPage({ favIds, onToggleFav, watchIds, onToggleWatch }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [similar, setSimilar] = useState([]);
    const [note, setNoteText] = useState("");
    const [trailerUrl, setTrailerUrl] = useState("");

    useEffect(() => {
        setLoading(true);
        getMovieById(id)
            .then((data) => {
                setMovie(data);
                setLoading(false);
                addRecentlyViewed(data);
                setNoteText(getNote(id));

                // Load similar movies by first genre keyword
                const genre = (data.Genre || "").split(",")[0]?.trim();
                if (genre) {
                    searchMovies(genre, "movie", 1)
                        .then(({ results }) => setSimilar(results.filter((m) => m.imdbID !== id)))
                        .catch(() => { });
                }

                // YouTube trailer search
                setTrailerUrl(`https://www.youtube.com/results?search_query=${encodeURIComponent(data.Title + " " + data.Year + " official trailer")}`);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, [id]);

    const handleNoteSave = () => {
        setNote(id, note);
    };

    if (loading) return <div className="page"><div className="loading">Loading movie details…</div></div>;
    if (error) return <div className="page"><div className="empty">😕 {error}</div></div>;
    if (!movie) return null;

    const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : null;
    const isFav = favIds.includes(id);
    const isWatch = watchIds.includes(id);

    return (
        <div className="page">
            <button className="btn btn-outline back-btn" onClick={() => navigate(-1)}>← Back</button>
            <div className="detail-wrap">
                <div>
                    {poster ? (
                        <img className="detail-poster" src={poster} alt={movie.Title} />
                    ) : (
                        <div className="no-poster" style={{ borderRadius: 14, border: "1px solid var(--border)", minHeight: 400 }}>🎬</div>
                    )}
                </div>
                <div className="detail-meta">
                    <div className="detail-title">{movie.Title}</div>
                    <div>
                        <span className="badge">📅 {movie.Year}</span>
                        <span className="badge">🎬 {movie.Type}</span>
                        <span className="badge">⏱️ {movie.Runtime}</span>
                    </div>
                    <div>
                        {(movie.Genre || "").split(",").map((g) => (
                            <span key={g} className="badge">{g.trim()}</span>
                        ))}
                    </div>

                    {/* Rating Chart */}
                    <RatingChart rating={movie.imdbRating} />
                    <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>({movie.imdbVotes} votes)</span>

                    <p className="detail-plot">{movie.Plot}</p>
                    <div style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.9 }}>
                        <strong style={{ color: "var(--text)" }}>🎥 Director:</strong> {movie.Director}<br />
                        <strong style={{ color: "var(--text)" }}>🎭 Cast:</strong> {movie.Actors}
                    </div>

                    {/* Action Buttons */}
                    <div className="detail-actions">
                        <button className={`btn ${isFav ? "btn-danger" : "btn-primary"}`} onClick={() => onToggleFav(id)}>
                            {isFav ? "💔 Remove Favorite" : "❤️ Add Favorite"}
                        </button>
                        <button className={`btn ${isWatch ? "btn-danger" : "btn-outline"}`} onClick={() => onToggleWatch(id)}>
                            {isWatch ? "✅ In Watchlist" : "📋 Add to Watchlist"}
                        </button>
                    </div>

                    {/* Watch Trailer */}
                    {trailerUrl && (
                        <a className="btn btn-outline" href={trailerUrl} target="_blank" rel="noopener noreferrer" style={{ width: "fit-content" }}>
                            ▶️ Watch Trailer on YouTube
                        </a>
                    )}

                    {/* Share */}
                    <ShareButton title={movie.Title} id={id} />

                    {/* Movie Notes */}
                    <div className="notes-section">
                        <h3 className="notes-title">📝 My Notes</h3>
                        <textarea
                            className="notes-input"
                            placeholder="Write your thoughts about this movie…"
                            value={note}
                            onChange={(e) => setNoteText(e.target.value)}
                            rows={3}
                        />
                        <button className="btn btn-primary btn-sm" onClick={handleNoteSave}>💾 Save Note</button>
                    </div>
                </div>
            </div>

            {/* Similar Movies */}
            <div style={{ marginTop: "3rem" }}>
                <MovieCarousel title="🎯 Similar Movies" movies={similar} />
            </div>
        </div>
    );
}
