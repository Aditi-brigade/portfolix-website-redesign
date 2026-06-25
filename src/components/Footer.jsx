import { Link } from "react-router-dom";

// Footer.jsx — shown on every page via App.jsx
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">

        {/* Brand column */}
        <div className="footer__brand">
          <h2 className="footer__logo">
            Portfolix<span className="footer__logo-accent">Tech</span>
          </h2>
          <p className="footer__tagline">
            Creativity in our bloodline. We build digital experiences that leave a lasting impression.
          </p>
          <div className="footer__socials">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="footer__social-link">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="footer__social-link">LinkedIn</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer__social-link">Twitter</a>
            <a href="https://behance.net" target="_blank" rel="noreferrer" className="footer__social-link">Behance</a>
          </div>
        </div>

        {/* Quick Links column */}
        <div className="footer__column">
          <h3 className="footer__heading">Quick Links</h3>
          <ul className="footer__list">
            <li><Link to="/" className="footer__link">Home</Link></li>
            <li><Link to="/about" className="footer__link">About Us</Link></li>
            <li><Link to="/services" className="footer__link">Services</Link></li>
            <li><Link to="/contact" className="footer__link">Contact Us</Link></li>
          </ul>
        </div>

        {/* Services column */}
        <div className="footer__column">
          <h3 className="footer__heading">Services</h3>
          <ul className="footer__list">
            <li><Link to="/services" className="footer__link">Web Development</Link></li>
            <li><Link to="/services" className="footer__link">Mobile App Development</Link></li>
            <li><Link to="/services" className="footer__link">AI &amp; ML Solutions</Link></li>
            <li><Link to="/services" className="footer__link">UI/UX Design</Link></li>
          </ul>
        </div>

        {/* Contact column */}
        <div className="footer__column">
          <h3 className="footer__heading">Contact Us</h3>
          <ul className="footer__list footer__list--contact">
            <li className="footer__contact-item">
              <span className="footer__contact-icon">📍</span>
              Ground Floor, KUBZ, Padamughal, Kakkanad, Kerala 682037
            </li>
            <li className="footer__contact-item">
              <span className="footer__contact-icon">📞</span>
              +91 799 472 1792
            </li>
            <li className="footer__contact-item">
              <span className="footer__contact-icon">✉️</span>
              portfolix.tech@gmail.com
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <p className="footer__copy">
          &copy; {currentYear} Portfolix Enterprise Pvt. Ltd. All rights reserved.
        </p>
        <div className="footer__legal">
          <a href="#" className="footer__legal-link">Privacy Policy</a>
          <a href="#" className="footer__legal-link">Terms &amp; Conditions</a>
          <a href="#" className="footer__legal-link">Cookies</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
