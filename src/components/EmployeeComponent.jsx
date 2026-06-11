import React, { useEffect, useState } from 'react'
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeServicecs'
import { useNavigate, useParams } from 'react-router-dom'

const EmployeeComponent = () => {

const [firstName, setFirstName]= useState('')
const [lastName, setLastName] = useState('')
const [email, setEmail] = useState('')

const {id} = useParams();
const[errors, setErrors] = useState({
  firstName: '',
  lastName: '',
  email: ''
})


const navigate = useNavigate();

useEffect(() =>{

  if(id){
    getEmployee(id).then((res) => {
      setFirstName(res.data.firstName)
      setLastName(res.data.lastName)
      setEmail(res.data.email)
    }).catch(error => {
      console.error(error);
    })

  }
}, [id]
);
// function handleFirstName(e) {
//   setFirstName(e.target.value)
// }

function saveOrUpdateEmployee(e){
  e.preventDefault(); // khong reload

  if(validateForm()){
    
  const employee = {firstName, lastName, email} // tạo object để gửi qua BE
  console.log(employee) 

    if(id){
      updateEmployee(id, employee).then((res) => {
        console.log(res.data)
        navigate('/employeesCRUD');
      }).catch(error => {
        console.error(error)
      }) }
      else{
        createEmployee(employee).then((res) => { // createEmployee() = gửi đơn, .then() = nhận kết quả, res.data = nội dung kết quả
        console.log(res.data); // dữ liệu BE gửi về
        navigate('/employeesCRUD') // sau khi thêm -> danh sách
      }).catch(error => {
        console.error(error)
      })
    }
  }
}





  function validateForm(){
    let valid = true;;
    const errorsCopy ={
      ... errors
    }
    if(firstName.trim()){
      errorsCopy.firstName = '';
    }
    else {
      errorsCopy.firstName = 'first name is required';
      valid = false;
    }
    if(lastName.trim()){
      errorsCopy.lastName ='';
    }
    else{
      errorsCopy.lastName = 'last name is required';
      valid = false
    }
    if(email.trim()){
      errorsCopy.email ='';
    }
    else{
      errorsCopy.email = 'email is required';
      valid = false;
    }
    setErrors(errorsCopy);
    return valid;
  }

  function pageTitle(){
    if(id){
      return <h2 className='text-center'>
              Update Employee
          </h2>
    }
    else{
      return <h2 className='text-center'>
              Add Employee
          </h2>
    }

  }

 return (
    <div className='container-fluid'>
      <div className='row'>
        <div className='col-md-6 offset-md-3'>
         {
          pageTitle()
         }
          <div className='card-body'>
            <form>
              <div className='form-group mb-2'>
                <label className='form-label'>First Name</label>
                  <input type="text" 
                  placeholder='Enter First Name' 
                  name='firstName' 
                  value={firstName} 
                  className={`form-control ${errors.firstName ? 'is-invalid': ''}`} 
                  onChange={(e) => setFirstName(e.target.value)} 
                  />
                {errors.firstName && <div className='invalid-feedback'> {errors.firstName} </div>}
              </div>

              <div className='form-group mb-2'>
                <label className='form-label'>Last Name</label>
                  <input type="text" 
                  placeholder='Enter Last Name' 
                  name='lastName' value={lastName} 
                  className={`form-control ${errors.lastName ? 'is-invalid': ''}`}  
                  onChange={(e) => setLastName(e.target.value)} />
                {errors.lastName && <div className='invalid-feedback'> {errors.lastName} </div>}
              </div>

              <div className='form-group mb-2'>
                <label className='form-label'>Email</label>
                  <input type="text" placeholder='Enter Email' 
                  name='email' value={email} 
                  className={`form-control ${errors.email ? 'is-invalid': ''}`}  
                  onChange={(e) => setEmail(e.target.value)} />
                {errors.email && <div className='invalid-feedback'> {errors.email} </div>}
              </div>

              <button className='btn btn-success' onClick={saveOrUpdateEmployee}>Submit</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
 
}

export default EmployeeComponent