import React, { useState, useEffect } from 'react';
import  apiFetch  from '../services/Api';

const EmployeeForm = ({ employee, onClose, onSubmitSuccess }) => {
  const isEdit = !!employee;
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    ...(employee || {}) 
  });
  const [error, setError] = useState(null);

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const url = isEdit ? `employees/${employee.id}` : 'employees';
      const method = isEdit ? 'PUT' : 'POST';

      
      const payload = {
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone,
      };

      await apiFetch(url, {
        method,
        body: JSON.stringify(payload),
      });

      onSubmitSuccess(); 
    } catch (err) {
      setError(err.message || 'Operation failed.');
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>{isEdit ? '✏️ Edit Employee' : '➕ Create Employee'}</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          {error && <p className="error-message">Error: {error}</p>}
          <input name="firstName" type="text" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
          <input name="lastName" type="text" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
          <input name="phone" type="tel" placeholder="Phone" value={formData.phone} onChange={handleChange} />
          
          <div className="form-actions">
            <button type="submit" className="primary-button">{isEdit ? 'Update' : 'Create'}</button>
            <button type="button" onClick={onClose} className="secondary-button">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeForm;