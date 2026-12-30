import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  PiArrowUpRight,
  PiList,
  PiMoonStars,
  PiSun,
  PiX,
} from "react-icons/pi";
import { useAuth } from "../../context/authContextValue";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/buy", label: "Buy" },
  { to: "/rent", label: "Rent" },
  { to: "/search", label: "Properties" },
];

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const auth = useAuth();
  const user = auth?.user;

  const isHome = location.pathname === "/";
  const solid = !isHome || scrolled || menuOpen;
  const displayName = user?.name || user?.email?.split("@")[0] || "there";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKey);
    document.body.classList.add("no-scroll");

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.classList.remove("no-scroll");
    };
  }, [menuOpen]);

  const handleLogout = () => {
    auth?.logout?.();
    setMenuOpen(false);
  };

  return (
    <>
      <header className={`navbar${solid ? " is-solid" : ""}`}>
        <div className="nav-container">
          <button
            className="menu-btn"
            type="button"
            aria-label="Open navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
          >
            <PiList aria-hidden="true" />
          </button>

          <NavLink to="/" className="brand" aria-label="EmptySpace — home">
            <span className="brand-mark" aria-hidden="true">
              E
            </span>
            <span className="brand-wordmark">
              Empty<span>Space</span>
            </span>
          </NavLink>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `nav-link${isActive ? " is-active" : ""}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="icon-btn"
              type="button"
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={darkMode ? "Light mode" : "Dark mode"}
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? <PiSun aria-hidden="true" /> : <PiMoonStars aria-hidden="true" />}
            </button>

            {user ? (
              <>
                <span className="nav-user">Hi, {displayName}</span>
                <button type="button" className="nav-signin" onClick={handleLogout}>
                  Sign out
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="nav-signin">
                  Sign in
                </NavLink>
                <NavLink to="/signup" className="nav-cta">
                  Join us <PiArrowUpRight aria-hidden="true" />
                </NavLink>
              </>
            )}
          </div>
        </div>
      </header>

      <div
        className={`nav-scrim${menuOpen ? " is-open" : ""}`}
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
      />

      <aside
        id="mobile-navigation"
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen ? true : undefined}
      >
        <div className="mobile-menu__top">
          <NavLink to="/" className="brand" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark" aria-hidden="true">
              E
            </span>
            <span className="brand-wordmark">
              Empty<span>Space</span>
            </span>
          </NavLink>
          <button
            className="icon-btn"
            type="button"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
          >
            <PiX aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-nav" aria-label="Mobile primary navigation">
          {NAV_LINKS.map((link, index) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `mobile-link${isActive ? " is-active" : ""}`
              }
              onClick={() => setMenuOpen(false)}
            >
              <span className="mobile-link__num">0{index + 1}</span>
              <span className="mobile-link__label">{link.label}</span>
              <PiArrowUpRight aria-hidden="true" />
            </NavLink>
          ))}
        </nav>

        <div className="mobile-menu__foot">
          <button
            type="button"
            className="mobile-theme"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <PiSun aria-hidden="true" /> : <PiMoonStars aria-hidden="true" />}
            {darkMode ? "Switch to light mode" : "Switch to dark mode"}
          </button>

          {user ? (
            <>
              <p className="mobile-user">Signed in as {displayName}</p>
              <button type="button" className="btn btn--outline-light btn--block" onClick={handleLogout}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="btn btn--outline-light btn--block" onClick={() => setMenuOpen(false)}>
                Sign in
              </NavLink>
              <NavLink to="/signup" className="btn btn--accent btn--block" onClick={() => setMenuOpen(false)}>
                Create an account
              </NavLink>
            </>
          )}
        </div>
      </aside>
    </>
  );
}

export default Navbar;
