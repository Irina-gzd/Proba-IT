import './Footer.css'
import instaLogo from '../assets/instaLogo.png'
import fbLogo from '../assets/fbLogo.png'
import ytLogo from '../assets/ytLogo.png'

export default function Footer(){
    return(
        <div className="footer-container">
            <a href="https://www.instagram.com/lsacbucuresti/" target="_blank"><img src={instaLogo} /></a>
            <a href="https://www.facebook.com/LsacBucuresti/" target="_blank"><img src={fbLogo} /></a>
            <a href="https://www.youtube.com/@LSACBucuresti/" target="_blank"><img src={ytLogo} /></a>
        </div>
    )
}