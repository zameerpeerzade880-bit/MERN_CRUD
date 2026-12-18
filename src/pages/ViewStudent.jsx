import React, { useEffect,useState } from 'react'
import Navbar from '../components/Navbar'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
const ViewStudent = () => {
  const [students, setStudents] = useState([])
  const navigate = useNavigate()
  function getStudents(){
    axios.get("http://localhost:3000/users")
    .then(x=>setStudents(x.data))
    .catch(err=>console.log(err))
  }
  useEffect(()=>{
    getStudents()
  },[])

  function handleUpdate(id){
      navigate(`/updatestudent/${id}/`)
  }

  function handleDelete(id){
    axios.delete(`http://localhost:3000/users/${id}`)
    .then(()=>{
      toast.success("Deleted")
      getStudents()
    })
    .catch(err=>toast.error("Failed to Delete"))
  }
  return (
    <>
      <Navbar/>
      <center><h1>Students</h1></center>

      {students.map((x)=>{
        return <div key={x.id}>
          <h2>Name: {x.name}</h2>
          <h2>Email: {x.email}</h2>
          <h2>Phone: {x.phone}</h2>
          <h2>Department: {x.department}</h2>
          <h2>Course: {x.course}</h2>
          <button onClick={()=>handleUpdate(x.id)}>Edit</button>
          <button onClick={()=>handleDelete(x.id)}>Delete</button>
        </div>
      })}
    </>
  )
}

export default ViewStudent