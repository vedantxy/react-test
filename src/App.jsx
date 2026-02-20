import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import MovieDetailPage from "./pages/MovieDetailPage";
import FavoritesPage from "./pages/FavoritesPage";
import WatchlistPage from "./pages/WatchlistPage";
import RecentlyViewedPage from "./pages/RecentlyViewedPage";
import ComparePage from "./pages/ComparePage";
import StatsPage from "./pages/StatsPage";
import AboutPage from "./pages/AboutPage";
import { useFavorites } from "./hooks/useFavorites";
import { useTheme } from "./hooks/useTheme";
import "./index.css";

export default function App() {
    const { favIds, toggleFavorite, removeFav, watchIds, toggleWatchlist, removeWatch } = useFavorites();
    const { theme, toggleTheme } = useTheme();

    return (
        <BrowserRouter>
            <Navbar favCount={favIds.length} watchCount={watchIds.length} theme={theme} onToggleTheme={toggleTheme} />
            <Routes>
                <Route path="/" element={<HomePage favIds={favIds} onToggleFav={toggleFavorite} watchIds={watchIds} onToggleWatch={toggleWatchlist} />} />
                <Route path="/movie/:id" element={<MovieDetailPage favIds={favIds} onToggleFav={toggleFavorite} watchIds={watchIds} onToggleWatch={toggleWatchlist} />} />
                <Route path="/favorites" element={<FavoritesPage favIds={favIds} onRemoveFav={removeFav} />} />
                <Route path="/watchlist" element={<WatchlistPage watchIds={watchIds} onRemoveWatch={removeWatch} />} />
                <Route path="/recently-viewed" element={<RecentlyViewedPage />} />
                <Route path="/compare" element={<ComparePage />} />
                <Route path="/stats" element={<StatsPage favIds={favIds} />} />
                <Route path="/about" element={<AboutPage />} />
            </Routes>
        </BrowserRouter>
    );
}
