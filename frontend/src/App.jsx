import { useState } from 'react'
import './App.css'
import SignUpPage from './pages/sign-up/SignUp.jsx'
import Navbar from './navbar/Navbar.jsx'
import VlogsPage from './pages/vlogs/Vlogs.jsx'

function App() {

  return (
    <div className='container'>
      <Navbar />
      {/*<SignUpPage />*/}
      <VlogsPage />
    </div>
  )
}

export default App
