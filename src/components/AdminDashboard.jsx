// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// function AdminDashboard() {
//   const navigate = useNavigate();
//   const [submissions, setSubmissions] = useState([]);
//   const [filter, setFilter] = useState('all');
//   const [searchTerm, setSearchTerm] = useState('');

//   // Load submissions from localStorage
//   useEffect(() => {
//     const loadSubmissions = () => {
//       const stored = localStorage.getItem('consultation_requests');
//       if (stored) {
//         setSubmissions(JSON.parse(stored));
//       }
//     };
//     loadSubmissions();
//   }, []);

//   // Mark as read
//   const markAsRead = (id) => {
//     const updated = submissions.map(sub => 
//       sub.id === id ? { ...sub, status: 'read' } : sub
//     );
//     setSubmissions(updated);
//     localStorage.setItem('consultation_requests', JSON.stringify(updated));
//   };

//   // Delete submission
//   const deleteSubmission = (id) => {
//     if (window.confirm('Are you sure you want to delete this request?')) {
//       const updated = submissions.filter(sub => sub.id !== id);
//       setSubmissions(updated);
//       localStorage.setItem('consultation_requests', JSON.stringify(updated));
//     }
//   };

//   // Delete all
//   const deleteAll = () => {
//     if (window.confirm('Delete ALL submissions? This cannot be undone!')) {
//       setSubmissions([]);
//       localStorage.setItem('consultation_requests', JSON.stringify([]));
//     }
//   };

//   // Export to CSV
//   const exportToCSV = () => {
//     const headers = ['ID', 'Full Name', 'Email', 'Phone', 'Category', 'Subcategory', 'Preferred Date', 'Case Details', 'Submitted At', 'Status'];
//     const rows = submissions.map(sub => [
//       sub.id,
//       sub.fullName,
//       sub.email,
//       sub.phone,
//       sub.category,
//       sub.subcategory,
//       sub.preferredDate,
//       sub.caseDetails,
//       sub.submittedAt,
//       sub.status
//     ]);
    
//     const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
//     const blob = new Blob([csvContent], { type: 'text/csv' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `consultations_${new Date().toISOString().split('T')[0]}.csv`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   // Filter submissions
//   const filteredSubmissions = submissions.filter(sub => {
//     if (filter === 'unread' && sub.status !== 'unread') return false;
//     if (filter === 'read' && sub.status !== 'read') return false;
    
//     if (searchTerm) {
//       return sub.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//              sub.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//              sub.phone?.includes(searchTerm);
//     }
//     return true;
//   });

//   const unreadCount = submissions.filter(s => s.status === 'unread').length;

//   return (
//     <div className="admin-dashboard">
//       <div className="admin-header">
//         <h1>Admin Dashboard</h1>
//         <button className="logout-btn" onClick={() => navigate('/')}>← Back to Home</button>
//       </div>

//       <div className="admin-stats">
//         <div className="stat-card">
//           <h3>Total Requests</h3>
//           <p>{submissions.length}</p>
//         </div>
//         <div className="stat-card">
//           <h3>Unread</h3>
//           <p className="unread">{unreadCount}</p>
//         </div>
//         <div className="stat-card">
//           <h3>Read</h3>
//           <p>{submissions.length - unreadCount}</p>
//         </div>
//       </div>

//       <div className="admin-controls">
//         <div className="filter-buttons">
//           <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
//           <button className={filter === 'unread' ? 'active' : ''} onClick={() => setFilter('unread')}>Unread</button>
//           <button className={filter === 'read' ? 'active' : ''} onClick={() => setFilter('read')}>Read</button>
//         </div>
        
//         <div className="search-box">
//           <input
//             type="text"
//             placeholder="Search by name, email or phone..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>
        
//         <div className="action-buttons">
//           <button className="export-btn" onClick={exportToCSV}>📥 Export CSV</button>
//           <button className="delete-all-btn" onClick={deleteAll}>🗑 Delete All</button>
//         </div>
//       </div>

//       <div className="table-container">
//         <table className="admin-table">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Date</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Phone</th>
//               <th>Category</th>
//               <th>Subcategory</th>
//               <th>Preferred Date</th>
//               <th>Case Details</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredSubmissions.length === 0 ? (
//               <tr>
//                 <td colSpan="11" style={{ textAlign: 'center' }}>No submissions found</td>
//               </tr>
//             ) : (
//               filteredSubmissions.map((sub) => (
//                 <tr key={sub.id} className={sub.status === 'unread' ? 'unread-row' : ''}>
//                   <td>{sub.id}</td>
//                   <td>{sub.submittedAt}</td>
//                   <td>{sub.fullName}</td>
//                   <td>{sub.email}</td>
//                   <td>{sub.phone}</td>
//                   <td>{sub.category}</td>
//                   <td>{sub.subcategory}</td>
//                   <td>{sub.preferredDate}</td>
//                   <td className="case-details">{sub.caseDetails?.substring(0, 50)}...</td>
//                   <td>
//                     <span className={`status-badge ${sub.status}`}>
//                       {sub.status}
//                     </span>
//                   </td>
//                   <td>
//                     <button className="mark-read-btn" onClick={() => markAsRead(sub.id)}>✓</button>
//                     <button className="delete-btn" onClick={() => deleteSubmission(sub.id)}>🗑</button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;


// import React, { useState, useEffect } from 'react';

// function AdminDashboard() {
//   const [submissions, setSubmissions] = useState([]);
//   const [filter, setFilter] = useState('all');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [password, setPassword] = useState('');
//   const ADMIN_PASSWORD = 'admin123'; // Change this to your own password

//   // Check if already logged in
//   useEffect(() => {
//     const auth = localStorage.getItem('admin_auth');
//     if (auth === 'true') {
//       setIsAuthenticated(true);
//       loadSubmissions();
//     }
//   }, []);

//   const loadSubmissions = () => {
//     const stored = localStorage.getItem('consultation_requests');
//     if (stored) {
//       setSubmissions(JSON.parse(stored));
//     }
//   };

//   const handleLogin = (e) => {
//     e.preventDefault();
//     if (password === ADMIN_PASSWORD) {
//       setIsAuthenticated(true);
//       localStorage.setItem('admin_auth', 'true');
//       loadSubmissions();
//     } else {
//       alert('Wrong password!');
//     }
//   };

//   const handleLogout = () => {
//     setIsAuthenticated(false);
//     localStorage.removeItem('admin_auth');
//   };

//   // Mark as read
//   const markAsRead = (id) => {
//     const updated = submissions.map(sub =>
//       sub.id === id ? { ...sub, status: 'read' } : sub
//     );
//     setSubmissions(updated);
//     localStorage.setItem('consultation_requests', JSON.stringify(updated));
//   };

//   // Delete submission
//   const deleteSubmission = (id) => {
//     if (window.confirm('Are you sure you want to delete this request?')) {
//       const updated = submissions.filter(sub => sub.id !== id);
//       setSubmissions(updated);
//       localStorage.setItem('consultation_requests', JSON.stringify(updated));
//     }
//   };

//   // Delete all
//   const deleteAll = () => {
//     if (window.confirm('Delete ALL submissions? This cannot be undone!')) {
//       setSubmissions([]);
//       localStorage.setItem('consultation_requests', JSON.stringify([]));
//     }
//   };

//   // Export to CSV
//   const exportToCSV = () => {
//     const headers = ['ID', 'Full Name', 'Email', 'Phone', 'Category', 'Subcategory', 'Preferred Date', 'Case Details', 'Submitted At', 'Status'];
//     const rows = submissions.map(sub => [
//       sub.id,
//       sub.fullName,
//       sub.email,
//       sub.phone,
//       sub.category,
//       sub.subcategory,
//       sub.preferredDate,
//       sub.caseDetails,
//       sub.submittedAt,
//       sub.status
//     ]);
    
//     const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
//     const blob = new Blob([csvContent], { type: 'text/csv' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `consultations_${new Date().toISOString().split('T')[0]}.csv`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   // Filter submissions
//   const filteredSubmissions = submissions.filter(sub => {
//     if (filter === 'unread' && sub.status !== 'unread') return false;
//     if (filter === 'read' && sub.status !== 'read') return false;
    
//     if (searchTerm) {
//       return sub.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//              sub.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//              sub.phone?.includes(searchTerm);
//     }
//     return true;
//   });

//   const unreadCount = submissions.filter(s => s.status === 'unread').length;

//   // Login Screen
//   if (!isAuthenticated) {
//     return (
//       <div className="admin-login">
//         <div className="login-box">
//           <h2>Admin Login</h2>
//           <form onSubmit={handleLogin}>
//             <input
//               type="password"
//               placeholder="Enter Admin Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//             <button type="submit">Login</button>
//           </form>
//         </div>
//       </div>
//     );
//   }

//   // Admin Dashboard
//   return (
//     <div className="admin-dashboard">
//       <div className="admin-header">
//         <h1>Admin Dashboard</h1>
//         <button className="logout-btn" onClick={handleLogout}>Logout</button>
//       </div>

//       <div className="admin-stats">
//         <div className="stat-card">
//           <h3>Total Requests</h3>
//           <p>{submissions.length}</p>
//         </div>
//         <div className="stat-card">
//           <h3>Unread</h3>
//           <p className="unread">{unreadCount}</p>
//         </div>
//         <div className="stat-card">
//           <h3>Read</h3>
//           <p>{submissions.length - unreadCount}</p>
//         </div>
//       </div>

//       <div className="admin-controls">
//         <div className="filter-buttons">
//           <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
//           <button className={filter === 'unread' ? 'active' : ''} onClick={() => setFilter('unread')}>Unread</button>
//           <button className={filter === 'read' ? 'active' : ''} onClick={() => setFilter('read')}>Read</button>
//         </div>
        
//         <div className="search-box">
//           <input
//             type="text"
//             placeholder="Search by name, email or phone..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>
        
//         <div className="action-buttons">
//           <button className="export-btn" onClick={exportToCSV}>📥 Export CSV</button>
//           <button className="delete-all-btn" onClick={deleteAll}>🗑 Delete All</button>
//         </div>
//       </div>

//       <div className="table-container">
//         <table className="admin-table">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Date</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Phone</th>
//               <th>Category</th>
//               <th>Subcategory</th>
//               <th>Preferred Date</th>
//               <th>Case Details</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredSubmissions.length === 0 ? (
//               <tr>
//                 <td colSpan="11" style={{ textAlign: 'center' }}>No submissions found</td>
//               </tr>
//             ) : (
//               filteredSubmissions.map((sub) => (
//                 <tr key={sub.id} className={sub.status === 'unread' ? 'unread-row' : ''}>
//                   <td>{sub.id}</td>
//                   <td>{sub.submittedAt}</td>
//                   <td>{sub.fullName}</td>
//                   <td>{sub.email}</td>
//                   <td>{sub.phone}</td>
//                   <td>{sub.category}</td>
//                   <td>{sub.subcategory}</td>
//                   <td>{sub.preferredDate}</td>
//                   <td className="case-details">{sub.caseDetails?.substring(0, 50)}...</td>
//                   <td>
//                     <span className={`status-badge ${sub.status}`}>
//                       {sub.status}
//                     </span>
//                   </td>
//                   <td>
//                     <button className="mark-read-btn" onClick={() => markAsRead(sub.id)}>✓</button>
//                     <button className="delete-btn" onClick={() => deleteSubmission(sub.id)}>🗑</button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;



// import React, { useState, useEffect } from 'react';

// function AdminDashboard() {
//   const [submissions, setSubmissions] = useState([]);
//   const [filter, setFilter] = useState('all');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [password, setPassword] = useState('');
//   const ADMIN_PASSWORD = 'admin123'; // Change this to your own password

//   // Check if already logged in
//   useEffect(() => {
//     const auth = localStorage.getItem('admin_auth');
//     if (auth === 'true') {
//       setIsAuthenticated(true);
//       loadSubmissions();
//     }
//   }, []);

//   const loadSubmissions = () => {
//     const stored = localStorage.getItem('consultation_requests');
//     if (stored) {
//       setSubmissions(JSON.parse(stored));
//     }
//   };

//   const handleLogin = (e) => {
//     e.preventDefault();
//     if (password === ADMIN_PASSWORD) {
//       setIsAuthenticated(true);
//       localStorage.setItem('admin_auth', 'true');
//       loadSubmissions();
//     } else {
//       alert('Wrong password!');
//     }
//   };

//   const handleLogout = () => {
//     setIsAuthenticated(false);
//     localStorage.removeItem('admin_auth');
//   };

//   // Mark as read
//   const markAsRead = (id) => {
//     const updated = submissions.map(sub =>
//       sub.id === id ? { ...sub, status: 'read' } : sub
//     );
//     setSubmissions(updated);
//     localStorage.setItem('consultation_requests', JSON.stringify(updated));
//   };

//   // Delete submission
//   const deleteSubmission = (id) => {
//     if (window.confirm('Are you sure you want to delete this request?')) {
//       const updated = submissions.filter(sub => sub.id !== id);
//       setSubmissions(updated);
//       localStorage.setItem('consultation_requests', JSON.stringify(updated));
//     }
//   };

//   // Delete all
//   const deleteAll = () => {
//     if (window.confirm('Delete ALL submissions? This cannot be undone!')) {
//       setSubmissions([]);
//       localStorage.setItem('consultation_requests', JSON.stringify([]));
//     }
//   };

//   // Export to CSV
//   const exportToCSV = () => {
//     const headers = ['ID', 'Full Name', 'Email', 'Phone', 'Category', 'Subcategory', 'Preferred Date', 'Case Details', 'Submitted At', 'Status'];
//     const rows = submissions.map(sub => [
//       sub.id,
//       sub.fullName,
//       sub.email,
//       sub.phone,
//       sub.category,
//       sub.subcategory,
//       sub.preferredDate,
//       sub.caseDetails,
//       sub.submittedAt,
//       sub.status
//     ]);
    
//     const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
//     const blob = new Blob([csvContent], { type: 'text/csv' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `consultations_${new Date().toISOString().split('T')[0]}.csv`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   // ========== REPLY FUNCTIONS ==========
//   const replyViaWhatsApp = (phone) => {
//     const cleanPhone = phone.replace(/[^0-9]/g, '');
//     window.open(`https://wa.me/${cleanPhone}`, '_blank');
//   };

//   const replyViaEmail = (email, name) => {
//     const subject = encodeURIComponent('Response to your consultation request - Imran Law Associates');
//     const body = encodeURIComponent(
//       `Dear ${name},\n\n` +
//       `Thank you for contacting Imran Law Associates.\n\n` +
//       `I have received your consultation request and will get back to you shortly.\n\n` +
//       `If you need immediate assistance, please feel free to call us at 0313-4419695.\n\n` +
//       `Best regards,\n` +
//       `Attorney Imran\n` +
//       `Imran Law Associates`
//     );
//     window.open(`mailto:${email}?subject=${subject}&body=${body}`, '_blank');
//   };

//   const replyToClient = (phone, email, name) => {
//     const choice = window.confirm(
//       `How would you like to respond to ${name}?\n\n` +
//       `Click "OK" to send WhatsApp message\n` +
//       `Click "Cancel" to send Email`
//     );
    
//     if (choice) {
//       replyViaWhatsApp(phone);
//     } else {
//       replyViaEmail(email, name);
//     }
//   };
//   // ========== END OF REPLY FUNCTIONS ==========

//   // Filter submissions
//   const filteredSubmissions = submissions.filter(sub => {
//     if (filter === 'unread' && sub.status !== 'unread') return false;
//     if (filter === 'read' && sub.status !== 'read') return false;
    
//     if (searchTerm) {
//       return sub.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//              sub.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//              sub.phone?.includes(searchTerm);
//     }
//     return true;
//   });

//   const unreadCount = submissions.filter(s => s.status === 'unread').length;

//   // Login Screen
//   if (!isAuthenticated) {
//     return (
//       <div className="admin-login">
//         <div className="login-box">
//           <h2>Admin Login</h2>
//           <form onSubmit={handleLogin}>
//             <input
//               type="password"
//               placeholder="Enter Admin Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//             <button type="submit">Login</button>
//           </form>
//         </div>
//       </div>
//     );
//   }

//   // Admin Dashboard
//   return (
//     <div className="admin-dashboard">
//       <div className="admin-header">
//         <h1>Admin Dashboard</h1>
//         <button className="logout-btn" onClick={handleLogout}>Logout</button>
//       </div>

//       <div className="admin-stats">
//         <div className="stat-card">
//           <h3>Total Requests</h3>
//           <p>{submissions.length}</p>
//         </div>
//         <div className="stat-card">
//           <h3>Unread</h3>
//           <p className="unread">{unreadCount}</p>
//         </div>
//         <div className="stat-card">
//           <h3>Read</h3>
//           <p>{submissions.length - unreadCount}</p>
//         </div>
//       </div>

//       <div className="admin-controls">
//         <div className="filter-buttons">
//           <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
//           <button className={filter === 'unread' ? 'active' : ''} onClick={() => setFilter('unread')}>Unread</button>
//           <button className={filter === 'read' ? 'active' : ''} onClick={() => setFilter('read')}>Read</button>
//         </div>
        
//         <div className="search-box">
//           <input
//             type="text"
//             placeholder="Search by name, email or phone..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>
        
//         <div className="action-buttons">
//           <button className="export-btn" onClick={exportToCSV}>📥 Export CSV</button>
//           <button className="delete-all-btn" onClick={deleteAll}>🗑 Delete All</button>
//         </div>
//       </div>

//       <div className="table-container">
//         <table className="admin-table">
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>Date</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Phone</th>
//               <th>Category</th>
//               <th>Subcategory</th>
//               <th>Preferred Date</th>
//               <th>Case Details</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredSubmissions.length === 0 ? (
//               <tr>
//                 <td colSpan="11" style={{ textAlign: 'center' }}>No submissions found</td>
//               </tr>
//             ) : (
//               filteredSubmissions.map((sub) => (
//                 <tr key={sub.id} className={sub.status === 'unread' ? 'unread-row' : ''}>
//                   <td>{sub.id}</td>
//                   <td>{sub.submittedAt}</td>
//                   <td>{sub.fullName}</td>
//                   <td>{sub.email}</td>
//                   <td>{sub.phone}</td>
//                   <td>{sub.category}</td>
//                   <td>{sub.subcategory}</td>
//                   <td>{sub.preferredDate}</td>
//                   <td className="case-details">{sub.caseDetails?.substring(0, 50)}...</td>
//                   <td>
//                     <span className={`status-badge ${sub.status}`}>
//                       {sub.status}
//                     </span>
//                   </td>
//                   <td>
//                     <button className="reply-btn" onClick={() => replyToClient(sub.phone, sub.email, sub.fullName)}>
//                       💬 Reply
//                     </button>
//                     <button className="mark-read-btn" onClick={() => markAsRead(sub.id)}>
//                       ✓
//                     </button>
//                     <button className="delete-btn" onClick={() => deleteSubmission(sub.id)}>
//                       🗑
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default AdminDashboard;


import React, { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function AdminDashboard() {
  const [submissions, setSubmissions] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [selectedCase, setSelectedCase] = useState(null);
  const [loading, setLoading] = useState(false);
  const ADMIN_PASSWORD = 'admin123';

  useEffect(() => {
    const auth = localStorage.getItem('admin_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      loadSubmissions();
    }
  }, [isAuthenticated, filter, searchTerm]);

  const loadSubmissions = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filter !== 'all') params.append('filter', filter);
      if (searchTerm) params.append('search', searchTerm);

      const res = await fetch(`${API_URL}/consultations?${params}`);
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setSubmissions(data.consultations || []);
    } catch (error) {
      console.error('Error loading consultations:', error);
      const stored = localStorage.getItem('consultation_requests');
      if (stored) setSubmissions(JSON.parse(stored));
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      localStorage.setItem('admin_auth', 'true');
    } else {
      alert('Wrong password!');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('admin_auth');
  };

  const markAsRead = async (id) => {
    try {
      const res = await fetch(`${API_URL}/consultations/${id}/read`, { method: 'PATCH' });
      if (res.ok) {
        setSubmissions(prev => prev.map(sub =>
          sub._id === id ? { ...sub, status: 'read' } : sub
        ));
      }
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const deleteSubmission = async (id) => {
    if (!window.confirm('Are you sure you want to delete this request?')) return;
    try {
      const res = await fetch(`${API_URL}/consultations/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setSubmissions(prev => prev.filter(sub => sub._id !== id));
      }
    } catch (error) {
      console.error('Error deleting submission:', error);
    }
  };

  const deleteAll = async () => {
    if (!window.confirm('Delete ALL submissions? This cannot be undone!')) return;
    try {
      const res = await fetch(`${API_URL}/consultations/all`, { method: 'DELETE' });
      if (res.ok) {
        setSubmissions([]);
      }
    } catch (error) {
      console.error('Error deleting all:', error);
    }
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Full Name', 'Email', 'Phone', 'Category', 'Subcategory', 'Preferred Date', 'Case Details', 'Submitted At', 'Status'];
    const rows = submissions.map(sub => [
      sub._id || sub.id,
      sub.fullName,
      sub.email,
      sub.phone,
      sub.category,
      sub.subcategory,
      sub.preferredDate,
      sub.caseDetails,
      sub.createdAt ? new Date(sub.createdAt).toLocaleString() : sub.submittedAt,
      sub.status
    ]);

    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `consultations_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const openWhatsApp = (phone) => {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    window.open(`https://wa.me/${cleanPhone}`, '_blank');
  };

  const openEmail = (email, name) => {
    const subject = encodeURIComponent('Response to your consultation request - Imran Law Associates');
    const body = encodeURIComponent(
      `Dear ${name},\n\n` +
      `Thank you for contacting Imran Law Associates.\n\n` +
      `I have received your consultation request and will get back to you shortly.\n\n` +
      `If you need immediate assistance, please feel free to call us at 0313-4419695.\n\n` +
      `Best regards,\n` +
      `Attorney Imran\n` +
      `Imran Law Associates`
    );
    window.open(`mailto:${email}?subject=${subject}&body=${body}`, '_blank');
  };

  const getRowId = (sub) => sub._id?.slice(-6) || sub.id;
  const getDate = (sub) => sub.createdAt ? new Date(sub.createdAt).toLocaleString() : sub.submittedAt;

  const unreadCount = submissions.filter(s => s.status === 'unread').length;

  if (!isAuthenticated) {
    return (
      <div className="admin-login">
        <div className="login-box">
          <h2>Admin Login</h2>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Enter Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>Total Requests</h3>
          <p>{submissions.length}</p>
        </div>
        <div className="stat-card">
          <h3>Unread</h3>
          <p className="unread">{unreadCount}</p>
        </div>
        <div className="stat-card">
          <h3>Read</h3>
          <p>{submissions.length - unreadCount}</p>
        </div>
      </div>

      <div className="admin-controls">
        <div className="filter-buttons">
          <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
          <button className={filter === 'unread' ? 'active' : ''} onClick={() => setFilter('unread')}>Unread</button>
          <button className={filter === 'read' ? 'active' : ''} onClick={() => setFilter('read')}>Read</button>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search by name, email or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="action-buttons">
          <button className="export-btn" onClick={exportToCSV}>📥 Export CSV</button>
          <button className="delete-all-btn" onClick={deleteAll}>🗑 Delete All</button>
        </div>
      </div>

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Category</th>
              <th>Subcategory</th>
              <th>Preferred Date</th>
              <th>Case Details</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="11" style={{ textAlign: 'center', padding: '40px' }}>
                  <span className="spinner"></span>
                </td>
              </tr>
            ) : submissions.length === 0 ? (
              <tr>
                <td colSpan="11" style={{ textAlign: 'center' }}>No submissions found</td>
              </tr>
            ) : (
              submissions.map((sub) => (
                <tr key={sub._id || sub.id} className={sub.status === 'unread' ? 'unread-row' : ''}>
                  <td>{getRowId(sub)}</td>
                  <td>{getDate(sub)}</td>
                  <td>{sub.fullName}</td>
                  <td>{sub.email}</td>
                  <td>{sub.phone}</td>
                  <td>{sub.category}</td>
                  <td>{sub.subcategory}</td>
                  <td>{sub.preferredDate}</td>
                  <td className="case-details">
                    <span className="case-details-link" onClick={() => setSelectedCase(sub)}>
                      {sub.caseDetails?.substring(0, 50)}...
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${sub.status}`}>
                      {sub.status}
                    </span>
                  </td>
                  <td className="action-buttons-cell">
                    <button
                      className="whatsapp-btn"
                      onClick={() => openWhatsApp(sub.phone)}
                      title="Send WhatsApp Message"
                    >
                      📱 WhatsApp
                    </button>
                    <button
                      className="email-btn"
                      onClick={() => openEmail(sub.email, sub.fullName)}
                      title="Send Email"
                    >
                      ✉️ Email
                    </button>
                    <button
                      className="mark-read-btn"
                      onClick={() => markAsRead(sub._id || sub.id)}
                      title="Mark as Read"
                    >
                      ✓
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => deleteSubmission(sub._id || sub.id)}
                      title="Delete"
                    >
                      🗑
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectedCase && (
        <div className="modal-overlay" onClick={() => setSelectedCase(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Case Details</h3>
              <button className="modal-close" onClick={() => setSelectedCase(null)}>&times;</button>
            </div>
            <div className="modal-body">
              <p><strong>Name:</strong> {selectedCase.fullName}</p>
              <p><strong>Email:</strong> {selectedCase.email}</p>
              <p><strong>Details:</strong></p>
              <div className="modal-case-text">
                {selectedCase.caseDetails || 'No case details provided'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;