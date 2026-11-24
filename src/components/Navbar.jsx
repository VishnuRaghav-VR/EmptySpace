import "../css/Navbar.css";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/Logo.png";

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className="navbar">

        <div className="nav-container">

          {/* Mobile Menu Button */}
          <button
            className="menu-btn"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>

          {/* Logo */}
          <NavLink to="/" className="logo-box">
            <img src={logo} alt="EmptySpace Logo" className="logo" />
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">

            <NavLink to="/" className="nav-link">
              Home
            </NavLink>

            <NavLink to="/buy" className="nav-link">
              Buy
            </NavLink>

            <NavLink to="/rent" className="nav-link">
              Rent
            </NavLink>

            <NavLink to="/search" className="nav-link">
              Properties
            </NavLink>

          </nav>

          {/* Right Side */}
          <div className="nav-actions">

            {/* Dark Mode Button (Future) */}
            <button
              className="theme-btn"
              onClick={() => setDarkMode(!darkMode)}
            >
              {
                darkMode ? "☀️" : "🌙"
              }
            </button>

            <NavLink to="/login">
              <button className="login-btn">
                Login
              </button>

            </NavLink>

          </div>

        </div>

      </header>

      {/* Overlay */}

      <div
        className={menuOpen ? "overlay active" : "overlay"}
        onClick={closeMenu}
      ></div>

      {/* Sidebar */}

      <aside className={menuOpen ? "mobile-menu active" : "mobile-menu"}>

        <div className="mobile-top">

          <img
            src={logo}
            alt="logo"
            className="mobile-logo"
          />

          <button
            className="close-btn"
            onClick={closeMenu}
          >
            ✕
          </button>

        </div>

        <nav className="mobile-nav">

          <NavLink
            to="/"
            className="mobile-link"
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <NavLink
            to="/buy"
            className="mobile-link"
            onClick={closeMenu}
          >
            Buy
          </NavLink>

          <NavLink
            to="/rent"
            className="mobile-link"
            onClick={closeMenu}
          >
            Rent
          </NavLink>

          <NavLink
            to="/search"
            className="mobile-link"
            onClick={closeMenu}
          >
            Properties
          </NavLink>

        </nav>

        <div className="mobile-bottom">

          <button className="mobile-login">
            Login
          </button>

        </div>

      </aside>
    </>
  );
}

export default Navbar;