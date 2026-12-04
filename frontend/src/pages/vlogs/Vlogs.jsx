import './Vlogs.css'
import Search from './search/Search.jsx'
import { useState } from "react"

export default function VlogsPage(){
    const [rememberSearch, setRememberSearch] = useState()

    return(
        <div className="vlogspage-container">
            <div className="search-wrapper">
                <Search setThing={setRememberSearch} onSearch={()=>{
                console.log(rememberSearch)
                }}/>
            </div>

            <div className="vlogslist-container">
                <p>VLOGURI IT</p>
            </div>

            <div className="mostliked-container">
                <p>MOST LIKED</p>
            </div>
        </div>
    )
}