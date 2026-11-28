import { Link } from 'react-router-dom';

// Data source for this week's specials.
export const SPECIALS = [
  {
    id: 'greek-salad',
    name: 'Greek Salad',
    price: '$12.99',
    image: '/images/greek-salad.svg',
    alt: 'Greek salad with feta cheese and olives',
    description:
      'The famous Greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.',
  },
  {
    id: 'bruschetta',
    name: 'Bruschetta',
    price: '$5.99',
    image: '/images/bruschetta.svg',
    alt: 'Grilled bread topped with tomato',
    description:
      'Our bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
  },
  {
    id: 'lemon-dessert',
    name: 'Lemon Dessert',
    price: '$5.00',
    image: '/images/lemon-dessert.svg',
    alt: 'Slice of lemon cake',
    description:
      "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
  },
];

// Horizontally scrollable list of weekly specials; each card links to ordering.
function Specials() {
  return (
    <section className="specials" aria-labelledby="specials-heading">
      <div className="section-head">
        <h2 id="specials-heading">This week&apos;s specials!</h2>
        <Link to="/menu" className="btn btn-primary">
          Online Menu
        </Link>
      </div>
      <ul className="cards" tabIndex={0} aria-label="Weekly specials, scroll horizontally for more">
        {SPECIALS.map((dish) => (
          <li key={dish.id} className="card">
            <img src={dish.image} alt={dish.alt} />
            <div className="card-body">
              <div className="card-title">
                <h3>{dish.name}</h3>
                <span className="price">{dish.price}</span>
              </div>
              <p>{dish.description}</p>
              <Link to="/order-online" aria-label={`Order ${dish.name} for delivery`}>
                Order a delivery 🛵
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Specials;
