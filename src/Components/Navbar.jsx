import { useState } from "react"
import {NavLink} from "react-router-dom"
import MenuIcon from '../assets/Icons/menu.png'
import MenuBar from "../Components/MenuBar"
import '../Css/Navbar.Css'
const Navbar = () => {

   const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className="nav-header">
        <div className="nav-container">
          <div className="nav-logo">
            <span>
              Everstream&nbsp;
            </span>
            <span>
               Solutions
            </span>
          </div>

          <div className="nav-links">
            <NavLink to="/" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>About</NavLink>
            <NavLink to="/services" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Services</NavLink>
            
          </div>

          <div className="menu-icons" onClick={toggleMenu} >
             <img src={MenuIcon} alt="" /> 
          </div>

           <MenuBar isOpen={isOpen} toggleMenu={toggleMenu} />

          <div className="nav-icons">
            <span><img src="/src/assets/Icons/facebook.png" alt="" /></span>
            <span><img src="/src/assets/Icons/instagram.png" alt=""/></span>
            <span><img src="/src/assets/Icons/twitter.png" alt=""/></span>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar