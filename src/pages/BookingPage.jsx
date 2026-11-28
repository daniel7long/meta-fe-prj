import BookingForm from '../components/BookingForm.jsx';

// Reservations page: heading + intro copy + the form.
function BookingPage({ availableTimes, dispatch, submitForm, error }) {
  return (
    <section className="booking" aria-labelledby="booking-heading">
      <h1 id="booking-heading">Reserve a table</h1>
      <p className="booking-intro">
        Pick a date and time, tell us how many are coming, and we&apos;ll save you a seat.
      </p>
      {error && <p role="alert" className="error form-status">{error}</p>}
      <BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />
    </section>
  );
}

export default BookingPage;
