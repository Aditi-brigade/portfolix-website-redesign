import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

// Navbar.jsx — Black themed navbar
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar navbar--black">
      <div className="navbar__container">
        <Link to="/" className="navbar__logo" onClick={closeMenu}>
          Portfolix<span className="navbar__logo-accent">Tech</span>
        </Link>

        <button
          className="navbar__hamburger"
          onClick={toggleMenu}
          aria-label="Toggle navigation"
        >
          <span className={`navbar__bar ${menuOpen ? "navbar__bar--open" : ""}`}></span>
          <span className={`navbar__bar ${menuOpen ? "navbar__bar--open" : ""}`}></span>
          <span className={`navbar__bar ${menuOpen ? "navbar__bar--open" : ""}`}></span>
        </button>

        <nav className={`navbar__nav ${menuOpen ? "navbar__nav--open" : ""}`}>
          <NavLink to="/" className="navbar__link" onClick={closeMenu} end>
            Home
          </NavLink>
          <NavLink to="/about" className="navbar__link" onClick={closeMenu}>
            About Us
          </NavLink>
          <NavLink to="/services" className="navbar__link" onClick={closeMenu}>
            Services
          </NavLink>
          <NavLink to="/contact" className="navbar__link navbar__link--cta" onClick={closeMenu}>
            Contact Us
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
