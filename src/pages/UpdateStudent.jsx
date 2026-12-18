import React,{useEffect, useState} from 'react'
import Navbar from '../components/Navbar'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
const UpdateStudent = () => {
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [department, setDepartment] = useState("")
    const [course, setCourse] = useState("")

    const {id} = useParams()
    console.log(id);

    const navigate = useNavigate()

  useEffect(()=>{
      axios.get(`http://localhost:3000/users/${id}`)
    .then(x=>{
      setName(x.data.name)
      setEmail(x.data.email)
      setPhone(x.data.phone)
      setDepartment(x.data.department)
      setCourse(x.data.course)
    })
    .catch(err=>console.log(err))
  },[])

  function handleUpdate(e){
    e.preventDefault()
    let newData = {name,email,phone,department,course}
    axios.put(`http://localhost:3000/users/${id}`,newData)
    .then(()=>{
          toast.success("Student Updated....")
          navigate("/viewstudent/")
    })
    .catch(err=>toast.error("Failed To update"))
  }
    
  return (
    <>
      <Navbar/>
      <center>
        <form onSubmit={handleUpdate}>
          <h1>Update Student</h1>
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

          <button>Update</button>
        </form>
      </center>
    </>
  )
}

export default UpdateStudent