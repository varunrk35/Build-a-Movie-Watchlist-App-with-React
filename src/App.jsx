import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import MovieCard from "./components/MovieCard.jsx";
import Watchlist from "./components/Watchlist.jsx";

function App() {
  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCurrent = true;

    axios
      .get("/movies.json")
      .then(({ data }) => {
        if (isCurrent) setMovies(data);
      })
      .catch(() => {
        if (isCurrent) setError("We couldn't load the movies. Please try again.");
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const genres = useMemo(
    () => ["All", ...new Set(movies.map((movie) => movie.genre))],
    [movies],
  );

  const filteredMovies = useMemo(
    () =>
      selectedGenre === "All"
        ? movies
        : movies.filter((movie) => movie.genre === selectedGenre),
    [movies, selectedGenre],
  );

  function addToWatchlist(movie) {
    setWatchlist((current) =>
      current.some((item) => item.id === movie.id) ? current : [...current, movie],
    );
  }

  function removeFromWatchlist(movieId) {
    setWatchlist((current) => current.filter((movie) => movie.id !== movieId));
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="RAD Movies home">
          <span className="brand-mark" aria-hidden="true">r</span>
          RAD Movies<span className="brand-period">.</span>
        </a>
        <div className="topbar-note">
          <span className="live-dot" aria-hidden="true" />
          YOUR PERSONAL CINEMA JOURNAL
        </div>
        <a className="topbar-link" href="#watchlist-title">
          My watchlist <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span /> THE MOVIE CLUB FOR ONE</p>
            <h1>Find your next<br /> <em>favorite film.</em></h1>
            <p className="hero-description">
              A little inspiration for your next movie night.
              Keep the good ones close.
            </p>
            <a className="hero-cta" href="#discover">
              Explore the collection <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-sun" />
            <div className="hero-ticket">
              <span>TONIGHT'S PICK</span>
              <strong>MAKE IT<br />A MOVIE<br /><i>NIGHT.</i></strong>
              <span className="ticket-stars">✳ &nbsp; ✳ &nbsp; ✳</span>
            </div>
            <span className="hero-spark spark-one">✳</span>
            <span className="hero-spark spark-two">✦</span>
            <span className="hero-caption">EST. ANY NIGHT YOU LIKE</span>
          </div>
          <div className="hero-index"><span>01</span> / 03</div>
        </section>

        <section className="content-layout" id="discover">
          <div className="catalog">
            <div className="section-heading">
              <div>
                <p className="eyebrow">HANDPICKED FOR YOUR EVENING</p>
                <h2>Explore films<span>.</span></h2>
              </div>
              <span className="film-count">
                {isLoading ? "—" : `${filteredMovies.length} FILMS`}
              </span>
            </div>

            <div className="genre-filter" aria-label="Filter movies by genre">
              {genres.map((genre) => (
                <button
                  className={`filter-button${selectedGenre === genre ? " active" : ""}`}
                  type="button"
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  aria-pressed={selectedGenre === genre}
                >
                  {genre}
                </button>
              ))}
            </div>

            {isLoading ? (
              <div className="loading-state" role="status">
                <span className="spinner" />
                <p>Finding something good...</p>
              </div>
            ) : error ? (
              <div className="message-state" role="alert">{error}</div>
            ) : filteredMovies.length === 0 ? (
              <div className="message-state">No movies found.</div>
            ) : (
              <div className="movie-grid">
                {filteredMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    {...movie}
                    isAdded={watchlist.some((item) => item.id === movie.id)}
                    onAdd={() => addToWatchlist(movie)}
                  />
                ))}
              </div>
            )}
          </div>

          <Watchlist movies={watchlist} onRemove={removeFromWatchlist} />
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#" aria-label="Reelgood home">
          <span className="brand-mark" aria-hidden="true">r</span>
          RAD Movies<span className="brand-period">.</span>
        </a>
        <p>For the love of a good story.</p>
        <span>MADE FOR MOVIE NIGHTS <span aria-hidden="true">✳</span></span>
      </footer>
    </div>
  );
}

export default App;
