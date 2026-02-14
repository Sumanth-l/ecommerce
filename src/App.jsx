import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './component/Home'
import Navbar from './component/Navbar'
import { Route,Routes } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Men from './pages/Men'
import Women from './pages/Women'
import Cart from './pages/Cart'
import Footer from './component/Footer'


function App() {
  

  return (
  <div>
    <Navbar/>
   <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/register" element={<Register/>} />
          <Route path="/login" element={<Login />} />
          <Route path="/men" element={<Men />} />
          <Route path="/women" element={<Women />} />
           <Route path="/cart" element={<Cart />} />
      </Routes>
      <Footer/>
  </div>
  )
}

export default App
