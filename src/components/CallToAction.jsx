import { Link } from 'react-router-dom';

// Hero / jumbotron: name, location, short description and the booking button.
function CallToAction() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-text">
        <h1 id="hero-heading">Little Lemon</h1>
        <h2>Chicago</h2>
        <p>
          We are a family owned Mediterranean restaurant, focused on traditional recipes served
          with a modern twist.
        </p>
        <Link to="/booking" className="btn btn-primary" aria-label="Reserve a table">
          Reserve a Table
        </Link>
      </div>
      <img src="/images/hero.svg" alt="A fresh Greek salad with lemons" className="hero-img" />
    </section>
  );
}

export default CallToAction;
