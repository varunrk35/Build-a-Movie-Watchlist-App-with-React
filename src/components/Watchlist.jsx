import React from "react";

function Watchlist({ movies, onRemove }) {
  return (
    <aside className="watchlist-panel" aria-labelledby="watchlist-title">
      <div className="watchlist-heading">
        <div>
          <p className="eyebrow">YOUR COLLECTION</p>
          <h2 id="watchlist-title">Watchlist</h2>
        </div>
        <span className="watchlist-count">{movies.length}</span>
      </div>

      {movies.length === 0 ? (
        <div className="watchlist-empty">
          <span className="empty-icon" aria-hidden="true">＋</span>
          <p>Your next favorite is out there.</p>
          <span>Add a movie to save it for later.</span>
        </div>
      ) : (
        <ul className="watchlist-items">
          {movies.map((movie) => (
            <li className="watchlist-item" key={movie.id}>
              <img className="watchlist-art" src={movie.poster} alt="" />
              <div className="watchlist-movie">
                <h3>{movie.title}</h3>
                <p>{movie.year} <span aria-hidden="true">·</span> {movie.genre}</p>
              </div>
              <button
                className="remove-button"
                type="button"
                onClick={() => onRemove(movie.id)}
                aria-label={`Remove ${movie.title} from watchlist`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="watchlist-note">
        <span aria-hidden="true">✦</span>
        <p>Good films deserve a spot on your list.</p>
      </div>
    </aside>
  );
}

export default Watchlist;
