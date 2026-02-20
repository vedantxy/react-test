import { useState, useEffect, useRef, useCallback } from "react";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import SortBar from "../components/SortBar";
import MovieCard from "../components/MovieCard";
import MovieCarousel from "../components/MovieCarousel";
import SkeletonCard from "../components/SkeletonCard";
import { searchMovies } from "../utils/api";

export default function HomePage({ favIds, onToggleFav, watchIds, onToggleWatch }) {
    const [query, setQuery] = useState("batman");
    const [movies, setMovies] = useState([]);
    const [trending, setTrending] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState("");
    const [filterType, setFilterType] = useState("all");
    const [filterYear, setFilterYear] = useState("");
    const [page, setPage] = useState(1);
    const [totalResults, setTotalResults] = useState(0);
    const [sortBy, setSortBy] = useState("default");
    const sentinelRef = useRef(null);

    // Load trending on mount
    useEffect(() => {
        searchMovies("marvel", "movie", 1)
            .then(({ results }) => setTrending(results))
            .catch(() => { });
    }, []);

    // Initial search
    useEffect(() => {
        setLoading(true);
        setError("");
        setPage(1);
        searchMovies(query, filterType, 1)
            .then(({ results, totalResults }) => {
                setMovies(results);
                setTotalResults(totalResults);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setMovies([]);
                setTotalResults(0);
                setLoading(false);
            });
    }, [query, filterType]);

    // Infinite scroll
    const loadMore = useCallback(() => {
        if (loadingMore || movies.length >= totalResults) return;
        const nextPage = page + 1;
        setLoadingMore(true);
        searchMovies(query, filterType, nextPage)
            .then(({ results }) => {
                setMovies((prev) => [...prev, ...results]);
                setPage(nextPage);
                setLoadingMore(false);
            })
            .catch(() => setLoadingMore(false));
    }, [loadingMore, movies.length, totalResults, page, query, filterType]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => { if (entries[0].isIntersecting) loadMore(); },
            { rootMargin: "200px" }
        );
        if (sentinelRef.current) observer.observe(sentinelRef.current);
        return () => observer.disconnect();
    }, [loadMore]);

    // Filter by year
    let displayed = filterYear
        ? movies.filter((m) => m.Year && m.Year.startsWith(filterYear))
        : movies;

    // Sort
    if (sortBy === "title-az") displayed = [...displayed].sort((a, b) => a.Title.localeCompare(b.Title));
    else if (sortBy === "title-za") displayed = [...displayed].sort((a, b) => b.Title.localeCompare(a.Title));
    else if (sortBy === "year-new") displayed = [...displayed].sort((a, b) => (b.Year || "").localeCompare(a.Year || ""));
    else if (sortBy === "year-old") displayed = [...displayed].sort((a, b) => (a.Year || "").localeCompare(b.Year || ""));

    const hasMore = movies.length < totalResults;

    return (
        <div className="page">
            <div className="page-title">🍿 Discover Movies</div>

            {/* Trending Carousel */}
            <MovieCarousel title="🔥 Trending Now" movies={trending} />

            <SearchBar onSearch={setQuery} />
            <FilterBar filterType={filterType} setFilterType={setFilterType} filterYear={filterYear} setFilterYear={setFilterYear} />
            <SortBar sortBy={sortBy} onSort={setSortBy} />

            {error && <div className="empty">😕 {error}</div>}

            {/* Skeleton Loading */}
            {loading && (
                <div className="grid">
                    {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
                </div>
            )}

            {!loading && !error && displayed.length === 0 && (
                <div className="empty">🎬 No results found. Try a different search!</div>
            )}

            {!loading && (
                <div className="grid">
                    {displayed.map((movie) => (
                        <MovieCard
                            key={movie.imdbID}
                            movie={movie}
                            isFav={favIds.includes(movie.imdbID)}
                            onToggleFav={onToggleFav}
                        />
                    ))}
                </div>
            )}

            {/* Infinite scroll sentinel */}
            {!loading && !error && hasMore && (
                <div ref={sentinelRef} className="load-more-section">
                    <div className="load-more-divider">
                        <span className="load-more-count">{displayed.length} of {totalResults} movies</span>
                    </div>
                    {loadingMore && (
                        <div className="loading-more-indicator">
                            <span className="load-more-spinner" />
                            <span>Loading more…</span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
