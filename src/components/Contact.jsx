


import React from 'react';

function Contact() {
  const phoneNumber = "0313-4419695";
  const emailAddress = "syedimranlawassociates@gmail.com";
  const whatsappNumber = phoneNumber.replace(/[^0-9]/g, '');
  const address = "Office no.2, Ground Floor, Sandhu Plaza # II, 13 Fane Road, Near Punjab Bar Council, Lahore";

  return (
    <div className="contact-page">
      <div className="container">
        {/* Header */}
        <div className="contact-header">
          <h2>Contact Information</h2>
          <h3>Get in Touch</h3>
          <p className="available-text">Available 24/7 for legal services</p>
        </div>

        {/* Contact Details with Icons */}
        <div className="contact-details-row">
          <div className="contact-info-item">
            <div className="contact-icon">📞</div>
            <div className="contact-info-text">
              <strong>Call Us</strong>
              <a 
                href={`https://wa.me/${whatsappNumber}`} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: '#555', textDecoration: 'none', fontSize: '0.95rem' }}
              >
                {phoneNumber}
              </a>
            </div>
          </div>
          <div className="contact-info-item">
            <div className="contact-icon">✉️</div>
            <div className="contact-info-text">
              <strong>Email Us</strong>
              <a 
                href={`mailto:${emailAddress}`} 
                style={{ color: '#555', textDecoration: 'none', fontSize: '0.95rem' }}
              >
                {emailAddress}
              </a>
            </div>
          </div>
          <div className="contact-info-item">
            <div className="contact-icon">📍</div>
            <div className="contact-info-text">
              <strong>Visit Us</strong>
              <p>{address}</p>
            </div>
          </div>
        </div>

        {/* Imran Law Associates Section */}
        <div className="law-associates-section">
          <h4>Syed Imran Law Associates</h4>
          <p>Dedicated  defense attorney fighting for your rights and freedom.</p>
        </div>

        {/* Practice Areas and Resources */}
        <div className="contact-bottom-grid">
          <div className="practice-areas">
            <h4>Practice Areas</h4>
            <ul>
              <li>DUI/DWI Defense</li>
              <li>Drug Crimes</li>
              <li>Violent Crimes</li>
              <li>White Collar Crimes</li>
            </ul>
          </div>
          <div className="resources">
            <h4>Resources</h4>
            <ul>
              <li>Your Rights</li>
              <li>Legal Process</li>
              <li>FAQs</li>
              <li>Blog</li>
            </ul>
          </div>
          <div className="important-notice">
            <h4>Important Notice</h4>
            <p>If you've been arrested, remain silent and ask for your attorney immediately.</p>
            <p className="emergency-phone">
              <a 
                href={`https://wa.me/${whatsappNumber}`} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: '#c9a03d', textDecoration: 'none', fontWeight: 'bold' }}
              >
                Call {phoneNumber} now!
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;