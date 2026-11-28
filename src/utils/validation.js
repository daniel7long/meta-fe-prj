import { toDateString } from './api.js';

export const MIN_GUESTS = 1;
export const MAX_GUESTS = 10;
export const OCCASION_OPTIONS = ['Birthday', 'Anniversary'];

/**
 * Validates the booking form values.
 * Returns an object keyed by field name containing a human readable message for every
 * invalid field. An empty object means the form is valid.
 *
 * @param {{date: string, time: string, guests: number|string, occasion: string}} values
 * @param {string[]} availableTimes slots currently offered for the chosen date
 * @param {Date} [now] injectable "today" so the function is easy to test
 */
export function validateBooking(values, availableTimes = [], now = new Date()) {
  const errors = {};
  const { date, time, guests, occasion } = values;

  if (!date) {
    errors.date = 'Please choose a date.';
  } else if (Number.isNaN(new Date(`${date}T00:00:00`).getTime())) {
    errors.date = 'That is not a valid date.';
  } else if (date < toDateString(now)) {
    errors.date = 'The date cannot be in the past.';
  }

  if (!time) {
    errors.time = 'Please choose a time.';
  } else if (!availableTimes.includes(time)) {
    errors.time = 'That time is not available. Please choose another.';
  }

  const n = Number(guests);
  if (guests === '' || guests === null || guests === undefined) {
    errors.guests = 'Please enter the number of guests.';
  } else if (!Number.isInteger(n)) {
    errors.guests = 'The number of guests must be a whole number.';
  } else if (n < MIN_GUESTS) {
    errors.guests = `You must book for at least ${MIN_GUESTS} guest.`;
  } else if (n > MAX_GUESTS) {
    errors.guests = `We can seat at most ${MAX_GUESTS} guests per booking.`;
  }

  if (!OCCASION_OPTIONS.includes(occasion)) {
    errors.occasion = 'Please choose an occasion.';
  }

  return errors;
}

export const isBookingValid = (values, availableTimes, now) =>
  Object.keys(validateBooking(values, availableTimes, now)).length === 0;
