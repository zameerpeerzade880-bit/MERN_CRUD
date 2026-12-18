import React,{useState} from 'react'
import Navbar from '../components/Navbar'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
const AddStudent = () => {
  const [name,setName] = useState("")
  const [email,setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [department, setDepartment] = useState("")
  const [course, setCourse] = useState("")

  const navigate = useNavigate()

  function addStudent(e){
      e.preventDefault()
      let data = {name,email,phone,department,course}
      axios.post("http://localhost:3000/users",data)
      .then(()=>{
        toast.success("Student Added")
        setName("")
        setEmail("")
        setPhone("")
        setDepartment("")
        setCourse("")
        navigate("/viewstudent/")
      })
      .catch(err=>toast.err("Failed to add"))
      
  }
  return (
    <>
      <Navbar/>
      <center>
        <form onSubmit={addStudent}>
          <h1>Add Student</h1>
          <input 
          type="text" 
          placeholder='Enter Name' 
          required 
          value={name}
          onChange={(e)=>setName(e.target.value)}
          /> <br />

          <input 
          type="text" 
          placeholder='Enter Email' 
          required
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          /> <br />

          <input 
          type="text" 
          placeholder='Enter Phone' 
          required 
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
          /> <br />

          <input 
          type="text" 
          placeholder='Enter Department' 
          required 
          value={department}
          onChange={(e)=>setDepartment(e.target.value)}
          /> <br />

          <input 
          type="text" 
          placeholder='Enter Course' 
          required
          value={course}
          onChange={(e)=>setCourse(e.target.value)}
          /><br />

          <button>Add</button>
        </form>
      </center>
    </>
  )
}

export default AddStudent