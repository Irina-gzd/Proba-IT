import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import SignUpPage from './pages/sign-up/SignUp.jsx'
import SignInPage from './pages/sign-up/SignIn.jsx'
import Navbar from './navbar/Navbar.jsx'
import VlogsPage from './pages/vlogs/Vlogs.jsx'
import Homepage from './pages/homepage/Homepage.jsx'
import Footer from './footer/Footer.jsx'
import ProfilPage from './pages/profile/ProfilePage.jsx'

function App() {

  return (
    <div className='container'>
      <Navbar />
      
      
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/vlogs" element={<VlogsPage />} />
        <Route path="/register" element={<SignUpPage />} />
        <Route path="/login" element={<SignInPage />} />
        <Route path="/profil" element={<ProfilPage />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
