import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import UpdateEmployee from './UpdateEmployee';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const[showModal,setShowModal] = useState(false);
  const[selectedEmployeeId, setSelectedEmployeeId] = useState(null);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const response = await axios.get("/api/employees");
      setEmployees(response.data);
    } catch (err) {

      console.error("Failed to load employees", err);

      const message =
        err.response?.data?.message || err.response?.statusText || err.message;
      setError(message || "Error fetching employee data");
    } finally {
      setLoading(false);
    }
  };
  //Update Employee Logic
  const updateEmployee = (employeeId) => {
    setSelectedEmployeeId(employeeId);
    setShowModal(true);
  }

  //Delete Employee Logic
  const deleteEmployee = async (employeeId) => {
    const confirmed = window.confirm("Are you sure you want to delete this Employee?");
    if (confirmed) {
      try {
        await axios.delete(`/api/employees/${employeeId}`);
        alert("Employee Deleted Successfully");
        fetchEmployees();
      } catch (error) {
        console.error("Error deleting Employee:", error);
        alert("Failed to delete Employee");
      }
    }
  }

  const navigate = useNavigate();
  
  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleModalClose = () =>{
    setShowModal(false);
    setSelectedEmployeeId(null);
  }

  if (loading) return <div className='text-center mt-5'>Loading...</div>;
  if (error) return <div className='alert alert-danger text-center'>{error}</div>;

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Employee List</h1>
      <div className="mb-4">
        <button className="btn btn-info" onClick={fetchEmployees}>
          Refresh Employee List
        </button>
      </div>

      {employees.length === 0 ? (
        <p className="text-center">No Employees found</p>
      ) : (
        <div className="row">
          {employees.map((employee) => (
            <div key={employee.id} className="col-12 mb-3">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">
                    {employee.firstName} {employee.lastName}
                  </h5>
                  <p className="mb-2 text-muted">{employee.email}</p>
                  <div className="button-container" style={{display:'flex',gap:'10px'}}>
                    
                    <button className="btn btn-warning" onClick={() => updateEmployee(employee.id)}>
                      Update
                    </button>
                    <button className="btn btn-danger" onClick={() => deleteEmployee(employee.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {showModal && (
        <UpdateEmployee employeeId = {selectedEmployeeId}
        onClose ={handleModalClose}
        onUpdate={fetchEmployees} />
      )}
    </div>
  );
};

export default EmployeeList;