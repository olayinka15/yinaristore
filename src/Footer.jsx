import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h4>Shop</h4>
          <Link to="/clothes">Clothes</Link>
          <Link to="/bags">Bags</Link>
          <Link to="/shoes">Shoes</Link>
          <Link to="/cosmetics">Cosmetics</Link>
        </div>

        <div className="footer-section">
          <h4>About</h4>
          <Link to="/our-story">Our Story</Link>
          <Link to="/reviews">Reviews</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-section">
          <h4>Help</h4>
          <Link to="/faqs">FAQs</Link>
        </div>

        <div className="footer-section">
          <h4>Legal</h4>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Yinari. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
