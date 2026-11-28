# Little Lemon - Reserve a Table

Capstone project for the Meta Front-End Developer course. A responsive React web app for the
Little Lemon restaurant (Chicago) with a homepage and an online table-reservation feature.

## Live site

**https://little-lemon-vert.vercel.app** - hosted on Vercel and redeployed automatically on every
push to `main`.

## Features

- **Homepage**: navigation bar, hero with a "Reserve a Table" call to action, horizontally
  scrollable weekly specials, testimonials with star ratings, an about section and a footer.
- **Booking page** (`/booking`): controlled `BookingForm` with date, time, number of guests and
  occasion. Available times are loaded by date from a booking API and the form is validated.
- **Confirmation page** (`/confirmed`) shown after a successful reservation.
- **Responsive** layout (CSS Grid + Flexbox) with a collapsible menu on small screens.
- **Accessible**: semantic landmarks (`header`, `nav`, `main`, `footer`), skip link, labelled
  form controls, `aria-invalid`/`aria-describedby` error wiring, `role="alert"` messages, image
  alt text, visible focus styles and sufficient colour contrast.

## Getting started

Requirements: [Node.js](https://nodejs.org/) 18 or newer and npm.

```bash
git clone https://github.com/daniel7long/meta-fe-prj.git
cd meta-fe-prj
npm install
npm start          # dev server at http://localhost:3000
```

| Command            | What it does                                |
| ------------------ | ------------------------------------------- |
| `npm start`        | Start the development server (port 3000)    |
| `npm run build`    | Create a production build in `dist/`        |
| `npm run preview`  | Serve the production build locally          |
| `npm test`         | Run the unit tests once                     |
| `npm run test:watch` | Run the tests in watch mode               |

## Project structure

```
src/
  App.jsx                 Root layout: header / main / footer
  components/             Nav, Header, Footer, Main (routes + booking state), CallToAction,
                          Specials, CustomersSay, Chicago, BookingForm
  pages/                  HomePage, BookingPage, ConfirmedBooking, PlaceholderPage
  utils/
    api.js                fetchAPI(date) / submitAPI(data) booking API (see below)
    bookingTimes.js       initializeTimes + updateTimes (reducer for available times)
    validation.js         validateBooking - pure validation rules for the form
public/images/            SVG logo and illustrations
```

## Booking logic

- `Main` owns the state with `useReducer(updateTimes, undefined, initializeTimes)`. Selecting a
  date dispatches `{ type: 'update', date }`, which calls `fetchAPI` for that day.
- On submit, `submitForm` calls `submitAPI`. When it returns `true` the user is navigated to
  `/confirmed`; otherwise (for example the slot was just taken) an error message is displayed and
  the list of times is refreshed.
- The course provides the API as a remote script. To keep the app self-contained and testable, a
  local implementation with the same function names lives in `src/utils/api.js`. Confirmed
  bookings are saved in `localStorage` so a reserved slot is not offered again.

## Validation

Two layers are applied in `BookingForm`:

1. **HTML5**: `required`, `type="date"` with `min` = today, `type="number"` with `min="1"`
   and `max="10"`.
2. **JavaScript** (`src/utils/validation.js`): date not in the past, time must be one of the
   offered slots, guests a whole number from 1 to 10, occasion must be a known option. Error
   messages appear inline once a field has been visited and the submit button stays disabled
   until the form is valid.

## Testing

Tests use [Vitest](https://vitest.dev/) (Jest-compatible API) with React Testing Library.

- `BookingForm.test.jsx` - HTML5 attributes, valid/invalid states, submission, date change.
- `validation.test.js` - every validation rule, valid and invalid inputs.
- `bookingTimes.test.js` - `initializeTimes`, `updateTimes` and the booking API.
- `App.test.jsx` - landmarks, alt text, routing, and the end-to-end booking flow.

```bash
npm test
```

## Notes

- Built with Vite instead of Create React App (which is deprecated); the component structure and
  routes follow the course exercises.
- Images are simple SVG placeholders so the project has no external asset dependencies.
