import CloseIcon from '../assets/Icons/close.png'
import { NavLink } from "react-router-dom";
import "../Css/MenuBar.css";

const MenuBar = ({ isOpen, toggleMenu }) => {
  return (

    <>

     <div className={`menu-bar ${isOpen ? "active" : ""}`}>  
          <div className="close-icon" onClick={toggleMenu}>
           <img src={CloseIcon} alt="" /> 
          </div>
          <ul >                                                
            <li>
              <NavLink
                to="/"
                // onClick={toggleMenu}
                className={({ isActive }) =>
                  isActive ? "menu-item active" : "menu-item"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                // onClick={toggleMenu}
                className={({ isActive }) =>
                  isActive ? "menu-item active" : "menu-item"
                }
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/services"
                // onClick={toggleMenu}
                className={({ isActive }) =>
                  isActive ? "menu-item active" : "menu-item"
                }
              >
                Services
              </NavLink>
            </li>
            {/* <li>
              <NavLink
                to="/contact"
                onClick={toggleMenu}
                className={({ isActive }) =>
                  isActive ? "menu-item active" : "menu-item"
                }
              >
                Contact Us
              </NavLink>
            </li> */}
          </ul>
     </div>

      {isOpen && <div className="menubar-backdrop" onClick={toggleMenu}></div>}

  </>
  );
};

export default MenuBar;
