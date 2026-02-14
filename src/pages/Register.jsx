import { useState } from "react"
import '../pages/Register.css'
import Login from "./Login"
import { useNavigate } from "react-router-dom"


const Register = () => {
  const navigate=useNavigate();
  const[user,setUser]=useState({
    name:"",
    email:"",
    password:""
  })

const handleSubmiyt=(e)=>{
  e.preventDefault()
 localStorage.setItem("user",JSON.stringify(user))
navigate('/login')
}





  return (
    <div className="register-container">
    <form  className="register-form" onSubmit={handleSubmiyt}>
      <input type="text" placeholder="Enter your name" value={user.name} onChange={(e)=>setUser({...user,name:e.target.value})}/>
     <input type="email" placeholder="Enter your email" value={user.email} onChange={(e)=>setUser({...user,email:e.target.value})}/>
     <input type="password" placeholder="Enter your password" value={user.password} onChange={(e)=>setUser({...user,password:e.target.value})}/>
     <button type="submit">Submit</button>
    </form>
    </div>
  )
}

export default Register