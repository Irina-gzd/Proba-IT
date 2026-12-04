import './Search.css'
import searchIcon from '../../../assets/searchIcon.png'

export default function Search({setThing, onSearch}){

    const handleChange = (e) => {
        setThing(e.target.value);
    }

    const handleKeyDown = (e) => {
        if (e.key == 'Enter' && onSearch) onSearch();
    }
    
    return(
        <div className="searchbar-wrapper">
            <input type="text" placeholder="Search" onChange={handleChange} onKeyDown={handleKeyDown}>
            </input>
            <button className="searhbar-button" onClick={onSearch} aria-label="Search">
                <img src={searchIcon} />
            </button>
        </div>
    )
}