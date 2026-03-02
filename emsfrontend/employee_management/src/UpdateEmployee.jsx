import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UpdateEmployee = ({ employeeId, onClose, onUpdate }) => {
  const [employee, setEmployee] = useState({
    firstName: '',
    lastName: '',
    email: '',
  });
  // 1. Added the missing setError state
  const [error, setError] = useState(null); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      setLoading(true);
      setError(null); // Reset error on new fetch
      try {
        // Ensure this URL matches your backend route
        const response = await axios.get(`/api/employees/${employeeId}`);
        setEmployee(response.data);
      } catch (err) {
        setError('Error loading employee details');
      } finally {
        setLoading(false);
      }
    };

    if (employeeId) {
      fetchEmployee();
    }
  }, [employeeId]);

  const handleInputChanges = (e) => {
    const { name, value } = e.target;
    setEmployee((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 2. Fixed URL consistency (employees vs employee)
      await axios.put(`/api/update/${employeeId}`, employee);
      onUpdate();
      onClose();
    } catch (error) {
      console.error("Error Updating employee:", error);
      alert("Failed to update Employee");
    }
  };

  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (error) return <div className="alert alert-danger text-center m-3">{error}</div>;

  return (
    <div className='modal fade show' style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className='modal-dialog' role="document">
        <div className='modal-content'>
          <div className='modal-header'>
            <h5 className='modal-title'>Update Employee</h5>
            <button type='button' className='btn-close' onClick={onClose} aria-label="Close"></button>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className='modal-body'>
              <div className='mb-3'>
                <label className='form-label'>First Name:</label>
                <input
                  type="text"
                  className="form-control"
                  name="firstName"
                  value={employee.firstName}
                  onChange={handleInputChanges}
                  required
                />
              </div>
              <div className='mb-3'>
                <label className='form-label'>Last Name:</label>
                <input
                  type="text"
                  className="form-control"
                  name="lastName"
                  value={employee.lastName}
                  onChange={handleInputChanges}
                  required
                />
              </div>
              <div className='mb-3'>
                <label className='form-label'>Email:</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={employee.email}
                  onChange={handleInputChanges}
                  required
                />
              </div>
            </div>
            <div className='modal-footer'>
              {/* 3. Fixed 'OnClose' casing to 'onClose' */}
              <button type='button' className='btn btn-secondary' onClick={onClose}>Close</button>
              <button type='submit' className='btn btn-primary'>Update</button>
            </div>
          </form> 
        </div>
      </div>
    </div>
  );
};

export default UpdateEmployee;