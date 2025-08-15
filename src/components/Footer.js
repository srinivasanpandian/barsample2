import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="content-wrapper">
        <div className="footer-grid">
          <div className="footer-section">
            <div className="footer-logo">
              <h3>Elysium</h3>
            </div>
            <p className="footer-description">
              Where luxury meets atmosphere. Experience the finest dining and entertainment 
              in an elegant setting designed for memorable moments.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">Facebook</a>
              <a href="#" className="social-link">Instagram</a>
              <a href="#" className="social-link">Twitter</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <div className="footer-links">
              <a href="#" className="footer-link">Home</a>
              <a href="#" className="footer-link">About Us</a>
              <a href="#" className="footer-link">Menu</a>
              <a href="#" className="footer-link">Events</a>
              <a href="#" className="footer-link">Gallery</a>
              <a href="#" className="footer-link">Contact</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-title">Services</h4>
            <div className="footer-links">
              <a href="#" className="footer-link">Private Events</a>
              <a href="#" className="footer-link">Catering</a>
              <a href="#" className="footer-link">Live Music</a>
              <a href="#" className="footer-link">Wine Tasting</a>
              <a href="#" className="footer-link">Cocktail Classes</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-title">Contact Info</h4>
            <div className="footer-contact">
              <p>📍 123 Luxury Avenue</p>
              <p>Downtown District, City</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>✉️ info@elysiumbar.com</p>
            </div>
          </div>
        </div>
        
        <div className="divider"></div>
        
        <div className="bottom-footer">
          <div className="copyright">
            © 2024 Elysium Bar. All rights reserved.
          </div>
          <div className="footer-bottom-links">
            <a href="#" className="footer-bottom-link">Privacy Policy</a>
            <a href="#" className="footer-bottom-link">Terms of Service</a>
            <a href="#" className="footer-bottom-link">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
