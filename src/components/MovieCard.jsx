import React from "react";

function MovieCard({
  title,
  genre,
  year,
  rating,
  poster,
  posterAlt,
  isAdded,
  onAdd,
}) {
  return (
    <article className="movie-card">
      <div className="movie-poster">
        <img src={poster} alt={posterAlt} loading="lazy" decoding="async" />
      </div>
      <div className="movie-details">
        <div className="movie-heading">
          <div>
            <h3>{title}</h3>
            <p className="movie-meta">
              {genre} <span aria-hidden="true">·</span> {year}
            </p>
          </div>
          <span className="rating" aria-label={`Rated ${rating} out of 10`}>
            <span aria-hidden="true">★</span> {rating.toFixed(1)}
          </span>
        </div>
        <button
          className={`add-button${isAdded ? " is-added" : ""}`}
          type="button"
          onClick={onAdd}
          disabled={isAdded}
        >
          <span aria-hidden="true">{isAdded ? "✓" : "+"}</span>
          {isAdded ? "Added" : "Add to Watchlist"}
        </button>
      </div>
    </article>
  );
}

export default MovieCard;
