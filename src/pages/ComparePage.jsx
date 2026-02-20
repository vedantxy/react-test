import { useState } from "react";
import { getMovieById } from "../utils/api";
import RatingChart from "../components/RatingChart";

export default function ComparePage() {
    const [search1, setSearch1] = useState("");
    const [search2, setSearch2] = useState("");
    const [movie1, setMovie1] = useState(null);
    const [movie2, setMovie2] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const loadMovie = async (idOrTitle, setter) => {
        setLoading(true);
        setError("");
        try {
            const res = await fetch(`https://www.omdbapi.com/?apikey=97613d4e&t=${encodeURIComponent(idOrTitle)}`);
            const data = await res.json();
            if (data.Response === "True") setter(data);
            else setError(data.Error || "Not found");
        } catch { setError("Failed to fetch"); }
        setLoading(false);
    };

    const fields = [
        { label: "Year", key: "Year" },
        { label: "Genre", key: "Genre" },
        { label: "Runtime", key: "Runtime" },
        { label: "Director", key: "Director" },
        { label: "Actors", key: "Actors" },
        { label: "IMDB Rating", key: "imdbRating" },
        { label: "IMDB Votes", key: "imdbVotes" },
        { label: "Box Office", key: "BoxOffice" },
        { label: "Awards", key: "Awards" },
    ];

    return (
        <div className="page">
            <div className="page-title">⚖️ Compare Movies</div>
            <div className="compare-search-row">
                <div className="compare-search-box">
                    <input className="search-input" placeholder="Enter movie title…" value={search1} onChange={(e) => setSearch1(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && loadMovie(search1, setMovie1)} />
                    <button className="btn btn-primary btn-sm" onClick={() => loadMovie(search1, setMovie1)}>Search</button>
                </div>
                <span className="compare-vs">VS</span>
                <div className="compare-search-box">
                    <input className="search-input" placeholder="Enter movie title…" value={search2} onChange={(e) => setSearch2(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && loadMovie(search2, setMovie2)} />
                    <button className="btn btn-primary btn-sm" onClick={() => loadMovie(search2, setMovie2)}>Search</button>
                </div>
            </div>

            {loading && <div className="loading">Loading…</div>}
            {error && <div className="empty">😕 {error}</div>}

            {movie1 && movie2 && (
                <div className="compare-table-wrap">
                    <table className="compare-table">
                        <thead>
                            <tr>
                                <th className="compare-poster-cell">
                                    {movie1.Poster !== "N/A" && <img src={movie1.Poster} alt={movie1.Title} className="compare-poster" />}
                                    <div className="compare-movie-name">{movie1.Title}</div>
                                    <RatingChart rating={movie1.imdbRating} />
                                </th>
                                <th className="compare-label-cell">Compare</th>
                                <th className="compare-poster-cell">
                                    {movie2.Poster !== "N/A" && <img src={movie2.Poster} alt={movie2.Title} className="compare-poster" />}
                                    <div className="compare-movie-name">{movie2.Title}</div>
                                    <RatingChart rating={movie2.imdbRating} />
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {fields.map((f) => (
                                <tr key={f.key}>
                                    <td>{movie1[f.key] || "N/A"}</td>
                                    <td className="compare-field-label">{f.label}</td>
                                    <td>{movie2[f.key] || "N/A"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
