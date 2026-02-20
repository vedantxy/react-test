import { useState, useCallback } from "react";
import { getFavorites, addFavorite, removeFavorite, isFavorite } from "../utils/favorites";
import { getWatchlist, addToWatchlist, removeFromWatchlist, isInWatchlist } from "../utils/storage";

export function useFavorites() {
    const [favIds, setFavIds] = useState(getFavorites);
    const [watchIds, setWatchIds] = useState(getWatchlist);

    const toggleFavorite = useCallback((id) => {
        if (isFavorite(id)) removeFavorite(id); else addFavorite(id);
        setFavIds(getFavorites());
    }, []);

    const removeFav = useCallback((id) => {
        removeFavorite(id);
        setFavIds(getFavorites());
    }, []);

    const toggleWatchlist = useCallback((id) => {
        if (isInWatchlist(id)) removeFromWatchlist(id); else addToWatchlist(id);
        setWatchIds(getWatchlist());
    }, []);

    const removeWatch = useCallback((id) => {
        removeFromWatchlist(id);
        setWatchIds(getWatchlist());
    }, []);

    return { favIds, toggleFavorite, removeFav, watchIds, toggleWatchlist, removeWatch };
}
