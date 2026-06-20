



// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';

// function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const navigate = useNavigate();

//   // ONLY THIS PART IS ADDED - SCROLL CLOSE FUNCTIONALITY
//   useEffect(() => {
//     const handleScroll = () => {
//       if (menuOpen) {
//         setMenuOpen(false);
//       }
//     };

//     window.addEventListener('scroll', handleScroll);
    
//     return () => {
//       window.removeEventListener('scroll', handleScroll);
//     };
//   }, [menuOpen]);

//   const toggleMenu = () => {
//     setMenuOpen(!menuOpen);
//   };

//   const closeMenu = () => {
//     setMenuOpen(false);
//   };

//   return (
//     <nav className="navbar">
//       <div className="navbar-container">
//         <Link to="/" className="logo-container" onClick={closeMenu}>
//           <div className="logo-image">
//              <img src="/images/logos.jpg" alt="Logo" className="logo-icon" />
//           </div>
//           <div className="logo-text">
//             <span className="firm-name">Syed Imran Law Associates</span>
//             <span className="tagline">Legal Consultancy</span>
//           </div>
//         </Link>
        
//         <div className="menu-icon" onClick={toggleMenu}>
//           {menuOpen ? '✕' : '☰'}
//         </div>
        
//         <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
//           <li><Link to="/" onClick={closeMenu}>Home</Link></li>
//           <li><Link to="/services" onClick={closeMenu}>Services</Link></li>
//           <li><Link to="/about" onClick={closeMenu}>About</Link></li>
//           <li><Link to="/testimonials" onClick={closeMenu}>Testimonials</Link></li>
//           <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
//           <li>
//             <button 
//               className="consultation-btn" 
//               onClick={() => {
//                 closeMenu();
//                 navigate('/consultation');
//               }}
//             >
//               Free Consultation
//             </button>
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;



import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Close menu when scrolling
  useEffect(() => {
    const handleScroll = () => {
      if (menuOpen) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [menuOpen]);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo-container" onClick={closeMenu}>
          <div className="logo-image">
            <img src="/images/logos.jpg" alt="Logo" className="logo-icon" />
          </div>
          <div className="logo-text">
            <span className="firm-name">Syed Imran Law Associates</span>
            <span className="tagline">legal consultancy</span>
          </div>
        </Link>
        
        <div className="menu-icon" onClick={toggleMenu}>
          {menuOpen ? '✕' : '☰'}
        </div>
        
        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/services" onClick={closeMenu}>Services</Link></li>
          <li><Link to="/about" onClick={closeMenu}>About</Link></li>
          <li><Link to="/testimonials" onClick={closeMenu}>Testimonials</Link></li>
          <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>
          
          {/* ========== ADMIN LINK - REMOVE THIS WHEN HANDING OVER ========== */}
          <li className="admin-nav-link">
            <Link to="/admin" onClick={closeMenu} style={{ color: '#c9a03d', fontWeight: 'bold' }}>
              🔒 Admin
            </Link>
          </li>
          {/* ========== END OF ADMIN LINK ========== */}
          
          <li>
            <button 
              className="consultation-btn" 
              onClick={() => {
                closeMenu();
                navigate('/consultation');
              }}
            >
              Free Consultation
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;