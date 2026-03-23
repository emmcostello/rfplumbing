import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">RF Plumbing & Heating</div>

        <nav className="nav">
          <a href="#">Services</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>

        <a href="tel:07831 535452" className="cta">
          Call Now
        </a>
      </div>
    </header>
  );
}

export default Header;
