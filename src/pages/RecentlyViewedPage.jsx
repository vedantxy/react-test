import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getRecentlyViewed } from "../utils/storage";

export default function RecentlyViewedPage() {
    const [movies, setMovies] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        setMovies(getRecentlyViewed());
    }, []);

    return (
        <div className="page">
            <div className="page-title">🕐 Recently Viewed</div>
            {movies.length === 0 && (
                <div className="empty">👀 No recently viewed movies. Start exploring!</div>
            )}
            <div className="grid">
                {movies.map((movie) => {
                    const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : null;
                    return (
                        <div key={movie.imdbID} className="card" onClick={() => navigate(`/movie/${movie.imdbID}`)}>
                            {poster ? <img className="card-img" src={poster} alt={movie.Title} loading="lazy" /> : <div className="no-poster">🎬</div>}
                            <div className="card-body">
                                <div className="card-title">{movie.Title}</div>
                                <div className="card-year">📅 {movie.Year}</div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
