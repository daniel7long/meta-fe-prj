import { useState } from 'react';
import { toDateString } from '../utils/api.js';

export const OCCASIONS = ['Birthday', 'Anniversary'];

/**
 * Controlled reservation form.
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

  const handleDateChange = (e) => {
    setDate(e.target.value);
    setTime(''); // the previously chosen slot may not exist on the new date
    dispatch({ type: 'update', date: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitForm({ date, time, guests: Number(guests), occasion });
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit} aria-labelledby="booking-heading">
      <div className="field">
        <label htmlFor="res-date">Choose date</label>
        <input type="date" id="res-date" value={date} min={today} required onChange={handleDateChange} />
      </div>

      <div className="field">
        <label htmlFor="res-time">Choose time</label>
        <select id="res-time" value={time} required onChange={(e) => setTime(e.target.value)}>
          <option value="" disabled>Select a time</option>
          {availableTimes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          id="guests"
          placeholder="1"
          min="1"
          max="10"
          required
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="occasion">Occasion</label>
        <select id="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
          {OCCASIONS.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
      </div>

      <button type="submit" className="btn btn-primary">Make Your reservation</button>
    </form>
  );
}

export default BookingForm;
