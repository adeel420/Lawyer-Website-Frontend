// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// function ConsultationForm() {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     phone: '',
//     category: '',
//     subcategory: '',
//     preferredDate: '',
//     caseDetails: ''
//   });

//   // Complete Category and Subcategory Data (20 Categories)
//   const categoryData = {
//     'civil': {
//       name: 'Civil Law',
//       icon: '📄',
//       subcategories: [
//         'Property Disputes',
//         'Contract Disputes',
//         'Recovery of Money',
//         'Landlord-Tenant Issues',
//         'Consumer Protection Cases',
//         'Defamation Cases',
//         'Injunction Cases'
//       ]
//     },
//     'criminal': {
//       name: 'Criminal Law',
//       icon: '⚖️',
//       subcategories: [
//         'Bail Applications',
//         'FIR and Police Matters',
//         'Theft Cases',
//         'Fraud Cases',
//         'Cybercrime Cases',
//         'Drug-Related Offenses',
//         'Assault and Violence Cases',
//         'Murder and Homicide Cases',
//         'Appeals and Revisions'
//       ]
//     },
//     'family': {
//       name: 'Family Law',
//       icon: '👨‍👩‍👧',
//       subcategories: [
//         'Marriage Registration',
//         'Divorce',
//         'Khula',
//         'Child Custody',
//         'Child Support',
//         'Maintenance Cases',
//         'Domestic Violence Cases',
//         'Guardianship Matters',
//         'Adoption'
//       ]
//     },
//     'corporate': {
//       name: 'Corporate & Business Law',
//       icon: '🏢',
//       subcategories: [
//         'Company Registration',
//         'Business Licensing',
//         'Partnership Agreements',
//         'Shareholder Agreements',
//         'Corporate Compliance',
//         'Mergers & Acquisitions',
//         'Business Dispute Resolution',
//         'Startup Legal Services'
//       ]
//     },
//     'employment': {
//       name: 'Employment & Labor Law',
//       icon: '👔',
//       subcategories: [
//         'Employment Contracts',
//         'Wrongful Termination',
//         'Workplace Harassment',
//         'Employee Benefits',
//         'Labor Disputes',
//         'Wage Claims',
//         'Workplace Safety Issues'
//       ]
//     },
//     'property': {
//       name: 'Property & Real Estate Law',
//       icon: '🏠',
//       subcategories: [
//         'Property Registration',
//         'Transfer of Ownership',
//         'Real Estate Transactions',
//         'Housing Society Matters',
//         'Land Acquisition',
//         'Construction Disputes',
//         'Property Verification'
//       ]
//     },
//     'tax': {
//       name: 'Tax Law',
//       icon: '💰',
//       subcategories: [
//         'Income Tax Matters',
//         'Sales Tax Issues',
//         'Tax Audits',
//         'Tax Appeals',
//         'Tax Planning',
//         'Corporate Tax Compliance'
//       ]
//     },
//     'immigration': {
//       name: 'Immigration Law',
//       icon: '🛂',
//       subcategories: [
//         'Visa Applications',
//         'Work Permits',
//         'Student Visas',
//         'Immigration Appeals',
//         'Citizenship Applications',
//         'Residency Matters'
//       ]
//     },
//     'intellectual': {
//       name: 'Intellectual Property (IP) Law',
//       icon: '®️',
//       subcategories: [
//         'Trademark Registration',
//         'Copyright Registration',
//         'Patent Filing',
//         'Trade Secret Protection',
//         'IP Litigation',
//         'Brand Protection'
//       ]
//     },
//     'cyber': {
//       name: 'Cyber Law',
//       icon: '💻',
//       subcategories: [
//         'Online Fraud',
//         'Data Privacy',
//         'Data Protection Compliance',
//         'Cybercrime Defense',
//         'Social Media Disputes',
//         'E-Commerce Legal Issues'
//       ]
//     },
//     'banking': {
//       name: 'Banking & Finance Law',
//       icon: '🏦',
//       subcategories: [
//         'Loan Agreements',
//         'Banking Disputes',
//         'Debt Recovery',
//         'Financial Compliance',
//         'Mortgage Matters',
//         'Securities Regulations'
//       ]
//     },
//     'constitutional': {
//       name: 'Constitutional Law',
//       icon: '📜',
//       subcategories: [
//         'Fundamental Rights Cases',
//         'Constitutional Petitions',
//         'Judicial Review',
//         'Public Interest Litigation'
//       ]
//     },
//     'environmental': {
//       name: 'Environmental Law',
//       icon: '🌿',
//       subcategories: [
//         'Pollution Cases',
//         'Environmental Compliance',
//         'Waste Management Regulations',
//         'Climate and Sustainability Issues'
//       ]
//     },
//     'insurance': {
//       name: 'Insurance Law',
//       icon: '🛡️',
//       subcategories: [
//         'Insurance Claims',
//         'Health Insurance Disputes',
//         'Vehicle Insurance Claims',
//         'Life Insurance Matters'
//       ]
//     },
//     'consumer': {
//       name: 'Consumer Protection Law',
//       icon: '🛒',
//       subcategories: [
//         'Defective Products',
//         'Service Complaints',
//         'Online Shopping Disputes',
//         'Consumer Court Representation'
//       ]
//     },
//     'medical': {
//       name: 'Medical & Healthcare Law',
//       icon: '🏥',
//       subcategories: [
//         'Medical Negligence',
//         'Hospital Disputes',
//         'Healthcare Regulations',
//         'Patient Rights Cases'
//       ]
//     },
//     'education': {
//       name: 'Education Law',
//       icon: '📚',
//       subcategories: [
//         'Student Rights',
//         'School/University Disputes',
//         'Admissions Issues',
//         'Academic Misconduct Cases'
//       ]
//     },
//     'adr': {
//       name: 'Alternative Dispute Resolution (ADR)',
//       icon: '🤝',
//       subcategories: [
//         'Arbitration',
//         'Mediation',
//         'Negotiation',
//         'Settlement Agreements'
//       ]
//     },
//     'humanrights': {
//       name: 'Human Rights Law',
//       icon: '✊',
//       subcategories: [
//         'Civil Rights Violations',
//         "Women's Rights",
//         'Child Rights',
//         'Minority Rights Cases'
//       ]
//     },
//     'estate': {
//       name: 'Estate Planning & Succession Law',
//       icon: '📝',
//       subcategories: [
//         'Wills and Testaments',
//         'Inheritance Matters',
//         'Probate Proceedings',
//         'Trust Formation',
//         'Succession Certificates'
//       ]
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === 'phone') {
//       const numbersOnly = value.replace(/[^0-9]/g, '');
//       setFormData({
//         ...formData,
//         [name]: numbersOnly
//       });
//     } else {
//       setFormData({
//         ...formData,
//         [name]: value
//       });
//     }

//     // Reset subcategory when category changes
//     if (name === 'category') {
//       setFormData(prev => ({
//         ...prev,
//         category: value,
//         subcategory: ''
//       }));
//     }
//   };

//   const handlePhoneKeyPress = (e) => {
//     if (!/[0-9]/.test(e.key)) {
//       e.preventDefault();
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!formData.category) {
//       alert('Please select a category so we can help you better!');
//       return;
//     }

//     if (!formData.subcategory && formData.category) {
//       alert('Please select a subcategory to help us understand your case better.');
//       return;
//     }

//     alert('Thank you! Your free consultation request has been submitted. Attorney Imran will contact you within 24 hours.');
//     navigate('/');
//   };

//   const currentCategory = categoryData[formData.category];
//   const showSubcategory = formData.category && currentCategory;

//   return (
//     <div className="form-page">
//       <div className="form-container">
//         <h1>Request Free Consultation</h1>
//         <p className="form-description">
//           Fill out the form below to schedule a free, confidential consultation with Attorney Imran.
//           All communications are protected by attorney-client privilege.
//         </p>

//         <form onSubmit={handleSubmit} className="consultation-form">
//           {/* Full Name */}
//           <div className="form-group">
//             <label>Full Name <span className="required">*</span></label>
//             <input
//               type="text"
//               name="fullName"
//               placeholder="Enter your full name"
//               value={formData.fullName}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           {/* Email */}
//           <div className="form-group">
//             <label>Email Address <span className="required">*</span></label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Enter your email address"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           {/* Phone */}
//           <div className="form-group">
//             <label>Phone Number <span className="required">*</span></label>
//             <input
//               type="tel"
//               name="phone"
//               placeholder="Enter your phone number (numbers only)"
//               value={formData.phone}
//               onChange={handleChange}
//               onKeyPress={handlePhoneKeyPress}
//               required
//               pattern="[0-9]+"
//               title="Please enter only numbers"
//               maxLength="15"
//             />
//             <small className="input-hint">Only numbers allowed (0-9)</small>
//           </div>

//           {/* Category Field - 20 Categories */}
//           <div className="form-group">
//             <label>Select Legal Category <span className="required">*</span></label>
//             <div className="category-grid">
//               {Object.entries(categoryData).map(([key, value]) => (
//                 <div
//                   key={key}
//                   className={`category-card ${formData.category === key ? 'selected' : ''}`}
//                   onClick={() => setFormData({...formData, category: key, subcategory: ''})}
//                 >
//                   <span className="category-icon">{value.icon}</span>
//                   <span className="category-name">{value.name}</span>
//                 </div>
//               ))}
//             </div>
//             <input type="hidden" name="category" value={formData.category} required />
//           </div>

//           {/* Subcategory Field */}
//           <div className="form-group">
//             <label>Subcategory <span className="required">*</span></label>

//             {showSubcategory ? (
//               <select
//                 name="subcategory"
//                 value={formData.subcategory}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="">Select {currentCategory.name} subcategory</option>
//                 {currentCategory.subcategories.map((sub, index) => (
//                   <option key={index} value={sub}>{sub}</option>
//                 ))}
//               </select>
//             ) : (
//               <div className="helpful-message">
//                 <span className="message-icon">💡</span>
//                 <p>
//                   <strong>Select a category above first</strong><br />
//                   Then we'll show you relevant subcategories to help you better.
//                 </p>
//               </div>
//             )}
//           </div>

//           {/* Preferred Date */}
//           <div className="form-group">
//             <label>Preferred Date <span className="required">*</span></label>
//             <input
//               type="date"
//               name="preferredDate"
//               value={formData.preferredDate}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           {/* Case Details */}
//           <div className="form-group">
//             <label>Case Details (Optional)</label>
//             <textarea
//               name="caseDetails"
//               rows="4"
//               placeholder="Please provide any additional details about your case..."
//               value={formData.caseDetails}
//               onChange={handleChange}
//             ></textarea>
//           </div>

//           <button type="submit" className="submit-button">
//             Request Free Consultation
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default ConsultationForm;

// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// function ConsultationForm() {
//   const navigate = useNavigate();

//   // ========== DEFINE THESE VARIABLES FIRST ==========
//   const phoneNumber = "0313-4419695";
//   const emailAddress = "syedimranlawassociates@gmail.com";
//   const whatsappNumber = phoneNumber.replace(/[^0-9]/g, '');

//   const [formData, setFormData] = useState({
//     fullName: '',
//     email: '',
//     phone: '',
//     category: '',
//     subcategory: '',
//     preferredDate: '',
//     caseDetails: ''
//   });

//   // Category Data
//   const categoryData = {
//     'civil': {
//       name: 'Civil Law',
//       icon: '📄',
//       subcategories: ['Property Disputes', 'Contract Disputes', 'Recovery of Money', 'Landlord-Tenant Issues', 'Consumer Protection Cases', 'Defamation Cases', 'Injunction Cases']
//     },
//     'criminal': {
//       name: 'Criminal Law',
//       icon: '⚖️',
//       subcategories: ['Bail Applications', 'FIR and Police Matters', 'Theft Cases', 'Fraud Cases', 'Cybercrime Cases', 'Drug-Related Offenses', 'Assault and Violence Cases', 'Murder and Homicide Cases', 'Appeals and Revisions']
//     },
//     'family': {
//       name: 'Family Law',
//       icon: '👨‍👩‍👧',
//       subcategories: ['Marriage Registration', 'Divorce', 'Khula', 'Child Custody', 'Child Support', 'Maintenance Cases', 'Domestic Violence Cases', 'Guardianship Matters', 'Adoption']
//     },
//     'corporate': {
//       name: 'Corporate & Business Law',
//       icon: '🏢',
//       subcategories: ['Company Registration', 'Business Licensing', 'Partnership Agreements', 'Shareholder Agreements', 'Corporate Compliance', 'Mergers & Acquisitions', 'Business Dispute Resolution', 'Startup Legal Services']
//     },
//     'employment': {
//       name: 'Employment & Labor Law',
//       icon: '👔',
//       subcategories: ['Employment Contracts', 'Wrongful Termination', 'Workplace Harassment', 'Employee Benefits', 'Labor Disputes', 'Wage Claims', 'Workplace Safety Issues']
//     },
//     'property': {
//       name: 'Property & Real Estate Law',
//       icon: '🏠',
//       subcategories: ['Property Registration', 'Transfer of Ownership', 'Real Estate Transactions', 'Housing Society Matters', 'Land Acquisition', 'Construction Disputes', 'Property Verification']
//     },
//     'tax': {
//       name: 'Tax Law',
//       icon: '💰',
//       subcategories: ['Income Tax Matters', 'Sales Tax Issues', 'Tax Audits', 'Tax Appeals', 'Tax Planning', 'Corporate Tax Compliance']
//     },
//     'immigration': {
//       name: 'Immigration Law',
//       icon: '🛂',
//       subcategories: ['Visa Applications', 'Work Permits', 'Student Visas', 'Immigration Appeals', 'Citizenship Applications', 'Residency Matters']
//     },
//     'intellectual': {
//       name: 'Intellectual Property (IP) Law',
//       icon: '®️',
//       subcategories: ['Trademark Registration', 'Copyright Registration', 'Patent Filing', 'Trade Secret Protection', 'IP Litigation', 'Brand Protection']
//     },
//     'cyber': {
//       name: 'Cyber Law',
//       icon: '💻',
//       subcategories: ['Online Fraud', 'Data Privacy', 'Data Protection Compliance', 'Cybercrime Defense', 'Social Media Disputes', 'E-Commerce Legal Issues']
//     },
//     'banking': {
//       name: 'Banking & Finance Law',
//       icon: '🏦',
//       subcategories: ['Loan Agreements', 'Banking Disputes', 'Debt Recovery', 'Financial Compliance', 'Mortgage Matters', 'Securities Regulations']
//     },
//     'constitutional': {
//       name: 'Constitutional Law',
//       icon: '📜',
//       subcategories: ['Fundamental Rights Cases', 'Constitutional Petitions', 'Judicial Review', 'Public Interest Litigation']
//     },
//     'environmental': {
//       name: 'Environmental Law',
//       icon: '🌿',
//       subcategories: ['Pollution Cases', 'Environmental Compliance', 'Waste Management Regulations', 'Climate and Sustainability Issues']
//     },
//     'insurance': {
//       name: 'Insurance Law',
//       icon: '🛡️',
//       subcategories: ['Insurance Claims', 'Health Insurance Disputes', 'Vehicle Insurance Claims', 'Life Insurance Matters']
//     },
//     'consumer': {
//       name: 'Consumer Protection Law',
//       icon: '🛒',
//       subcategories: ['Defective Products', 'Service Complaints', 'Online Shopping Disputes', 'Consumer Court Representation']
//     },
//     'medical': {
//       name: 'Medical & Healthcare Law',
//       icon: '🏥',
//       subcategories: ['Medical Negligence', 'Hospital Disputes', 'Healthcare Regulations', 'Patient Rights Cases']
//     },
//     'education': {
//       name: 'Education Law',
//       icon: '📚',
//       subcategories: ['Student Rights', 'School/University Disputes', 'Admissions Issues', 'Academic Misconduct Cases']
//     },
//     'adr': {
//       name: 'Alternative Dispute Resolution (ADR)',
//       icon: '🤝',
//       subcategories: ['Arbitration', 'Mediation', 'Negotiation', 'Settlement Agreements']
//     },
//     'humanrights': {
//       name: 'Human Rights Law',
//       icon: '✊',
//       subcategories: ['Civil Rights Violations', "Women's Rights", 'Child Rights', 'Minority Rights Cases']
//     },
//     'estate': {
//       name: 'Estate Planning & Succession Law',
//       icon: '📝',
//       subcategories: ['Wills and Testaments', 'Inheritance Matters', 'Probate Proceedings', 'Trust Formation', 'Succession Certificates']
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === 'phone') {
//       const numbersOnly = value.replace(/[^0-9]/g, '');
//       setFormData({
//         ...formData,
//         [name]: numbersOnly
//       });
//     } else {
//       setFormData({
//         ...formData,
//         [name]: value
//       });
//     }

//     if (name === 'category') {
//       setFormData(prev => ({
//         ...prev,
//         category: value,
//         subcategory: ''
//       }));
//     }
//   };

//   const handlePhoneKeyPress = (e) => {
//     if (!/[0-9]/.test(e.key)) {
//       e.preventDefault();
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!formData.category) {
//       alert('Please select a category or click "Can\'t decide? Contact Attorney Imran directly"');
//       return;
//     }

//     alert('Thank you! Your free consultation request has been submitted. Attorney Imran will contact you within 24 hours.');
//     navigate('/');
//   };

//   const currentCategory = categoryData[formData.category];
//   const showSubcategory = formData.category && currentCategory;

//   return (
//     <div className="form-page">
//       <div className="form-container">
//         <h1>Request Free Consultation</h1>
//         <p className="form-description">
//           Fill out the form below to schedule a free, confidential consultation with Attorney Imran.
//           All communications are protected by attorney-client privilege.
//         </p>

//         <form onSubmit={handleSubmit} className="consultation-form">
//           <div className="form-group">
//             <label>Full Name <span className="required">*</span></label>
//             <input
//               type="text"
//               name="fullName"
//               placeholder="Enter your full name"
//               value={formData.fullName}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Email Address <span className="required">*</span></label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Enter your email address"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Phone Number <span className="required">*</span></label>
//             <input
//               type="tel"
//               name="phone"
//               placeholder="Enter your phone number (numbers only)"
//               value={formData.phone}
//               onChange={handleChange}
//               onKeyPress={handlePhoneKeyPress}
//               required
//               pattern="[0-9]+"
//               title="Please enter only numbers"
//               maxLength="15"
//             />
//             <small className="input-hint">Only numbers allowed (0-9)</small>
//           </div>

//           {/* Category Section */}
//           <div className="form-group">
//             <label>Select Legal Category <span className="required">*</span></label>
//             <div className="category-grid">
//               {Object.entries(categoryData).map(([key, value]) => (
//                 <div
//                   key={key}
//                   className={`category-card ${formData.category === key ? 'selected' : ''}`}
//                   onClick={() => setFormData({...formData, category: key, subcategory: ''})}
//                 >
//                   <span className="category-icon">{value.icon}</span>
//                   <span className="category-name">{value.name}</span>
//                 </div>
//               ))}
//             </div>

//             {/* Can't Decide Section */}
//             <div className="cant-decide-section">
//               <p className="cant-decide-text">
//                 🤔 Can't decide which category fits your case?
//               </p>
//               <a
//                 href={`https://wa.me/${whatsappNumber}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="cant-decide-link"
//               >
//                 📞 Contact Attorney Imran Directly
//               </a>
//               <span className="cant-decide-or">or</span>
//               <a
//                 href={`mailto:${emailAddress}`}
//                 className="cant-decide-link"
//               >
//                 ✉️ Send an Email
//               </a>
//             </div>
//           </div>

//           {/* Subcategory Field */}
//           <div className="form-group">
//             <label>Subcategory <span className="required">*</span></label>

//             {showSubcategory ? (
//               <select
//                 name="subcategory"
//                 value={formData.subcategory}
//                 onChange={handleChange}
//                 required
//               >
//                 <option value="">Select {currentCategory.name} subcategory</option>
//                 {currentCategory.subcategories.map((sub, index) => (
//                   <option key={index} value={sub}>{sub}</option>
//                 ))}
//               </select>
//             ) : (
//               <div className="helpful-message">
//                 <span className="message-icon">💡</span>
//                 <p>
//                   <strong>Select a category above first</strong><br />
//                   Then we'll show you relevant subcategories to help you better.
//                 </p>
//               </div>
//             )}
//           </div>

//           <div className="form-group">
//             <label>Preferred Date <span className="required">*</span></label>
//             <input
//               type="date"
//               name="preferredDate"
//               value={formData.preferredDate}
//               onChange={handleChange}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Case Details (Optional)</label>
//             <textarea
//               name="caseDetails"
//               rows="4"
//               placeholder="Please provide any additional details about your case..."
//               value={formData.caseDetails}
//               onChange={handleChange}
//             ></textarea>
//           </div>

//           <button type="submit" className="submit-button">
//             Request Free Consultation
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default ConsultationForm;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

function ConsultationForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const phoneNumber = "0313-4419695";
  const emailAddress = "syedimranlawassociates@gmail.com";
  const whatsappNumber = phoneNumber.replace(/[^0-9]/g, "");

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    category: "",
    subcategory: "",
    preferredDate: "",
    caseDetails: "",
  });

  // Category Data
  const categoryData = {
    civil: {
      name: "Civil Law",
      icon: "📄",
      subcategories: [
        "Property Disputes",
        "Contract Disputes",
        "Recovery of Money",
        "Landlord-Tenant Issues",
        "Consumer Protection Cases",
        "Defamation Cases",
        "Injunction Cases",
      ],
    },
    criminal: {
      name: "Criminal Law",
      icon: "⚖️",
      subcategories: [
        "Bail Applications",
        "FIR and Police Matters",
        "Theft Cases",
        "Fraud Cases",
        "Cybercrime Cases",
        "Drug-Related Offenses",
        "Assault and Violence Cases",
        "Murder and Homicide Cases",
        "Appeals and Revisions",
      ],
    },
    family: {
      name: "Family Law",
      icon: "👨‍👩‍👧",
      subcategories: [
        "Marriage Registration",
        "Divorce",
        "Khula",
        "Child Custody",
        "Child Support",
        "Maintenance Cases",
        "Domestic Violence Cases",
        "Guardianship Matters",
        "Adoption",
      ],
    },
    corporate: {
      name: "Corporate & Business Law",
      icon: "🏢",
      subcategories: [
        "Company Registration",
        "Business Licensing",
        "Partnership Agreements",
        "Shareholder Agreements",
        "Corporate Compliance",
        "Mergers & Acquisitions",
        "Business Dispute Resolution",
        "Startup Legal Services",
      ],
    },
    employment: {
      name: "Employment & Labor Law",
      icon: "👔",
      subcategories: [
        "Employment Contracts",
        "Wrongful Termination",
        "Workplace Harassment",
        "Employee Benefits",
        "Labor Disputes",
        "Wage Claims",
        "Workplace Safety Issues",
      ],
    },
    property: {
      name: "Property & Real Estate Law",
      icon: "🏠",
      subcategories: [
        "Property Registration",
        "Transfer of Ownership",
        "Real Estate Transactions",
        "Housing Society Matters",
        "Land Acquisition",
        "Construction Disputes",
        "Property Verification",
      ],
    },
    tax: {
      name: "Tax Law",
      icon: "💰",
      subcategories: [
        "Income Tax Matters",
        "Sales Tax Issues",
        "Tax Audits",
        "Tax Appeals",
        "Tax Planning",
        "Corporate Tax Compliance",
      ],
    },
    immigration: {
      name: "Immigration Law",
      icon: "🛂",
      subcategories: [
        "Visa Applications",
        "Work Permits",
        "Student Visas",
        "Immigration Appeals",
        "Citizenship Applications",
        "Residency Matters",
      ],
    },
    intellectual: {
      name: "Intellectual Property (IP) Law",
      icon: "®️",
      subcategories: [
        "Trademark Registration",
        "Copyright Registration",
        "Patent Filing",
        "Trade Secret Protection",
        "IP Litigation",
        "Brand Protection",
      ],
    },
    cyber: {
      name: "Cyber Law",
      icon: "💻",
      subcategories: [
        "Online Fraud",
        "Data Privacy",
        "Data Protection Compliance",
        "Cybercrime Defense",
        "Social Media Disputes",
        "E-Commerce Legal Issues",
      ],
    },
    banking: {
      name: "Banking & Finance Law",
      icon: "🏦",
      subcategories: [
        "Loan Agreements",
        "Banking Disputes",
        "Debt Recovery",
        "Financial Compliance",
        "Mortgage Matters",
        "Securities Regulations",
      ],
    },
    constitutional: {
      name: "Constitutional Law",
      icon: "📜",
      subcategories: [
        "Fundamental Rights Cases",
        "Constitutional Petitions",
        "Judicial Review",
        "Public Interest Litigation",
      ],
    },
    environmental: {
      name: "Environmental Law",
      icon: "🌿",
      subcategories: [
        "Pollution Cases",
        "Environmental Compliance",
        "Waste Management Regulations",
        "Climate and Sustainability Issues",
      ],
    },
    insurance: {
      name: "Insurance Law",
      icon: "🛡️",
      subcategories: [
        "Insurance Claims",
        "Health Insurance Disputes",
        "Vehicle Insurance Claims",
        "Life Insurance Matters",
      ],
    },
    consumer: {
      name: "Consumer Protection Law",
      icon: "🛒",
      subcategories: [
        "Defective Products",
        "Service Complaints",
        "Online Shopping Disputes",
        "Consumer Court Representation",
      ],
    },
    medical: {
      name: "Medical & Healthcare Law",
      icon: "🏥",
      subcategories: [
        "Medical Negligence",
        "Hospital Disputes",
        "Healthcare Regulations",
        "Patient Rights Cases",
      ],
    },
    education: {
      name: "Education Law",
      icon: "📚",
      subcategories: [
        "Student Rights",
        "School/University Disputes",
        "Admissions Issues",
        "Academic Misconduct Cases",
      ],
    },
    adr: {
      name: "Alternative Dispute Resolution (ADR)",
      icon: "🤝",
      subcategories: [
        "Arbitration",
        "Mediation",
        "Negotiation",
        "Settlement Agreements",
      ],
    },
    humanrights: {
      name: "Human Rights Law",
      icon: "✊",
      subcategories: [
        "Civil Rights Violations",
        "Women's Rights",
        "Child Rights",
        "Minority Rights Cases",
      ],
    },
    estate: {
      name: "Estate Planning & Succession Law",
      icon: "📝",
      subcategories: [
        "Wills and Testaments",
        "Inheritance Matters",
        "Probate Proceedings",
        "Trust Formation",
        "Succession Certificates",
      ],
    },
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      const numbersOnly = value.replace(/[^0-9]/g, "");
      setFormData((prev) => ({ ...prev, [name]: numbersOnly }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handlePhoneKeyPress = (e) => {
    if (!/[0-9]/.test(e.key)) {
      e.preventDefault();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.category) {
      showToast("Please select a legal category first", "error");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/consultations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Something went wrong");
      }

      showToast(
        "Your consultation request has been submitted successfully! Attorney Imran will contact you within 24 hours.",
        "success",
      );
      setTimeout(() => navigate("/"), 2000);
    } catch (error) {
      console.error("Submission error:", error);

      const existingSubmissions = JSON.parse(
        localStorage.getItem("consultation_requests") || "[]",
      );
      const newSubmission = {
        id: Date.now(),
        ...formData,
        submittedAt: new Date().toLocaleString(),
        status: "unread",
      };
      existingSubmissions.push(newSubmission);
      localStorage.setItem(
        "consultation_requests",
        JSON.stringify(existingSubmissions),
      );

      showToast(
        "Server is offline. Your request has been saved locally.",
        "error",
      );
      setTimeout(() => navigate("/"), 2000);
    } finally {
      setLoading(false);
    }
  };

  const currentCategory = categoryData[formData.category];
  const showSubcategory = formData.category && currentCategory;

  return (
    <div className="form-page">
      <div className="form-container">
        <h1>Request Free Consultation</h1>
        <p className="form-description">
          Fill out the form below to schedule a free, confidential consultation
          with Attorney Imran. All communications are protected by
          attorney-client privilege.
        </p>

        <form onSubmit={handleSubmit} className="consultation-form">
          <div className="form-group">
            <label>
              Full Name <span className="required">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>
              Email Address <span className="required">*</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>
              Phone Number <span className="required">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number (numbers only)"
              value={formData.phone}
              onChange={handleChange}
              onKeyPress={handlePhoneKeyPress}
              required
              pattern="[0-9]+"
              title="Please enter only numbers"
              maxLength="15"
            />
            <small className="input-hint">Only numbers allowed (0-9)</small>
          </div>

          {/* Category Section */}
          <div className="form-group">
            <label>
              Select Legal Category <span className="required">*</span>
            </label>
            <div className="category-grid">
              {Object.entries(categoryData).map(([key, value]) => (
                <div
                  key={key}
                  className={`category-card ${formData.category === key ? "selected" : ""}`}
                  onClick={() =>
                    setFormData({ ...formData, category: key, subcategory: "" })
                  }
                >
                  <span className="category-icon">{value.icon}</span>
                  <span className="category-name">{value.name}</span>
                </div>
              ))}
            </div>

            {/* Can't Decide Section */}
            <div className="cant-decide-section">
              <p className="cant-decide-text">
                🤔 Can't decide which category fits your case?
              </p>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="cant-decide-link"
              >
                📞 Contact Attorney Imran Directly
              </a>
              <span className="cant-decide-or">or</span>
              <a href={`mailto:${emailAddress}`} className="cant-decide-link">
                ✉️ Send an Email
              </a>
            </div>
          </div>

          {/* Subcategory Field */}
          <div className="form-group">
            <label>
              Subcategory <span className="required">*</span>
            </label>

            {showSubcategory ? (
              <select
                name="subcategory"
                value={formData.subcategory}
                onChange={(e) => setFormData({...formData, subcategory: e.target.value})}
                required
              >
                <option value="" disabled>
                  Select {currentCategory.name} subcategory
                </option>
                {currentCategory.subcategories.map((sub, index) => (
                  <option key={index} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            ) : (
              <div className="helpful-message">
                <span className="message-icon">💡</span>
                <p>
                  <strong>Select a category above first</strong>
                  <br />
                  Then we'll show you relevant subcategories to help you better.
                </p>
              </div>
            )}
          </div>

          <div className="form-group">
            <label>
              Preferred Date <span className="required">*</span>
            </label>
            <input
              type="date"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Case Details (Optional)</label>
            <textarea
              name="caseDetails"
              rows="4"
              placeholder="Please provide any additional details about your case..."
              value={formData.caseDetails}
              onChange={handleChange}
            ></textarea>
          </div>

          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? (
              <span className="spinner"></span>
            ) : (
              "Request Free Consultation"
            )}
          </button>
        </form>

        {toast && (
          <div className={`toast toast-${toast.type}`}>
            <span>{toast.type === "success" ? "✓" : "✕"}</span>
            {toast.message}
          </div>
        )}
      </div>
    </div>
  );
}

export default ConsultationForm;
