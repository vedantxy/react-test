const API_KEY = "97613d4e";
const BASE_URL = "https://www.omdbapi.com";

export async function searchMovies(query, type = "", page = 1) {
  const typeParam = type && type !== "all" ? `&type=${type}` : "";
  const res = await fetch(`${BASE_URL}/?apikey=${API_KEY}&s=${encodeURIComponent(query)}${typeParam}&page=${page}`);
  const data = await res.json();
  if (data.Response === "True") return { results: data.Search || [], totalResults: parseInt(data.totalResults, 10) };
  throw new Error(data.Error || "No results found.");
}

export async function getMovieById(id) {
  const res = await fetch(`${BASE_URL}/?apikey=${API_KEY}&i=${id}`);
  const data = await res.json();
  if (data.Response === "True") return data;
  throw new Error(data.Error || "Movie not found.");
}
