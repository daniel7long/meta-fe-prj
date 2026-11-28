// "About" section describing the restaurant, with the owners' photos.
function Chicago() {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="about-text">
        <h2 id="about-heading">Little Lemon</h2>
        <h3>Chicago</h3>
        <p>
          Little Lemon is owned by two Italian brothers, Mario and Adrian, who moved to the United
          States to pursue their shared dream of owning a restaurant. To craft the menu, Mario
          relies on family recipes and his experience as a chef in Italy, while Adrian does the
          marketing and keeps the dining room running smoothly.
        </p>
        <p>
          Everything is made with fresh, locally sourced ingredients and a good dose of lemon.
        </p>
      </div>
      <div className="about-images">
        <img src="/images/restaurant-a.svg" alt="Mario, chef and co-owner, in the kitchen" />
        <img src="/images/restaurant-b.svg" alt="Adrian, co-owner, welcoming guests" />
      </div>
    </section>
  );
}

export default Chicago;
