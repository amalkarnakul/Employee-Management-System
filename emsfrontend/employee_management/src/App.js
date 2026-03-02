import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import EmployeeList from './EmployeeList'
import {BrowserRouter as Router,Route,Routes,Link } from 'react-router-dom';
import CreateEmployee from './CreateEmployee';
import UpdateEmployee from './UpdateEmployee';

const App = () => {
  return (
    <Router>
    <div>
      <nav>
        <ul className='nav'>
          <li className='nav-item'>
            <Link className='nav-link' to={"/get"}>EmployeeList</Link>
          </li>
          <li>
            <Link className='nav-link' to={"/create"}>Create Employee</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path='/get' element={<EmployeeList/>}/>
        <Route path='/create' element={<CreateEmployee/>}/>
        <Route path='/update/:id' element={<UpdateEmployee/>}/>
      </Routes>
    </div>
    </Router>
    
  )
}

export default App
