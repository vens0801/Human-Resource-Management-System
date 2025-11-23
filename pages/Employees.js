// frontend/src/pages/Employees.jsx
import React, { useState, useEffect } from 'react';
import  apiFetch  from '../services/Api';
import EmployeeForm from '../components/EmployeeForm'; 
//import Nav from '../components/Nav';

const Employees =() => {
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const fetchEmployees = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiFetch('employees');
      setEmployees(data);
    } catch (err) {
      setError(err.message);
      // Optional: If 401, redirect to login
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await apiFetch(`employees/${id}`, { method: 'DELETE' });
      // Refresh the list after successful deletion
      setEmployees(employees.filter(emp => emp.id !== id));
    } catch (err) {
      alert(`Failed to delete employee: ${err.message}`);
    }
  };

  const handleOpenForm = (employee = null) => {
    setEditingEmployee(employee);
    setIsFormOpen(true);
  };

  const handleFormSubmit = () => {
    setIsFormOpen(false);
    fetchEmployees(); // Re-fetch the list
  };

  if (isLoading) return <p className="loading-message">Loading employees...</p>;
  if (error) return <p className="error-message">Error: {error}</p>;

  return (
    <>
      
      <div className="container">
        <h1>👥 Employee Management</h1>
        <button className="primary-button" onClick={() => handleOpenForm(null)}>+ Add New Employee</button>

        {isFormOpen && (
          <EmployeeForm 
            employee={editingEmployee} 
            onClose={() => setIsFormOpen(false)} 
            onSubmitSuccess={handleFormSubmit} 
          />
        )}

        <ul className="list-container">
          {employees.map(emp => (
            <li key={emp.id} className="list-item">
              <span className="list-name">{emp.first_name} {emp.last_name}</span>
              <span className="list-details">{emp.email}</span>
              <div className="list-actions">
                <button onClick={() => handleOpenForm(emp)} className="secondary-button">Edit</button>
                <button onClick={() => handleDelete(emp.id)} className="danger-button">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Employees;