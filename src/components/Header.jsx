import { CiSearch } from "react-icons/ci"
import { FaRegUserCircle } from "react-icons/fa"
import { ImYoutube2 } from "react-icons/im"
import { RxHamburgerMenu } from "react-icons/rx"
import { useDispatch } from "react-redux"
import { toggleMenu } from "../store/appSlice"

const Header = () => {
  const dispatch = useDispatch();
  const handleMenuToggle = () => dispatch(toggleMenu());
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
                <input type="text" placeholder="Search"  />
                <span className="search-icon">
                        <CiSearch/>
                </span>
            </div>
        </div>
        <div className="header__user-menu">
            <FaRegUserCircle size={32}/>
        </div>
    </header>
  )
}

export default Header