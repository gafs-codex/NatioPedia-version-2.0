import { useState } from "react";
import { NavLink } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import Hamburger from '../assets/bars-solid-full.svg'
function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    function handleClick() {
        console.log("clicked");
        setIsOpen(!isOpen)
    }

    return (
        <nav>
            <h1>NationScope</h1>

            <div className="link-container">
                <NavLink className="link" to="/">Home</NavLink>
                <NavLink className="link" to="/collections">Collection</NavLink>
                <NavLink className="link" to="/about" >About</NavLink>
                <img onClick={handleClick} className="hamburger" src={Hamburger} alt="hamburger image" />
            </div>


            {isOpen && (
                 <div className="dropdown">
                    <NavLink className="drop-link" to="/" onClick={() => setIsOpen(false)}>Home</NavLink>
                    <NavLink className="drop-link" to="/collections" onClick={() => setIsOpen(false)}>Collection</NavLink>
                    <NavLink className="drop-link" to="/about" onClick={() => setIsOpen(false)}>About</NavLink>
                </div>
            )}
        </nav>
    )
}

export default Navbar;