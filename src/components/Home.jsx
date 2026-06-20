

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  
  const pointsList = [
    "✓ Free Business Consultation",
    "✓ NTN (Individual & Business)",
    "✓ Income Tax Return / Filer",
    "✓ FBR, PRA Notices Response",
    "✓ FBR, Regional Tax Office Transfer",
    "✓ Sales Tax Registration & Return",
    "✓ Business Registration (Individual, Partnership, Company)",
    "✓ Lahore Chamber of Commerce Membership (LCCI)",
    "✓ Trademark & Copyrights (IPO)",
    "✓ Import & Export License (PSW)",
    "✓ Punjab Revenue Authority (PRA)",
    "✓ Bookkeeping, Accounting & Accounting Software",
    "✓ Pakistan Software Export Board License (PSEB)",
    "✓ Punjab Food Authority Certificate (PFA)"
  ];

  const [currentPointIndex, setCurrentPointIndex] = useState(0);
  const [visiblePoints, setVisiblePoints] = useState([]);

  useEffect(() => {
    if (currentPointIndex < pointsList.length) {
      const timer = setTimeout(() => {
        setVisiblePoints(prev => [...prev, pointsList[currentPointIndex]]);
        setCurrentPointIndex(prev => prev + 1);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [currentPointIndex, pointsList]);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-top-row">
            {/* <div className="specialist-tag">CRIMINAL DEFENCE SPECIALIST</div> */}
            <div className="badges">
              {/* <span className="badge">✓ 15+ Years Experience</span>
              <span className="badge">✓ Available 24/7</span> */}
            </div>
          </div>

          <div className="hero-heading">
            <h1>Attorney Imran</h1>
            {/* <h2>Your Shield Against <span>Criminal Charges</span></h2> */}
            <h2>We Shield <span>Your Rights</span></h2>
          </div>

          <p className="hero-description">
            With 15+ years of experience defending clients across all  matters in Pakistan, 
            I provide aggressive representation and fight tirelessly to protect your rights, freedom, and future.
          </p>

          <div className="hero-action">
            <button className="free-consultation-btn" onClick={() => navigate('/consultation')}>
              Get Free Consultation
            </button>
            <div className="call-now">
              <span className="call-icon">📞</span>
              <span className="call-text">Call Now:</span>
              <span className="call-number">+92 313-4419695</span>
            </div>
          </div>
        </div>
      </section>

      {/* Image - Outside Container, No Top Gap, Reduced Size */}
      <img 
        src="/images/image.jpg" 
        alt="Attorney Imran with Law Firm Logo" 
        className="hero-combined-image"
      />

      {/* Points Section */}
      <div className="animated-points-section">
        <div className="container">
          <h3 className="points-heading">Our Business Services</h3>
          <div className="points-container">
            {visiblePoints.map((point, index) => (
              <div key={index} className="point-item fade-in-up">
                <span className="point-bullet">📋</span>
                <span className="point-text">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-wrapper">
            <div className="stat-box">
              <h3>15+</h3>
              <p>Years of Experience</p>
            </div>
            <div className="stat-box">
              <h3>2000+</h3>
              <p>Cases Defended</p>
            </div>
            <div className="stat-box">
              <h3>95%</h3>
              <p>Success Rate</p>
            </div>
            <div className="stat-box">
              <h3>24/7</h3>
              <p>Emergency Support</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;