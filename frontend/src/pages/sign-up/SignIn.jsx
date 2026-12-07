import "./SignIn.css"
import InputSignUp from "./input/input.jsx"
import lockImage from "../../assets/lock.png";
import mailImage from "../../assets/mail.png";
import { Link } from 'react-router-dom'
import { useState } from "react"

export default function SignInPage(){

    const [rememberMail, setRememberMail] = useState()
    const [rememberPassword, setRememberPassword] = useState()

    return(
    <div className="signin-container">
        <div className="signin-title-wrapper">
            <p>Bine ai revenit influencer IT!</p>
        </div>

        <div className="inputs-wrapper">
            <InputSignUp text={'E-mail'} image={mailImage} setThing={setRememberMail}/>
            <InputSignUp text={'Password'} image={lockImage} setThing={setRememberPassword}/>
        </div>

        <div className="input-button-wrapper">
            <button
            onClick={()=>{
                console.log(rememberName, ">>>>>", rememberPhone)
            }}>
                Log in
            </button>
        </div>

        <div className="signin-footer-wrapper">
            <p>No account? Press here to <Link to="/register">sign up</Link>.</p>
        </div>
    </div>);
}