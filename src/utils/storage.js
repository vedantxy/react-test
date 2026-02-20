// ── localStorage helpers ──
const THEME_KEY = "filmvault_theme";
const RECENT_KEY = "filmvault_recent";
const NOTES_KEY = "filmvault_notes";
const WATCHLIST_KEY = "filmvault_watchlist";

// Theme
export function getTheme() {
    return localStorage.getItem(THEME_KEY) || "dark";
}
export function setTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
}

// Recently Viewed (last 12)
export function getRecentlyViewed() {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); } catch { return []; }
}
export function addRecentlyViewed(movie) {
    const list = getRecentlyViewed().filter((m) => m.imdbID !== movie.imdbID);
    list.unshift({ imdbID: movie.imdbID, Title: movie.Title, Year: movie.Year, Poster: movie.Poster, Type: movie.Type });
    localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 12)));
}

// Movie Notes
export function getNotes() {
    try { return JSON.parse(localStorage.getItem(NOTES_KEY) || "{}"); } catch { return {}; }
}
export function setNote(id, text) {
    const notes = getNotes();
    if (text.trim()) notes[id] = text; else delete notes[id];
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}
export function getNote(id) {
    return getNotes()[id] || "";
}

// Watchlist
export function getWatchlist() {
    try { return JSON.parse(localStorage.getItem(WATCHLIST_KEY) || "[]"); } catch { return []; }
}
export function addToWatchlist(id) {
    const list = getWatchlist();
    if (!list.includes(id)) localStorage.setItem(WATCHLIST_KEY, JSON.stringify([...list, id]));
}
export function removeFromWatchlist(id) {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(getWatchlist().filter((f) => f !== id)));
}
export function isInWatchlist(id) {
    return getWatchlist().includes(id);
}
