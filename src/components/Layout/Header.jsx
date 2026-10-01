import "@styles/Perm/Header.css";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

/**
 * @component Header
 * @description Main navigation header featuring multi-tier dropdown menus
 * for About, Courses, and Helpers.
 */
const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef(null);

  const toggleDropdown = (menuKey) => {
    setActiveDropdown((prev) => (prev === menuKey ? null : menuKey));
  };

  const closeAllMenus = () => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        closeAllMenus();
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const logoImg = `${import.meta.env.BASE_URL}images/global/Logo.png`;

  return (
    <header className="header">
      <div className="header-inner">
        <div className="navbar__container">
          <Link to="/" className="logo" onClick={closeAllMenus}>
            <img src={logoImg} alt="Logo" />
          </Link>
          <Link to="/" className="logo-text" id="logoText" onClick={closeAllMenus}>
            Product Owner in Test Academy
          </Link>
        </div>

        {/* Mobile Menu Hamburger Toggle */}
        <button
          className="nav-mobile-toggle"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
        </button>

        {/* Dropdown Navigation Menus */}
        <nav ref={navRef} className={`nav-menu ${mobileMenuOpen ? "active" : ""}`}>
          {/* Menu: Consulting */}
          <div
            className={`nav-item dropdown ${activeDropdown === "consulting" ? "open" : ""}`}
            onMouseEnter={() => window.innerWidth > 768 && setActiveDropdown("consulting")}
            onMouseLeave={() => window.innerWidth > 768 && setActiveDropdown(null)}
          >
            <button
              type="button"
              className="dropdown-trigger"
              onClick={() => toggleDropdown("consulting")}
              aria-expanded={activeDropdown === "consulting"}
            >
              Consulting <span className="dropdown-caret">▾</span>
            </button>
            <div className="dropdown-menu">
              <NavLink
                to="/consulting/overview"
                className="dropdown-link"
                onClick={closeAllMenus}
              >
                Overview
              </NavLink>
              <NavLink
                to="/consulting/tier-one-single-app"
                className="dropdown-link"
                onClick={closeAllMenus}
              >
                Tier One - Single App
              </NavLink>
              <NavLink
                to="/consulting/tier-two-retainer"
                className="dropdown-link"
                onClick={closeAllMenus}
              >
                Tier Two - Retainer
              </NavLink>
               <NavLink
                to="/consulting/tier-three-org-transition"
                className="dropdown-link"
                onClick={closeAllMenus}
              >
                Tier Three - Organizational Transition
              </NavLink>
              <NavLink
                to="/consulting/standard-audit"
                className="dropdown-link"
                onClick={closeAllMenus}
              >
                Standard Audit (Startups)
              </NavLink>
            </div>
          </div>
          {/* Menu: About */}
          <div
            className={`nav-item dropdown ${activeDropdown === "about" ? "open" : ""}`}
            onMouseEnter={() => window.innerWidth > 768 && setActiveDropdown("about")}
            onMouseLeave={() => window.innerWidth > 768 && setActiveDropdown(null)}
          >
            <button
              type="button"
              className="dropdown-trigger"
              onClick={() => toggleDropdown("about")}
              aria-expanded={activeDropdown === "about"}
            >
              About <span className="dropdown-caret">▾</span>
            </button>
            <div className="dropdown-menu">
              <NavLink to="/qa-to-pot" className="dropdown-link" onClick={closeAllMenus}>
                Pot vs QA
              </NavLink>
              <NavLink to="/pot-manifesto" className="dropdown-link" onClick={closeAllMenus}>
                Manifesto
              </NavLink>
              <NavLink to="/why" className="dropdown-link" onClick={closeAllMenus}>
                Why?
              </NavLink>
            </div>
          </div>

          {/* Menu: Courses */}
          <div
            className={`nav-item dropdown ${activeDropdown === "courses" ? "open" : ""}`}
            onMouseEnter={() => window.innerWidth > 768 && setActiveDropdown("courses")}
            onMouseLeave={() => window.innerWidth > 768 && setActiveDropdown(null)}
          >
            <button
              type="button"
              className="dropdown-trigger"
              onClick={() => toggleDropdown("courses")}
              aria-expanded={activeDropdown === "courses"}
            >
              Courses <span className="dropdown-caret">▾</span>
            </button>
            <div className="dropdown-menu">
              <NavLink to="/kb-check-case" className="dropdown-link" onClick={closeAllMenus}>
                Check Case
              </NavLink>
              <NavLink to="/kb-technical-issue" className="dropdown-link" onClick={closeAllMenus}>
                Technical Issue Report
              </NavLink>
              <NavLink to="/kb-product-owner-test" className="dropdown-link" onClick={closeAllMenus}>
                Product Owner in Test
              </NavLink>
            </div>
          </div>

          {/* Menu: Helpers */}
          <div
            className={`nav-item dropdown ${activeDropdown === "helpers" ? "open" : ""}`}
            onMouseEnter={() => window.innerWidth > 768 && setActiveDropdown("helpers")}
            onMouseLeave={() => window.innerWidth > 768 && setActiveDropdown(null)}
          >
            <button
              type="button"
              className="dropdown-trigger"
              onClick={() => toggleDropdown("helpers")}
              aria-expanded={activeDropdown === "helpers"}
            >
              Helpers <span className="dropdown-caret">▾</span>
            </button>
            <div className="dropdown-menu">
              <NavLink to="/course-sql-queries" className="dropdown-link" onClick={closeAllMenus}>
                Sql Queries
              </NavLink>
              <NavLink to="/course-browser-console" className="dropdown-link" onClick={closeAllMenus}>
                Browser Console
              </NavLink>
              <NavLink to="/course-api-curl" className="dropdown-link" onClick={closeAllMenus}>
                cURL & API
              </NavLink>
              <NavLink to="/kb-helpers" className="dropdown-link" onClick={closeAllMenus}>
                All Helpers
              </NavLink>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;