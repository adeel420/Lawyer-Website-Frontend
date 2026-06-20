// import React from 'react';

// function Services() {
//   const services = [
//     { title: 'DUI/DWI Defense', desc: 'Aggressive defense strategies for drunk driving charges to protect your license and freedom.' },
//     { title: 'Drug Crime Defense', desc: 'Expert representation for drug possession, trafficking, and manufacturing charges.' },
//     { title: 'Violent Crime Defense', desc: 'Vigorous defense against assault, battery, and violent crime accusations.' },
//     { title: 'White Collar Crimes', desc: 'Defense for fraud, embezzlement, and financial crime allegations.' },
//     { title: 'Theft & Property Crimes', desc: 'Legal representation for theft, burglary, and property crime charges.' },
//     { title: 'Juvenile Defense', desc: 'Protecting the future of young defendants with compassionate legal guidance.' }
//   ];

//   return (
//     <div className="services-page">
//       <div className="container">
//         <h1>Areas of Practice</h1>
//         <p style={{ textAlign: 'center', marginBottom: '3rem' }}>Comprehensive criminal defense representation across all types of charges</p>
//         <div className="services-grid">
//           {services.map((service, index) => (
//             <div className="service-card" key={index}>
//               <div className="service-icon"></div>
//               <h3>{service.title}</h3>
//               <p>{service.desc}</p>
//               <button className="learn-more">Learn More &gt;</button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Services;


import React from 'react';

function Services() {
  const services = [
    { title: 'DUI/DWI Defense', desc: 'Aggressive defense strategies for drunk driving charges to protect your license and freedom.' },
    { title: 'Drug Crime Defense', desc: 'Expert representation for drug possession, trafficking, and manufacturing charges.' },
    { title: 'Violent Crime Defense', desc: 'Vigorous defense against assault, battery, and violent crime accusations.' },
    { title: 'White Collar Crimes', desc: 'Defense for fraud, embezzlement, and financial crime allegations.' },
    { title: 'Theft & Property Crimes', desc: 'Legal representation for theft, burglary, and property crime charges.' },
    { title: 'Juvenile Defense', desc: 'Protecting the future of young defendants with compassionate legal guidance.' }
  ];

  return (
    <div className="services-page">
      <div className="container">
        <h1>Areas of Practice</h1>
        <p className="services-subtitle">Comprehensive criminal defense representation across all types of charges</p>
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon-small"></div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <button className="learn-more">Learn More &gt;</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;