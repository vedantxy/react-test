export default function AboutPage() {
    return (
        <div className="page">
            <div className="about-card">
                <div className="about-title">🎬 About FilmVault</div>
                <p>FilmVault is a beautifully crafted React application that lets you search, filter, and discover movies, TV series, and episodes using the OMDb API.</p>
                <p>Browse millions of titles, view detailed information including plot, ratings, cast, and director — and curate your personal favorites and watchlist.</p>
                <p><strong style={{ color: "var(--text)" }}>⚡ Powered by:</strong> OMDb API · React · React Router · localStorage</p>
                <p><strong style={{ color: "var(--text)" }}>✨ Features:</strong> Search · Filters · Sort · Infinite Scroll · Dark/Light Mode · Favorites · Watchlist · Compare · Export · Movie Notes · Stats Dashboard · Similar Movies · YouTube Trailers · Share · Recently Viewed · Skeleton Loading</p>
            </div>
        </div>
    );
}
