import React from "react";
import { Link } from "react-router-dom";
import movie1 from "../assets/movie1.jpg";
import movie2 from "../assets/movie2.jpg";
import movie3 from "../assets/movie3.jpg";
import movie4 from "../assets/movie4.jpg";

const movies = [
  { id: 1, title: "Movie One", image: movie1 },
  { id: 2, title: "Movie Two", image: movie2 },
  { id: 3, title: "Movie Three", image: movie3 },
  { id: 4, title: "Movie Four", image: movie4 },
];

function MovieList() {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <div className="movie-card" key={movie.id}>
          <img src={movie.image} alt={movie.title} />
          <h3>{movie.title}</h3>
          <Link to={`/movie/${movie.id}`} className="details-btn">
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}

export default MovieList;
