import "./SignUp.css"
import InputSignUp from "./input/input.jsx"
import nameImage from "../../assets/fullnameIcon.png";
import phoneImage from "../../assets/phone.png";
import lockImage from "../../assets/lock.png";
import mailImage from "../../assets/mail.png";
import { useState } from "react"

export default function SignUpPage(){

    const [rememberName, setRememberName] = useState()
    const [rememberPhone, setRememberPhone] = useState()
    const [rememberMail, setRememberMail] = useState()
    const [rememberPassword, setRememberPassword] = useState()

    const server = 'http://localhost:5777'

    async function handleSignUp(nume, phone, mail, parola) {
        const wham = await fetch(server + '/user-post', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: nume,
                phone: phone,
                mail: mail,
                parola: parola
            })
        })
    }

    return(
    <div className="signup-container">
        <div className="title-wrapper">
            <p>Pregatit sa devii influencer IT?</p>
        </div>

        <div className="inputs-wrapper">
            <InputSignUp text={'Full name'} image={nameImage} setThing={setRememberName}/>
            <InputSignUp text={'Telephone'} image={phoneImage} setThing={setRememberPhone}/>
            <InputSignUp text={'E-mail'} image={mailImage} setThing={setRememberMail}/>
            <InputSignUp text={'Password'} image={lockImage} setThing={setRememberPassword}/>
            <InputSignUp text={'Confirm Password'} image={lockImage}/>
        </div>

        <div className="input-button-wrapper">
            <button
            onClick={()=>{
                handleSignUp(rememberName, rememberPhone, rememberMail, rememberPassword)
            }}>
                Sign up
            </button>
        </div>
    </div>);
}