function Home() {
  return (
    <section className="page-panel home-page">
      <div className="hero-card">
        <div className="hero-copy">
          <span className="eyebrow">E-COMMCE STORE</span>
          <h1>Discover products, users.</h1>
          <div className="hero-actions">
            <a className="button button-primary" href="/products">
              Browse Products
            </a>
            <a className="button button-secondary" href="/users">
              View Users
            </a>
          </div>
        </div>
          </div>
      <div className="feature-grid">
        <article className="feature-card">
          <h3>Live Search</h3>
          <p>Filter products and users instantly with a clean search experience.</p>
        </article>
        <article className="feature-card">
          <h3>Data Cards</h3>
          <p>Modern cards that highlight product images, prices, and user details.</p>
        </article>
        <article className="feature-card">
          <h3>Responsive Layout</h3>
          <p>Styled for desktop and mobile with elegant spacing and gradients.</p>
        </article>
      </div>
    </section>
  );
}

export default Home;
