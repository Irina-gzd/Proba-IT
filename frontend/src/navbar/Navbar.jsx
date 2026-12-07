import "./Navbar.css"
import { useState, useEffect } from "react"
import { Link, useNavigate } from 'react-router-dom'
import logoImage from '../assets/logo.png'


export default function Navbar() {
    const [stateLogIn, setStateLogIn] = useState(null);
    const server = 'http://localhost:5777'
    const navig = useNavigate();

    useEffect(()=>{
        async function checkLogin() {
            try {
                const wham = await fetch(server + '/me', {credentials: 'include'})
                if (wham.ok) {
                    setStateLogIn(await wham.json());
                } else {
                    setStateLogIn(null)
                }
            } catch(e) {
                console.log(e)
                setStateLogIn(null)
            }
        }
        checkLogin()
    }, [])

    async function handleLogout() {
        try{
            await fetch(sever + 'user-logout', {
                method: 'POST',
                credentials: 'include'
            })
        } catch(e) {
            console.log(e)
        }
        setStateLogIn(null)
        navig('/')
    }

    return(
        <div className="navbar-container">
            <div className="logo-wrapper">
                <Link to="/">Vlog <img src={logoImage} /> </Link>
            </div>

            <div className="navbar-button-wrapper">
                <Link to="/vlogs">Search</Link>
                { stateLogIn ? (
                    <>
                        <Link to="/profil">Profil</Link>
                        <a href="#" onClick={handleLogout}>Logout</a>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )
                    }
                
            </div>

        </div>
    )
}