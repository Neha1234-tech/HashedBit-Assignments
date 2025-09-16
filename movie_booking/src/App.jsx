import React from "react";
import { Routes, Route } from "react-router-dom";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";
import BookingPage from "./components/BookingPage";
import ConfirmationPage from "./components/ConfirmationPage";

function App() {
  return (
    <div className="app-container">
      <h1 className="title">🎬 Movie Booking App</h1>
      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/book/:id" element={<BookingPage />} />
        <Route path="/confirmation" element={<ConfirmationPage />} />
      </Routes>
    </div>
  );
}

export default App;
