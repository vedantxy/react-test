import { useState, useEffect } from "react";
import { getMovieById } from "../utils/api";

export default function StatsPage({ favIds }) {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (favIds.length === 0) { setMovies([]); return; }
        setLoading(true);
        Promise.all(favIds.map((id) => getMovieById(id).catch(() => null)))
            .then((results) => { setMovies(results.filter(Boolean)); setLoading(false); });
    }, [favIds.join(",")]);

    if (loading) return <div className="page"><div className="loading">Crunching your stats…</div></div>;
    if (favIds.length === 0) return <div className="page"><div className="page-title">📊 Stats Dashboard</div><div className="empty">Add favorites to see your stats!</div></div>;

    // Genre breakdown
    const genreMap = {};
    movies.forEach((m) => {
        (m.Genre || "").split(",").forEach((g) => {
            const genre = g.trim();
            if (genre && genre !== "N/A") genreMap[genre] = (genreMap[genre] || 0) + 1;
        });
    });
    const genres = Object.entries(genreMap).sort((a, b) => b[1] - a[1]);
    const maxGenre = genres[0]?.[1] || 1;

    // Average rating
    const ratings = movies.map((m) => parseFloat(m.imdbRating)).filter((r) => !isNaN(r));
    const avgRating = ratings.length > 0 ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1) : "N/A";

    // Year distribution
    const yearMap = {};
    movies.forEach((m) => {
        const y = (m.Year || "").slice(0, 4);
        if (y) yearMap[y] = (yearMap[y] || 0) + 1;
    });
    const years = Object.entries(yearMap).sort((a, b) => b[0] - a[0]);

    return (
        <div className="page">
            <div className="page-title">📊 Stats Dashboard</div>
            <div className="stats-grid">
                {/* Summary Cards */}
                <div className="stat-card">
                    <div className="stat-number">{movies.length}</div>
                    <div className="stat-label">Total Favorites</div>
                </div>
                <div className="stat-card">
                    <div className="stat-number">{avgRating}</div>
                    <div className="stat-label">Avg IMDB Rating</div>
                </div>
                <div className="stat-card">
                    <div className="stat-number">{genres.length}</div>
                    <div className="stat-label">Genres Explored</div>
                </div>

                {/* Genre Chart */}
                <div className="stat-card stat-wide">
                    <h3 className="stat-card-title">🎭 Genre Breakdown</h3>
                    <div className="genre-bars">
                        {genres.slice(0, 10).map(([genre, count]) => (
                            <div key={genre} className="genre-bar-row">
                                <span className="genre-bar-label">{genre}</span>
                                <div className="genre-bar-track">
                                    <div className="genre-bar-fill" style={{ width: `${(count / maxGenre) * 100}%` }} />
                                </div>
                                <span className="genre-bar-count">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Year Distribution */}
                <div className="stat-card stat-wide">
                    <h3 className="stat-card-title">📅 Year Distribution</h3>
                    <div className="year-dist">
                        {years.map(([year, count]) => (
                            <div key={year} className="year-dist-item">
                                <span className="year-dist-year">{year}</span>
                                <span className="year-dist-count">{count} movie{count > 1 ? "s" : ""}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
