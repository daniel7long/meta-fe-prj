import { fetchAPI } from './api.js';

// Initial state for the available-times reducer: today's free slots.
export const initializeTimes = () => fetchAPI(new Date());

// Reducer: when the user picks a new date, load the slots for that date.
export const updateTimes = (state, action) => {
  switch (action.type) {
    case 'update': {
      // "YYYY-MM-DD" + midnight => parsed as local time (not UTC), avoiding off-by-one days.
      const date = new Date(`${action.date}T00:00:00`);
      return fetchAPI(date);
    }
    default:
      return state;
  }
};
