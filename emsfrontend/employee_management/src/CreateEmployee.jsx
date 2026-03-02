import React, { useState } from 'react'
import axios from "axios";

const CreateEmployee = () => {
  const [employee, setEmployee] = useState({
    firstName: '',
    lastName: '',
    email: '',
  });
  const[message,setMessage] = useState('');

  function handleInputChanges(e) {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await axios.post('/api/employees', employee);
      console.log('create response', response);
      setMessage('Employee Created Successfully');
      setEmployee({ firstName: '', lastName: '', email: '' });
    } catch (err) {
      console.error('create error', err);
      const msg =
        err.response?.data?.message ||
        err.response?.statusText ||
        err.message ||
        'Error creating employee';
      setMessage(msg);
    }
  }
  return (
    <div>
        <h1>Create New Employee</h1>
        <form onSubmit={handleSubmit}>
            <div>
                <label>First Name:</label>
                <input 
                type="text"
                name ='firstName' 
                value={employee.firstName} 
                onChange={handleInputChanges} 
                required/>
            </div>
            <div>
                <label>Last Name:</label>
                <input 
                type="text"
                name ='lastName' 
                value={employee.lastName} 
                onChange={handleInputChanges} 
                required/>
            </div>
            <div>
                <label>Email:</label>
                <input 
                type="email"
                name ='email' 
                value={employee.email} 
                onChange={handleInputChanges} 
                required/>
            </div>
            <button type='submit' className="btn btn-success">Create New Employee</button>
        </form>
        {message && <p>{message}</p>}
    </div>
  )
};

export default CreateEmployee
