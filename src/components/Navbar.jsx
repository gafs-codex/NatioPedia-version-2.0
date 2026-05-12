import { NavLink } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import Hamburger from '../assets/bars-solid-full.svg'
function Navbar() {
    return (
        <nav>
            <h1>NationScope</h1>

            <div className="link-container">
                <NavLink className="link" to="/">Home</NavLink>
                <NavLink className="link" to="/about" >About</NavLink>
                <NavLink className="link" to="/collections">Collection</NavLink>
                <img className="hamburger" src={Hamburger} alt="hamburger image" />
            </div>
        </nav>
    )
}

export default Navbar;