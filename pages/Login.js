// frontend/src/pages/Login.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import  apiFetch  from '../services/Api';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const data = await apiFetch('auth/login', {
        method: 'POST',
        body: JSON.stringify(formData),
      });

      // On successful login, save JWT and navigate
      localStorage.setItem('token', data.token);
      navigate('/dashboard'); 
    } catch (err) {
      setError(err.message || 'Login failed. Check your credentials.');
    }
  };

  return (
    <div className="auth-container">
      <h2>🔑 Sign In</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        {error && <p className="error-message">Error: {error}</p>}
        <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
        <button type="submit" className="primary-button">Log In</button>
      </form>
      <p>Need an Organisation account? <Link to="/register-org">Register Here</Link></p>
    </div>
  );
}


export default Login;