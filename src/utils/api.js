// Local stand-in for the course's remote booking API
// (https://raw.githubusercontent.com/courseraap/capstone/main/api.js).
// It exposes the same two functions - fetchAPI(date) and submitAPI(formData) - but
// ships with the app so the project has no runtime dependency on a third-party script
// and can be unit tested. Confirmed bookings are kept in localStorage so a slot that was
// already reserved is no longer offered (prevents double booking).

const STORAGE_KEY = 'little-lemon-bookings';

// Deterministic pseudo-random generator so a given date always yields the same slots.
function seededRandom(seed) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return () => (s = (s * a) % m) / m;
}

// Format a Date as YYYY-MM-DD in local time (matches <input type="date"> values).
export function toDateString(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function readBookings() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return []; // storage unavailable or corrupted - behave as if nothing is booked
  }
}

/**
 * Returns the list of free reservation times ("17:00", "17:30", ...) for a date.
 * @param {Date} date
 * @returns {string[]}
 */
export function fetchAPI(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return [];

  const random = seededRandom(date.getDate() + date.getMonth() * 31);
  const slots = [];
  for (let hour = 17; hour <= 23; hour++) {
    if (random() < 0.6) slots.push(`${hour}:00`);
    if (hour < 23 && random() < 0.6) slots.push(`${hour}:30`);
  }
  if (slots.length === 0) slots.push('18:00'); // never leave a day completely empty

  const day = toDateString(date);
  const taken = readBookings()
    .filter((b) => b.date === day)
    .map((b) => b.time);
  return slots.filter((t) => !taken.includes(t));
}

/**
 * Submits the booking. Resolves to true when stored, false when the slot is gone
 * or the payload is incomplete.
 * @param {{date: string, time: string}} formData
 * @returns {boolean}
 */
export function submitAPI(formData) {
  if (!formData || !formData.date || !formData.time) return false;

  const available = fetchAPI(new Date(`${formData.date}T00:00:00`));
  if (!available.includes(formData.time)) return false; // someone else took it

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...readBookings(), formData]));
  } catch {
    // Storage full/blocked: the booking is still accepted for this session.
  }
  return true;
}
