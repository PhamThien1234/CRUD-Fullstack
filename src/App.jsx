import './App.css'
import EmployeeComponent from './components/EmployeeComponent'
import Footer from './components/Footer'
import Header from './components/Header'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import {BrowserRouter, Routes, Route} from 'react-router-dom'

function App() {
  return (
    <>
    <BrowserRouter>
        <Header/>
        <Routes>
          {/* // http://localhost:5174/ */}
          <Route path='/' element = { <ListEmployeeComponent/> }></Route>
    
          
          <Route path ='/employeesCRUD' element = { <ListEmployeeComponent /> }></Route>

          <Route path ='/add-employee' element = { <EmployeeComponent /> }></Route>

          <Route path ='/update-employee/:id' element = { <EmployeeComponent /> }></Route>

        </Routes>
        <Footer/>
    </BrowserRouter> 
    </>
  )
}
export default App
