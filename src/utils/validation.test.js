import { validateBooking, isBookingValid } from './validation.js';

const NOW = new Date('2030-06-15T12:00:00');
const times = ['17:00', '18:30'];
const valid = { date: '2030-06-20', time: '18:30', guests: 4, occasion: 'Birthday' };

describe('validateBooking', () => {
  test('returns no errors for valid input', () => {
    expect(validateBooking(valid, times, NOW)).toEqual({});
    expect(isBookingValid(valid, times, NOW)).toBe(true);
  });

  test('accepts today as the date', () => {
    expect(validateBooking({ ...valid, date: '2030-06-15' }, times, NOW)).toEqual({});
  });

  test('rejects a missing or past date', () => {
    expect(validateBooking({ ...valid, date: '' }, times, NOW).date).toMatch(/choose a date/i);
    expect(validateBooking({ ...valid, date: '2030-06-14' }, times, NOW).date).toMatch(/past/i);
  });

  test('rejects an empty time or one that is not offered', () => {
    expect(validateBooking({ ...valid, time: '' }, times, NOW).time).toMatch(/choose a time/i);
    expect(validateBooking({ ...valid, time: '23:00' }, times, NOW).time).toMatch(/not available/i);
  });

  test.each([
    [0, /at least 1/i],
    [-3, /at least 1/i],
    [11, /at most 10/i],
    [2.5, /whole number/i],
    ['', /enter the number/i],
  ])('rejects guests = %p', (guests, message) => {
    expect(validateBooking({ ...valid, guests }, times, NOW).guests).toMatch(message);
  });

  test.each([1, 5, 10, '3'])('accepts guests = %p', (guests) => {
    expect(validateBooking({ ...valid, guests }, times, NOW).guests).toBeUndefined();
  });

  test('rejects an unknown occasion', () => {
    expect(validateBooking({ ...valid, occasion: 'Party' }, times, NOW).occasion).toBeDefined();
    expect(isBookingValid({ ...valid, occasion: '' }, times, NOW)).toBe(false);
  });
});
