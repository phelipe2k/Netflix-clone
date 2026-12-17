import { useEffect, useState } from "react";
import "./Banner.css";
import { IMAGE_BASE, getTitle, hasTmdbKey, requests, tmdbFetch } from "./features/tmdb";

function truncate(text, n) {
  if (!text) return "";
  return text.length > n ? text.substring(0, n - 1) + "…" : text;
}

function Banner() {
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState(
    hasTmdbKey ? "" : "Crie o arquivo .env.local com VITE_TMDB_API_KEY para carregar o catálogo."
  );

  useEffect(() => {
    if (!hasTmdbKey) return;
    let active = true;

    tmdbFetch(requests.fetchNetflixOriginals)
      .then((data) => {
        if (!active) return;
        const results = (data.results ?? []).filter((item) => item.backdrop_path);
        setMovie(results[Math.floor(Math.random() * results.length)] ?? null);
      })
      .catch((err) => {
        if (active) setError(`Não foi possível carregar o destaque: ${err.message}`);
      });

    return () => {
      active = false;
    };
  }, []);

  const backgroundImage = movie?.backdrop_path
    ? `url("${IMAGE_BASE}/original${movie.backdrop_path}")`
    : "linear-gradient(135deg, #2b0a0d, #111)";

  return (
    <header className="banner" style={{ backgroundImage }}>
      <div className="banner__contents">
        <h1 className="banner__title">{movie ? getTitle(movie) : "Netflix Clone"}</h1>
        <div className="banner__buttons">
          <button className="banner__button">▶ Assistir</button>
          <button className="banner__button">+ Minha lista</button>
        </div>
        <p className="banner__description">
          {movie ? truncate(movie.overview, 150) : error}
        </p>
      </div>
      <div className="banner--fadeBottom" />
    </header>
  );
}

export default Banner;
