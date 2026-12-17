// Cliente simples para a API do TMDB (https://www.themoviedb.org/).
// A chave fica em VITE_TMDB_API_KEY, no arquivo .env.local (veja .env.example).
// Aceita tanto a "API Key" (v3) quanto o "API Read Access Token" (v4).

const API_BASE = "https://api.themoviedb.org/3";
export const IMAGE_BASE = "https://image.tmdb.org/t/p";

const apiKey = (import.meta.env.VITE_TMDB_API_KEY ?? "").trim();

export const hasTmdbKey = apiKey.length > 0;

export async function tmdbFetch(path) {
  if (!hasTmdbKey) {
    throw new Error("VITE_TMDB_API_KEY não configurada.");
  }

  const url = new URL(API_BASE + path);
  url.searchParams.set("language", "pt-BR");

  const headers = { accept: "application/json" };
  if (apiKey.length > 40) {
    headers.Authorization = `Bearer ${apiKey}`;
  } else {
    url.searchParams.set("api_key", apiKey);
  }

  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(`TMDB respondeu com status ${response.status}`);
  }
  return response.json();
}

export const requests = {
  fetchTrending: "/trending/all/week",
  fetchNetflixOriginals: "/discover/tv?with_networks=213",
  fetchTopRated: "/movie/top_rated",
  fetchActionMovies: "/discover/movie?with_genres=28",
  fetchComedyMovies: "/discover/movie?with_genres=35",
  fetchHorrorMovies: "/discover/movie?with_genres=27",
  fetchRomanceMovies: "/discover/movie?with_genres=10749",
  fetchDocumentaries: "/discover/movie?with_genres=99",
};

export function getTitle(item) {
  return item?.title || item?.name || item?.original_name || "";
}
