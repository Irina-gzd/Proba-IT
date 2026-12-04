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
                console.log(rememberName, ">>>>>", rememberPhone)
            }}>
                Sign up
            </button>
        </div>
    </div>);
}