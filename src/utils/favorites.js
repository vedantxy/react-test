const KEY = "movieFavs";

export function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function addFavorite(id) {
  const favs = getFavorites();
  if (!favs.includes(id)) {
    localStorage.setItem(KEY, JSON.stringify([...favs, id]));
  }
}

export function removeFavorite(id) {
  const favs = getFavorites().filter((f) => f !== id);
  localStorage.setItem(KEY, JSON.stringify(favs));
}

export function isFavorite(id) {
  return getFavorites().includes(id);
}
