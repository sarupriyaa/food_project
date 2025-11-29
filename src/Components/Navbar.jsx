import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiSearch, FiX } from "react-icons/fi";
import Navitem from "../data/Navitem";
import Search from "./Search";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleDropdownClick = (id) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <h2 className="nav-logo">
          <Link to="/">🍳 RecipeBook</Link>
        </h2>

        {/* Hamburger Icon */}
        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FiX /> : <FiMenu />}
        </div>

        {/* Menu Items */}
        <ul className={`nav-menu ${isOpen ? "active" : ""}`}>
          {Navitem.map((item) => (
            <li key={item.id} className="nav-item">
              {item.dropdown ? (
                <div
                  className="dropdown"
                  onClick={() => handleDropdownClick(item.id)}
                >
                  <span className="nav-link dropdown-toggle">
                    {item.title} ▾
                  </span>
                  <ul
                    className={`dropdown-menu ${
                      activeDropdown === item.id ? "show" : ""
                    }`}
                  >
                    {item.dropdown.map((sub) => (
                      <li key={sub.id}>
                        <Link
                          to={sub.to}
                          className="dropdown-item"
                          onClick={() => {
                            setIsOpen(false);
                            setActiveDropdown(null);
                          }}
                        >
                          {sub.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <Link
                  to={item.to}
                  className="nav-link"
                  onClick={() => setIsOpen(false)}
                >
                  {item.title}
                </Link>
              )}
            </li>
          ))}

          {/* Sign In / Sign Up Buttons */}
          <div className="auth-buttons">
            <Link to="/login" className="btn sign-in-btn" onClick={() => setIsOpen(false)}>
              Sign In
            </Link>
            {/* <Link to="/register" className="btn sign-up-btn" onClick={() => setIsOpen(false)}>
              Sign Up
            </Link> */}
          </div>
          <div>
            {/* <Search/> */}
          </div>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
