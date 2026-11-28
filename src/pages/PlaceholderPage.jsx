import { Link } from 'react-router-dom';

// Stand-in for pages outside the scope of the reservation feature
// (Menu, Order Online, Login) and for unknown URLs.
function PlaceholderPage({ title, message = 'This page is coming soon.' }) {
  return (
    <section className="page-simple" aria-labelledby="page-heading">
      <h1 id="page-heading">{title}</h1>
      <p>{message}</p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </section>
  );
}

export default PlaceholderPage;
