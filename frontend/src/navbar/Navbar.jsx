import "./Navbar.css"
import { useState } from "react"
import { Link } from 'react-router-dom'
import logoImage from '../assets/logo.png'

export default function Navbar() {
    const [stateLogIn, setStateLogIn] = useState();

    return(
        <div className="navbar-container">
            <div className="logo-wrapper">
                <Link to="/">Vlog <img src={logoImage} /> </Link>
            </div>

            <div className="navbar-button-wrapper">
                <Link to="/vlogs">Search</Link>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
            </div>

        </div>
    )
}