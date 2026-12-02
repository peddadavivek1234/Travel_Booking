import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaUserCircle,
  FaChevronDown,
  FaSuitcaseRolling,
  FaGlobe,
} from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: "Hotels", path: "/hotels" },
    { name: "My Bookings", path: "/my-bookings" },
  ];

  const closeMenus = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

  const handleAccountNavigation = (path) => {
    closeMenus();
    navigate(path);
  };

  return (
    <header className="travel-navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenus}>
          <span className="navbar-logo-icon">
            <FaGlobe />
          </span>
          <span>
            Travel<span className="navbar-logo-highlight">Ease</span>
          </span>
        </Link>

        <nav className={`navbar-links ${menuOpen ? "navbar-links-open" : ""}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                isActive ? "navbar-link active" : "navbar-link"
              }
              onClick={closeMenus}
            >
              {link.name}
            </NavLink>
          ))}

          <div className="mobile-navbar-actions">
            <button
              type="button"
              onClick={() => handleAccountNavigation("/profile")}
            >
              <FaUserCircle /> Profile & Settings
            </button>

            <button
              type="button"
              onClick={() => handleAccountNavigation("/profile")}
            >
              Login / Sign Up
            </button>
          </div>
        </nav>

        <div className="navbar-actions">
          <div className="navbar-account-wrapper">
            <button
              type="button"
              className="navbar-account-button"
              onClick={() => setAccountOpen((current) => !current)}
              aria-expanded={accountOpen}
            >
              <FaUserCircle />
              <span>Account</span>
              <FaChevronDown
                className={`account-chevron ${accountOpen ? "rotated" : ""}`}
              />
            </button>

            {accountOpen && (
              <div className="navbar-account-dropdown">
                <button
                  type="button"
                  onClick={() => handleAccountNavigation("/profile")}
                >
                  <FaUserCircle /> Profile & Settings
                </button>

                <button
                  type="button"
                  onClick={() => handleAccountNavigation("/my-bookings")}
                >
                  <FaSuitcaseRolling /> My Bookings
                </button>

                <button
                  type="button"
                  onClick={() => handleAccountNavigation("/profile")}
                >
                  Login / Sign Up
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            className="navbar-mobile-toggle"
            onClick={() => {
              setMenuOpen((current) => !current);
              setAccountOpen(false);
            }}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
