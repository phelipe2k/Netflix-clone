import { useEffect, useState } from "react";
import "./Row.css";
import { IMAGE_BASE, getTitle, hasTmdbKey, tmdbFetch } from "./features/tmdb";

function Row({ title, fetchUrl, isLargeRow = false }) {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!hasTmdbKey) return;
    let active = true;

    tmdbFetch(fetchUrl)
      .then((data) => {
        if (active) setMovies(data.results ?? []);
      })
      .catch((err) => {
        if (active) setError(err.message);
      });

    return () => {
      active = false;
    };
  }, [fetchUrl]);

  if (!hasTmdbKey) return null;

  const visible = movies.filter((movie) =>
    isLargeRow ? movie.poster_path : movie.backdrop_path
  );

  return (
    <div className="row">
      <h2>{title}</h2>

      {error && <p className="row__error">Erro ao carregar: {error}</p>}

      <div className="row__posters">
        {visible.map((movie) => (
          <img
            key={movie.id}
            className={`row__poster ${isLargeRow ? "row__posterLarge" : ""}`}
            src={`${IMAGE_BASE}/w500${isLargeRow ? movie.poster_path : movie.backdrop_path}`}
            alt={getTitle(movie)}
            title={getTitle(movie)}
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
}

export default Row;
