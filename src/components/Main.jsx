import { useReducer, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import HomePage from '../pages/HomePage.jsx';
import BookingPage from '../pages/BookingPage.jsx';
import ConfirmedBooking from '../pages/ConfirmedBooking.jsx';
import PlaceholderPage from '../pages/PlaceholderPage.jsx';
import { submitAPI } from '../utils/api.js';
import { initializeTimes, updateTimes } from '../utils/bookingTimes.js';

// <main> landmark: owns the booking state and the route table.
function Main() {
  const navigate = useNavigate();
  const [availableTimes, dispatch] = useReducer(updateTimes, undefined, initializeTimes);
  const [error, setError] = useState('');

  // Send the booking to the API; go to the confirmation page on success.
  const submitForm = (formData) => {
    if (submitAPI(formData)) {
      setError('');
      navigate('/confirmed', { state: { booking: formData } });
    } else {
      // Slot taken in the meantime (or bad data): refresh the list and tell the user.
      dispatch({ type: 'update', date: formData.date });
      setError('Sorry, that time is no longer available. Please choose another time.');
    }
  };

  return (
    <main id="main-content" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/booking"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
              error={error}
            />
          }
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
        <Route path="/menu" element={<PlaceholderPage title="Menu" />} />
        <Route path="/order-online" element={<PlaceholderPage title="Order Online" />} />
        <Route path="/login" element={<PlaceholderPage title="Login" />} />
        <Route
          path="*"
          element={<PlaceholderPage title="Page not found" message="Sorry, we couldn't find that page." />}
        />
      </Routes>
    </main>
  );
}

export default Main;
