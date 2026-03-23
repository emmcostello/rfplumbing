function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <h1>Expert Plumbing & Heating Services</h1>

          <p>
            Professional, reliable, and affordable plumbing and heating
            solutions for your home and business.
          </p>

          <ul>
            <li>✔ Experienced plumber and bathroom fitter</li>
            <li>✔ Emergency Call Out</li>
            <li>✔ Free Quotes & Advice</li>
            <li>✔ Fully Insured & Guaranteed</li>
          </ul>

          <div className="hero-buttons">
            <button>Get a Free Quote</button>
            <button>Call Now</button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952"
            alt="Plumber working"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
