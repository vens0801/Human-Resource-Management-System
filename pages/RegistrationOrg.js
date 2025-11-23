// frontend/src/pages/RegisterOrg.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import  apiFetch  from '../services/Api';

const RegistrationOrg = () => {
  const [formData, setFormData] = useState({ orgName: '', adminName: '', email: '', password: '' });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const data = await apiFetch('auth/register', {
        method: 'POST',
        body: JSON.stringify(formData),
      });

      // On successful registration, save JWT and navigate
      localStorage.setItem('token', data.token);
      navigate('/dashboard'); 
    } catch (err) {
      setError(err.message || 'Registration failed.');
    }
  };

  return (
    <div className="auth-container">
      <h2>🏢 Register New Organisation</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        {error && <p className="error-message">Error: {error}</p>}
        <input name="orgName" type="text" placeholder="Organisation Name" value={formData.orgName} onChange={handleChange} required />
        <input name="adminName" type="text" placeholder="Admin Name" value={formData.adminName} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
        <button type="submit" className="primary-button">Register & Login</button>
      </form>
      <p>Already have an account? <Link to="/login">Sign In</Link></p>
    </div>
  );
}


export default RegistrationOrg;