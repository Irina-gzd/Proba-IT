import "./Homepage.css"
import logoImg from '../../assets/homepage-logo.png'
import backround1 from '../../assets/backgroundd.png'
import background2 from '../../assets/bg2.jpg'
import frameImage from '../../assets/homepg-frame.png'

export default function Homepage() {
    return(
        <div className="homepage-container">
            <section className="homepage-first">
                <div className="homepage-logo-wrapper">
                    <img src={logoImg} />
                    <p>VLOGS</p>
                </div>

                <img className="homepage-background" src={backround1} />
                <img className="homepage-frame" src={frameImage} />
            </section>

            <section className="homepg-banner">
                <p>Bine ai venit la platforma de vloguri a departamentului de IT!</p>
            </section>

            <section className="homepage-second">
                <img className="homepage-background" src={background2} />
            </section>
        </div>
    )
}