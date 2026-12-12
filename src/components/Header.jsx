import { CiSearch } from "react-icons/ci"
import { FaRegUserCircle } from "react-icons/fa"
import { ImYoutube2 } from "react-icons/im"
import { RxHamburgerMenu } from "react-icons/rx"
import { useDispatch, useSelector } from "react-redux"
import { toggleMenu } from "../store/appSlice"
import { useEffect, useState } from "react"
import { YOUTUBE_SUGGESTIONS_API } from "../utils/constants"
import SearchSuggestions from "./SearchSuggestions"
import { updateCache } from "../store/cacheSlice"

const Header = () => {
  const dispatch = useDispatch();
  const handleMenuToggle = () => dispatch(toggleMenu());
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const cacheResult = useSelector((store) => store.cache);
  
  const getSuggestions = async () => {
    try {
        const resp = await fetch(YOUTUBE_SUGGESTIONS_API + query);
        if(!resp.ok) throw new Error(`Failed to get suggestions , ${resp.status}`)
        const json = await resp.json();
        setSuggestions(json[1]);

        //update cache
        dispatch(updateCache({
            [query]: json[1],
        }))
    } catch (error) {
        console.log(error)
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
        // If the search is cached, then return from cache, else make an API call
        if(cacheResult[query]){
            setSuggestions(cacheResult[query])
        }else{
            getSuggestions()
        }
    }, 200);
    return () => clearTimeout(timer);
  },[query])

  return (
    <header className="header">
        <div className="header__left-icons">
            <div className="header__menu-icon">
                <RxHamburgerMenu onClick={() => handleMenuToggle()} size={32} />
            </div>
            <div className="header__youtube-logo">
                <ImYoutube2 className="icon"/>
            </div>
        </div>
        <div className="header__search-field">
            <div className="input-field">
                <input 
                onChange={(e) => setQuery(e.target.value)} 
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setShowSuggestions(false)}
                type="text" placeholder="Search"  />
                <span className="search-icon">
                        <CiSearch/>
                </span>
               {showSuggestions &&  
                    <div className="search-suggestions">
                            {suggestions.map((suggestion) => 
                                (<SearchSuggestions key={suggestion} suggestion={suggestion}/>)
                            )}
                    </div>}
            </div>
        </div>
        <div className="header__user-menu">
            <FaRegUserCircle size={32}/>
        </div>
    </header>
  )
}

export default Header