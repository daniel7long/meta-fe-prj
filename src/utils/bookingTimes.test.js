import { initializeTimes, updateTimes } from './bookingTimes.js';
import { fetchAPI, submitAPI } from './api.js';

beforeEach(() => localStorage.clear());

describe('initializeTimes', () => {
  test('returns a non-empty list of times for today', () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
    expect(times).toEqual(fetchAPI(new Date()));
  });
});

describe('updateTimes', () => {
  test('returns the times for the date in the "update" action', () => {
    const result = updateTimes([], { type: 'update', date: '2030-06-20' });
    expect(result).toEqual(fetchAPI(new Date('2030-06-20T00:00:00')));
  });

  test('returns the same state for unknown actions', () => {
    const state = ['17:00'];
    expect(updateTimes(state, { type: 'nope' })).toBe(state);
  });

  test('gives an empty list for an invalid date instead of crashing', () => {
    expect(updateTimes([], { type: 'update', date: '' })).toEqual([]);
  });
});

describe('booking API', () => {
  test('is deterministic per date', () => {
    const d = new Date('2030-03-10T00:00:00');
    expect(fetchAPI(d)).toEqual(fetchAPI(d));
  });

  test('submitAPI stores a booking and then hides that slot (no double booking)', () => {
    const date = '2030-03-10';
    const [slot] = fetchAPI(new Date(`${date}T00:00:00`));
    expect(submitAPI({ date, time: slot })).toBe(true);
    expect(fetchAPI(new Date(`${date}T00:00:00`))).not.toContain(slot);
    expect(submitAPI({ date, time: slot })).toBe(false);
  });

  test('submitAPI rejects incomplete data', () => {
    expect(submitAPI(null)).toBe(false);
    expect(submitAPI({ date: '2030-03-10' })).toBe(false);
  });
});
