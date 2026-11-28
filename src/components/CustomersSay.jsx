// Testimonials: star rating, customer photo, name and review.
export const REVIEWS = [
  { id: 1, name: 'Sara', rating: 5, image: '/images/user1.svg', text: 'Best Greek salad in Chicago, and the staff were lovely.' },
  { id: 2, name: 'Miguel', rating: 4, image: '/images/user2.svg', text: 'Great bruschetta. Booking a table online was super easy.' },
  { id: 3, name: 'Priya', rating: 5, image: '/images/user3.svg', text: 'We celebrated our anniversary here - unforgettable evening.' },
  { id: 4, name: 'Tom', rating: 4, image: '/images/user4.svg', text: 'Lemon dessert is a must. Cosy atmosphere.' },
];

// Renders e.g. "★★★★☆" visually, with a text alternative for screen readers.
export function Stars({ rating }) {
  return (
    <span role="img" aria-label={`Rated ${rating} out of 5`} className="stars">
      {'★'.repeat(rating)}
      {'☆'.repeat(5 - rating)}
    </span>
  );
}

function CustomersSay() {
  return (
    <section className="testimonials" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading">Testimonials</h2>
      <ul className="review-list">
        {REVIEWS.map((r) => (
          <li key={r.id} className="review">
            <Stars rating={r.rating} />
            <div className="review-user">
              <img src={r.image} alt={`${r.name}'s profile`} width="48" height="48" />
              <strong>{r.name}</strong>
            </div>
            <blockquote>{r.text}</blockquote>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default CustomersSay;
