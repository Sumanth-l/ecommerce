    import React from 'react'
    import { useState } from 'react'
    import '../pages/Login.css'
    import Register from './Register'
    import { Link,useNavigate} from 'react-router-dom'
    import Home from '../component/Home'
    


    const Login = () => {
  

        const navigate = useNavigate();
        const[user,setUse]=useState({
            email:"",
            password:""
        })
    

    const handleSubmit=(e)=>{
        e.preventDefault()
        const stored=JSON.parse(localStorage.getItem("user"))
        if(stored.email===user.email && stored.password===user.password){
            alert('login succesfull')
        navigate('/')
        }else{
            alert("Invalid email or password")
        }
    }

    return (
        <div className="login-container">
        <form className="login-form" onSubmit={handleSubmit}>
            <input type="email" placeholder="Enter your email" value={user.email} onChange={(e)=>setUse({...user,email:e.target.value})}/>
        <input type="password" placeholder="Enter your password" value={user.password} onChange={(e)=>setUse({...user,password:e.target.value})}/>
        <button type="submit">Submit</button>
        <p>if you don't have a account? <Link to="/register">Register</Link></p>
        </form>
        
        </div>
        
    )
    }

    export default Login