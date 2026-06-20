




import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const phoneNumber = "0313-4419695";
  const emailAddress = "syedimranlawassociates@gmail.com";

  // Remove + and special characters for WhatsApp link
  const whatsappNumber = phoneNumber.replace(/[^0-9]/g, '');

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Syed Imran Law Associates</h4>
          <p>Dedicated  defense attorney fighting for your rights and freedom.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/testimonials">Testimonials</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          {/* WhatsApp Link */}
          <p>
            <a 
              href={`https://wa.me/${whatsappNumber}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="footer-link"
            >
              📞 {phoneNumber}
            </a>
          </p>
          {/* Email Link */}
          <p>
            <a 
              href={`mailto:${emailAddress}`} 
              className="footer-link"
            >
              ✉️ {emailAddress}
            </a>
          </p>
          <p>📍 Lahore, Pakistan</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Imran Law Associates. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;