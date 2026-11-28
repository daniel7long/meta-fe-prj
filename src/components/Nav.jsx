import { useState } from 'react';
import { Link } from 'react-router-dom';

// Primary navigation. Each entry maps to a route (or an in-page anchor).
export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/#about' },
  { label: 'Menu', to: '/menu' },
  { label: 'Reservations', to: '/booking' },
  { label: 'Order Online', to: '/order-online' },
  { label: 'Login', to: '/login' },
];

function Nav() {
  // On small screens the list collapses behind a toggle button.
  const [open, setOpen] = useState(false);

  return (
    <nav aria-label="Main navigation" className="nav">
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-list"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
        <span aria-hidden="true">☰</span>
      </button>
      <ul id="nav-list" className={open ? 'nav-list open' : 'nav-list'}>
        {NAV_LINKS.map(({ label, to }) => (
          <li key={label}>
            <Link to={to} onClick={() => setOpen(false)}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
