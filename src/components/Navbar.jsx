import { NavLink } from "react-router-dom";
import { useState } from "react";

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <header className="navbar">
        <div className="nav-container">
          <button
            className="menu-btn"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>
          <NavLink to="/" className="logo-box">
            <span className="brand-mark" aria-hidden="true">E</span>
            <span className="brand-wordmark">EmptySpace</span>
          </NavLink>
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
          <div className="nav-actions">
            <button
              className="theme-btn"
              type="button"
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? "☀" : "◐"}
            </button>
            <NavLink to="/login" className="login-btn">
              Sign in
            </NavLink>
            <NavLink to="/signup" className="nav-signup">
              Join us <span aria-hidden="true">↗</span>
            </NavLink>
          </div>
        </div>
      </header>
      <div
        className={menuOpen ? "nav-overlay active" : "nav-overlay"}
        aria-hidden={!menuOpen}
        onClick={closeMenu}
      ></div>
      <aside
        className={menuOpen ? "mobile-menu active" : "mobile-menu"}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-top">
          <NavLink to="/" className="mobile-brand" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">E</span>
            <span className="brand-wordmark">EmptySpace</span>
          </NavLink>

          <button
            className="close-btn"
            type="button"
            aria-label="Close navigation"
            onClick={closeMenu}
          >
            ×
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
          <NavLink className="mobile-login" to="/login" onClick={closeMenu}>
            Sign in
          </NavLink>
          <NavLink className="mobile-signup" to="/signup" onClick={closeMenu}>
            Create an account
          </NavLink>
        </div>
      </aside>
    </>
  );
}

export default Navbar;