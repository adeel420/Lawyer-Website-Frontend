// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// function Testimonials() {
//   const navigate = useNavigate();
  
//   const testimonials = [
//     { text: "Attorney Imran got my DUI charges dismissed. He was professional, knowledgeable, and fought hard for me. Highly recommended!", name: "- Sarah M." },
//     { text: "Attorney Imran got my DUI charges dismissed. He was professional, knowledgeable, and fought hard for me. Highly recommended!", name: "- John D." },
//     { text: "Attorney Imran got my DUI charges dismissed. He was professional, knowledgeable, and fought hard for me. Highly recommended!", name: "- Michael R." }
//   ];

//   return (
//     <div className="testimonials-page">
//       <div className="container">
//         <h1>What My Clients Say</h1>
//         <p className="subtitle">Real results from real clients who trusted me with their defense</p>
        
//         <div className="testimonials-grid">
//           {testimonials.map((testimonial, index) => (
//             <div className="testimonial-card" key={index}>
//               <div className="testimonial-icon">"</div>
//               <p>{testimonial.text}</p>
//               <h4>{testimonial.name}</h4>
//             </div>
//           ))}
//         </div>

//         <div className="dont-face">
//           <h2>Don't Face Criminal Charges Alone</h2>
//           <p style={{ marginTop: '1rem', marginBottom: '2rem' }}>Every minute counts when you're facing criminal charges. Contact Attorney Imran now for a free consultation and start building your defense today.</p>
//           <button className="cta-button" onClick={() => navigate('/consultation')}>
//             Free Consultation
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Testimonials;


// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// function Testimonials() {
//   const navigate = useNavigate();
  
//   const testimonials = [
//     { text: "Attorney Imran got my DUI charges dismissed. He was professional, knowledgeable, and fought hard for me. Highly recommended!", name: "- Sarah M." },
//     { text: "Attorney Imran got my DUI charges dismissed. He was professional, knowledgeable, and fought hard for me. Highly recommended!", name: "- John D." },
//     { text: "Attorney Imran got my DUI charges dismissed. He was professional, knowledgeable, and fought hard for me. Highly recommended!", name: "- Michael R." }
//   ];

//   return (
//     <div className="testimonials-page">
//       <div className="container">
//         <h1>What My Clients Say</h1>
//         <p className="testimonials-subtitle">Real results from real clients who trusted me with their defense</p>
        
//         <div className="testimonials-row">
//           {testimonials.map((testimonial, index) => (
//             <div className="testimonial-item" key={index}>
//               <div className="testimonial-img"></div>
//               <div className="quote-mark">"</div>
//               <p>{testimonial.text}</p>
//               <h4>{testimonial.name}</h4>
//             </div>
//           ))}
//         </div>

//         <div className="dont-face-section">
//           <h2>Don't Face Criminal Charges Alone</h2>
//           <p>Every minute counts when you're facing criminal charges. Contact Attorney Imran now for a free consultation and start building your defense today.</p>
//           <button className="cta-button" onClick={() => navigate('/consultation')}>
//             Free Consultation
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Testimonials;


import React from 'react';
import { useNavigate } from 'react-router-dom';

function Testimonials() {
  const navigate = useNavigate();
  
  const phoneNumber = "0313-4419695";
  const emailAddress = "syedimranlawassociates@gmail.com";
  const whatsappNumber = phoneNumber.replace(/[^0-9]/g, '');

  const testimonials = [
    { text: "Attorney Imran got my DUI charges dismissed. He was professional, knowledgeable, and fought hard for me. Highly recommended!", name: "- Sarah M." },
    { text: "Attorney Imran got my DUI charges dismissed. He was professional, knowledgeable, and fought hard for me. Highly recommended!", name: "- John D." },
    { text: "Attorney Imran got my DUI charges dismissed. He was professional, knowledgeable, and fought hard for me. Highly recommended!", name: "- Michael R." }
  ];

  return (
    <div className="testimonials-page">
      <div className="container">
        <h1>What My Clients Say</h1>
        <p className="testimonials-subtitle">Real results from real clients who trusted me with their defense</p>
        
        <div className="testimonials-row">
          {testimonials.map((testimonial, index) => (
            <div className="testimonial-item" key={index}>
              <div className="testimonial-img"></div>
              <div className="quote-mark">"</div>
              <p>{testimonial.text}</p>
              <h4>{testimonial.name}</h4>
            </div>
          ))}
        </div>

        <div className="dont-face-section">
          {/* ONLY THESE 2 LINES CHANGED - REST IS SAME */}
          <h2>"Legal challenges come in many forms. So does our expertise."</h2>
          <p>No matter the complexity of your case, Attorney Imran has the experience to guide you.</p>
          
          <a 
            href={`https://wa.me/${whatsappNumber}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="contact-link"
          >
            📞 Call Now: {phoneNumber}
          </a>
          
          <a 
            href={`mailto:${emailAddress}`} 
            className="contact-link"
          >
            ✉️ Email: {emailAddress}
          </a>
          
          <br />
          <button className="cta-button" onClick={() => navigate('/consultation')}>
            Free Consultation
          </button>
        </div>
      </div>
    </div>
  );
}

export default Testimonials;