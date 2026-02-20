import { NavLink } from "react-router-dom";

export default function Navbar({ favCount, watchCount, theme, onToggleTheme }) {
    return (
        <nav className="nav">
            <NavLink to="/" className="nav-brand">🎬 FILMVAULT</NavLink>
            <div className="nav-links">
                <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                    🏠 Home
                </NavLink>
                <NavLink to="/favorites" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                    ❤️ Favorites {favCount > 0 && <span className="fav-badge">{favCount}</span>}
                </NavLink>
                <NavLink to="/watchlist" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                    📋 Watchlist {watchCount > 0 && <span className="watch-badge">{watchCount}</span>}
                </NavLink>
                <NavLink to="/recently-viewed" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                    🕐 Recent
                </NavLink>
                <NavLink to="/compare" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                    ⚖️ Compare
                </NavLink>
                <NavLink to="/stats" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                    📊 Stats
                </NavLink>
                <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
                    ℹ️ About
                </NavLink>
                <button className="theme-toggle" onClick={onToggleTheme} title="Toggle theme">
                    {theme === "dark" ? "☀️" : "🌙"}
                </button>
            </div>
        </nav>
    );
}
