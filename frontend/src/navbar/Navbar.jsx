import "./Navbar.css"
import { useState } from "react"
import logoImage from '../assets/logo.png'

export default function Navbar() {
    const [stateLogIn, setStateLogIn] = useState();

    return(
        <div className="navbar-container">
            <div className="logo-wrapper">
                <p>Vlog <img src={logoImage} /> </p>
            </div>

            <div className="navbar-button-wrapper">
                <button>Search</button>
                <button>Login</button>
                <button>Register</button>
            </div>

        </div>
    )
}