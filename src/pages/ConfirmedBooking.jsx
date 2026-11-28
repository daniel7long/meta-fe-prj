import { Link, useLocation } from 'react-router-dom';

// Shown after a successful submission. Booking details arrive via router state;
// opening the URL directly (no state) still renders a sensible generic message.
function ConfirmedBooking() {
  const { state } = useLocation();
  const booking = state?.booking;

  return (
    <section className="page-simple" aria-labelledby="confirmed-heading">
      <h1 id="confirmed-heading">Booking confirmed!</h1>
      {booking ? (
        <p role="status">
          Thank you - we&apos;ve reserved a table for {booking.guests}{' '}
          {booking.guests === 1 ? 'guest' : 'guests'} on {booking.date} at {booking.time} (
          {booking.occasion.toLowerCase()}). See you soon!
        </p>
      ) : (
        <p role="status">Your table is reserved. See you soon!</p>
      )}
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </section>
  );
}

export default ConfirmedBooking;
