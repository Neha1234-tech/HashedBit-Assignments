import React from "react";
import { useParams, Link } from "react-router-dom";
import movie1 from "../assets/movie1.jpg"; // Chhichhore
import movie2 from "../assets/movie2.jpg"; // 12th Fail
import movie3 from "../assets/movie3.jpg"; // 3 Idiots
import movie4 from "../assets/movie4.jpg"; // Mission Mangal

const movies = [
  {
    id: 1,
    title: "Chhichhore",
    image: movie1,
    description: "A heartfelt story about friendship, college life, and the importance of never giving up.",
    year: 2019,
    rating: "⭐ 8.2/10"
  },
  {
    id: 2,
    title: "12th Fail",
    image: movie2,
    description: "An inspiring journey of a small-town boy who overcomes struggles to crack UPSC.",
    year: 2023,
    rating: "⭐ 9.0/10"
  },
  {
    id: 3,
    title: "3 Idiots",
    image: movie3,
    description: "A comedy-drama about three engineering students and their struggle to follow their passion.",
    year: 2009,
    rating: "⭐ 8.4/10"
  },
  {
    id: 4,
    title: "Mission Mangal",
    image: movie4,
    description: "Based on the true story of ISRO scientists who made India's Mars mission possible.",
    year: 2019,
    rating: "⭐ 7.5/10"
  },
];

function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) {
    return <h2>Movie not found</h2>;
  }

  return (
    <div className="movie-details">
      <h2>{movie.title}</h2>
      <img src={movie.image} alt={movie.title} />
      <p>{movie.description}</p>
      <p><strong>Year:</strong> {movie.year}</p>
      <p><strong>Rating:</strong> {movie.rating}</p>
      <Link to={`/book/${movie.id}`} className="details-btn">
        Book Seat
      </Link>
    </div>
  );
}

export default MovieDetails;
