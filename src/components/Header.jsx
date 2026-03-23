import "./Header.css";

function Header() {
  return (
    <header>
      {/* Top Bar */}
      <div className="topbar">
        <div className="container topbar-content">
          <div className="topbar-left">
            <span>📞 07831 535452</span>
            <span>✉️ info@rfplumbing.co.uk</span>
          </div>
          <div className="topbar-right"></div>
        </div>
      </div>

      {/* Main Header */}
      <div className="navbar">
        <div className="container navbar-content">
          {/* Logo */}
          <div className="logo">
            <div className="logo-box">RF</div>
            <div>
              <h1>RF Plumbing & Heating</h1>
              <p>A Friendly and Professional Service You Can Trust</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="nav">
            <a href="#">Home</a>
            <a href="#">Services</a>
            <a href="#">About</a>
            <a href="#">Gallery</a>
            <a href="#">Contact</a>
          </nav>

          {/* CTA */}
          <a href="#" className="cta">
            Get a Quote
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
