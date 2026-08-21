import { useState } from "react";
import { NavLink } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import Hamburger from '../assets/bars-solid-full.svg'
import Close from '../assets/close.svg'
function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    function handleClick() {
        console.log("clicked");
        setIsOpen(!isOpen)
    }

    const navStyle = ({ isActive }) => {
        return {
            color: isActive ? "#0782DA" : "black",
            // fontSize: isActive ? "20px" : "16px"
        }
    }


    return (
        <nav>
            <h1>NationScope</h1>

            <div className="link-container">
                <NavLink style={navStyle} className="link" to="/">Home</NavLink>
                <NavLink style={navStyle} className="link" to="/collections">Collection</NavLink>
                <NavLink style={navStyle} className="link" to="/about" >About</NavLink>
                <img onClick={handleClick} className="hamburger" src={isOpen ? Close : Hamburger} alt={isOpen ? "close image" : "hamburger image"} />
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