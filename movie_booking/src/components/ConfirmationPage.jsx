import React from "react";
import { useLocation, Link } from "react-router-dom";

function ConfirmationPage() {
  const location = useLocation();
  const { bookingId, name, email, mobile } = location.state || {};

  if (!bookingId) {
    return <h2>No booking found!</h2>;
  }

  return (
    <div className="movie-details">
      <h2>✅ Seat Booked Successfully!</h2>
      <p><strong>Booking ID:</strong> {bookingId}</p>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Mobile:</strong> {mobile}</p>
      <Link to="/" className="details-btn">Back to Home</Link>
    </div>
  );
}

export default ConfirmationPage;
