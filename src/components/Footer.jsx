import { Link } from 'react-router-dom';
import { NAV_LINKS } from './Nav.jsx';

function Footer() {
  return (
    <footer className="site-footer">
      <img src="/images/logo.svg" alt="Little Lemon logo" width="160" height="44" />

      {/* "Doormat" navigation - repeats the main links */}
      <nav aria-label="Footer navigation">
        <h2>Doormat Navigation</h2>
        <ul>
          {NAV_LINKS.map(({ label, to }) => (
            <li key={label}>
              <Link to={to}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="contact-heading">
        <h2 id="contact-heading">Contact</h2>
        <address>
          123 Town Street, Chicago, IL
          <br />
          <a href="tel:+13125550123">(312) 555-0123</a>
          <br />
          <a href="mailto:hello@littlelemon.example">hello@littlelemon.example</a>
        </address>
      </section>

      <section aria-labelledby="social-heading">
        <h2 id="social-heading">Social Media</h2>
        <ul>
          <li><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></li>
          <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
          <li><a href="https://x.com" target="_blank" rel="noreferrer">X</a></li>
        </ul>
      </section>
    </footer>
  );
}

export default Footer;
