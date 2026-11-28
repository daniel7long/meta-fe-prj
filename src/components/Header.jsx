import { Link } from 'react-router-dom';
import Nav from './Nav.jsx';

function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="logo-link" aria-label="Little Lemon - home">
        <img src="/images/logo.svg" alt="Little Lemon logo" width="160" height="44" />
      </Link>
      <Nav />
    </header>
  );
}

export default Header;
