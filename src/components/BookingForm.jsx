import { useState } from 'react';
import { toDateString } from '../utils/api.js';
import {
  validateBooking,
  MIN_GUESTS,
  MAX_GUESTS,
  OCCASION_OPTIONS,
} from '../utils/validation.js';

export const OCCASIONS = OCCASION_OPTIONS;

/**
 * Controlled reservation form with two layers of validation:
 *  1. HTML5 attributes (required, min, max) for native browser feedback;
 *  2. JavaScript validation (validateBooking) that drives inline error messages and
 *     keeps the submit button disabled until every field is valid.
 *
 * Props:
 *  - availableTimes: string[] of free slots for the selected date
 *  - dispatch: reducer dispatch used to reload slots when the date changes
 *  - submitForm: called with the form data on submit
 */
function BookingForm({ availableTimes, dispatch, submitForm }) {
  const today = toDateString(new Date());

  const [date, setDate] = useState(today);
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  // Fields the user has interacted with - errors only show after a field is "touched".
  const [touched, setTouched] = useState({});

  const values = { date, time, guests, occasion };
  const errors = validateBooking(values, availableTimes);
  const isValid = Object.keys(errors).length === 0;

  const touch = (field) => setTouched((t) => ({ ...t, [field]: true }));
  const showError = (field) => touched[field] && errors[field];

  const handleDateChange = (e) => {
    setDate(e.target.value);
    setTime(''); // the previously chosen slot may not exist on the new date
    dispatch({ type: 'update', date: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) {
      // Reveal every message if someone submits (e.g. via Enter) with invalid data.
      setTouched({ date: true, time: true, guests: true, occasion: true });
      return;
    }
    submitForm({ date, time, guests: Number(guests), occasion });
  };

  // Shared aria props wiring a field to its error message.
  const fieldProps = (field) => ({
    'aria-invalid': showError(field) ? 'true' : 'false',
    'aria-describedby': showError(field) ? `${field}-error` : undefined,
    onBlur: () => touch(field),
  });

  const renderError = (field) =>
    showError(field) && (
      <p className="error" id={`${field}-error`} role="alert">
        {errors[field]}
      </p>
    );

  return (
    <form className="booking-form" onSubmit={handleSubmit} aria-labelledby="booking-heading" noValidate>
      <div className="field">
        <label htmlFor="res-date">Choose date</label>
        <input
          type="date"
          id="res-date"
          value={date}
          min={today}
          required
          onChange={handleDateChange}
          {...fieldProps('date')}
        />
        {renderError('date')}
      </div>

      <div className="field">
        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          value={time}
          required
          onChange={(e) => setTime(e.target.value)}
          {...fieldProps('time')}
        >
          <option value="" disabled>Select a time</option>
          {availableTimes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        {availableTimes.length === 0 && (
          <p className="hint">No tables are available on this date. Please pick another day.</p>
        )}
        {renderError('time')}
      </div>

      <div className="field">
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          id="guests"
          placeholder="1"
          min={MIN_GUESTS}
          max={MAX_GUESTS}
          step="1"
          required
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          {...fieldProps('guests')}
        />
        <p className="hint">Between {MIN_GUESTS} and {MAX_GUESTS} guests.</p>
        {renderError('guests')}
      </div>

      <div className="field">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          value={occasion}
          required
          onChange={(e) => setOccasion(e.target.value)}
          {...fieldProps('occasion')}
        >
          {OCCASIONS.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        {renderError('occasion')}
      </div>

      <button
        type="submit"
        className="btn btn-primary"
        disabled={!isValid}
        aria-label="Make your reservation"
      >
        Make Your reservation
      </button>
    </form>
  );
}

export default BookingForm;
