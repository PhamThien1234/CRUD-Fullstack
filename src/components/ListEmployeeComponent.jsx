import React, {useEffect, useState} from 'react'
import { deleteEmployee, listEmployees } from '../services/EmployeeServicecs'
import { useNavigate } from 'react-router-dom';

  const ListEmployeeComponent = () => {
  
  const [employees, setEmployees]= useState([]) //employees: chứa dữ liệu (ban đầu là mảng rỗng), setEmployees: hàm để cập nhật dữ liệ
  
  const navigate = useNavigate();

  useEffect(() => {

    getAllEmployees();
    
  },[])
function getAllEmployees(){
      listEmployees().then((res) => {
        console.log(res.data);
       setEmployees(res.data);
    }).catch(error => {
      console.log(error);
    })
} 
function addNewEmployee(){
  navigate('/add-employee')
}
function updateEmployee(id){
  navigate(`/update-employee/${id}`)
}
function removeEmployee(id){
  console.log(id);

      deleteEmployee(id).then(() => {
      getAllEmployees();
  }).catch(error => {
      console.log(error);
})
}
  return (
    <div className='container'>
      <h2 className='text-center'>List of Employees</h2>

      <button className='btn btn-primary mb-2' onClick={addNewEmployee}>Add Employee</button>

      <table className='table table-striped table-bordered'>
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee First Name</th>
            <th>Employee Last Name</th>
            <th>Employee Email ID</th>
            <th>Actions</th>
          </tr>
          </thead>
          <tbody>
            {
              employees.map(employee=> //Với mỗi employee → trả về 1 <tr>
                <tr key={employee.ID}>
                  <td>{employee.ID}</td>
                  <td>{employee.firstName}</td>
                  <td>{employee.lastName}</td>
                  <td>{employee.email}</td>
                  <td>
                    <button className='btn btn-info' onClick={() => updateEmployee(employee.ID)}>Update</button>
                    <button className='btn btn-danger' onClick={() => removeEmployee(employee.ID)}>Delete</button>
                  </td>
                </tr>
              )
            }
          </tbody>
      </table>
    </div>
  )
}
export default ListEmployeeComponent