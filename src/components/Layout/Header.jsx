import "@styles/Perm/Header.css";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

/**
 * @component Header
 * @description Main navigation header featuring multi-tier dropdown menus
 * for About, Certifications, Consulting, and Testing 360°.
 */
const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef(null);

  const toggleDropdown = (menuKey) => {
    setActiveDropdown((prev) => (prev === menuKey ? null : menuKey));
  };

  const closeAllMenus = useCallback(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, []);

  // Handle outside click & Escape key dismissal
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        closeAllMenus();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeAllMenus();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeAllMenus]);

  const logoImg = `${import.meta.env.BASE_URL}images/global/Logo.png`;

  return (
    <header className="header">
      <div className="header-inner">
        <div className="navbar__container">
          <Link to="/" className="logo" onClick={closeAllMenus}>
            <img src={logoImg} alt="Logo" />
          </Link>
          <Link to="/" className="logo-text" id="logoText" onClick={closeAllMenus}>
            Product Owner in Test™ Academy
          </Link>
        </div>

        {/* Mobile Menu Hamburger Toggle */}
        <button
          type="button"
          className="nav-mobile-toggle"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="primary-nav-menu"
        >
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
          <span className="hamburger-bar"></span>
        </button>

        {/* Dropdown Navigation Menus */}
        <nav
          id="primary-nav-menu"
          ref={navRef}
          className={`nav-menu ${mobileMenuOpen ? "active" : ""}`}
          aria-label="Main Navigation"
        >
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
              aria-haspopup="true"
              aria-expanded={activeDropdown === "about"}
            >
              About <span className="dropdown-caret" aria-hidden="true">▾</span>
            </button>
            <div className="dropdown-menu">
              <NavLink to="/about/our-story" className="dropdown-link" onClick={closeAllMenus}>
                🌱 Our Story
              </NavLink>
              {/* <NavLink to="/about/advisory-council" className="dropdown-link" onClick={closeAllMenus}>
                🏛️ Advisory Council
              </NavLink> */}
              <NavLink to="/about/board-of-members" className="dropdown-link" onClick={closeAllMenus}>
                🕊️ Board of Members
              </NavLink>
              <NavLink to="/pot-manifesto" className="dropdown-link" onClick={closeAllMenus}>
                📜 Manifesto
              </NavLink>
              <NavLink to="/why-pot" className="dropdown-link" onClick={closeAllMenus}>
                💡 Why POT
              </NavLink>
              <NavLink to="/qa-to-pot" className="dropdown-link" onClick={closeAllMenus}>
                ⚖️ QA to POT
              </NavLink>
              <NavLink to="/kb-stories" className="dropdown-link" onClick={closeAllMenus}>
                📚 Software Stories
              </NavLink>
            </div>
          </div>

          {/* Menu: Certifications */}
          <div
            className={`nav-item dropdown ${activeDropdown === "certificates" ? "open" : ""}`}
            onMouseEnter={() => window.innerWidth > 768 && setActiveDropdown("certificates")}
            onMouseLeave={() => window.innerWidth > 768 && setActiveDropdown(null)}
          >
            <button
              type="button"
              className="dropdown-trigger"
              onClick={() => toggleDropdown("certificates")}
              aria-haspopup="true"
              aria-expanded={activeDropdown === "certificates"}
            >
              Certifications <span className="dropdown-caret" aria-hidden="true">▾</span>
            </button>
            <div className="dropdown-menu">
              <NavLink to="/kb-check-case" className="dropdown-link" onClick={closeAllMenus}>
                📐 Certified Check-Case Design Professional (CCDP)
              </NavLink>
              {/* <NavLink to="/kb-action-steps" className="dropdown-link" onClick={closeAllMenus}>
                🛠️ Certified Action Steps Professional (CASP)
              </NavLink> */}
              <NavLink to="/kb-technical-issue-required" className="dropdown-link" onClick={closeAllMenus}>
                🐞 Certified Issue Reporting Professional (CIRP)
              </NavLink>
              <NavLink to="/kb-technical-issue-attachments" className="dropdown-link" onClick={closeAllMenus}>
                🐞 Certified Issue Reporting Professional Attachments (CIRP-A)
              </NavLink>
              <NavLink to="/kb-pot-why" className="dropdown-link" onClick={closeAllMenus}>
                💻 Certified Product Owner in Test (Part 1)
              </NavLink>
              <NavLink to="/kb-product-owner-test" className="dropdown-link" onClick={closeAllMenus}>
                🎓 Certified Product Owner in Test (CPOT Capstone)
              </NavLink>
            </div>
          </div>

          {/* Menu: Consulting */}
          <div
            className={`nav-item dropdown ${activeDropdown === "services" ? "open" : ""}`}
            onMouseEnter={() => window.innerWidth > 768 && setActiveDropdown("services")}
            onMouseLeave={() => window.innerWidth > 768 && setActiveDropdown(null)}
          >
            <button
              type="button"
              className="dropdown-trigger"
              onClick={() => toggleDropdown("services")}
              aria-haspopup="true"
              aria-expanded={activeDropdown === "services"}
            >
              Services <span className="dropdown-caret" aria-hidden="true">▾</span>
            </button>
            <div className="dropdown-menu">
              <NavLink
                to="/consulting/overview"
                className="dropdown-link"
                onClick={closeAllMenus}
              >
                👩🏻‍💻 Consulting
              </NavLink>
               <NavLink
                to="/consulting/anveshana"
                className="dropdown-link"
                onClick={closeAllMenus}
              >
                🔦 4 Week Audit
              </NavLink>
              <NavLink
                to="/consulting/anupalana"
                className="dropdown-link"
                onClick={closeAllMenus}
              >
                🔂 Integrity Retainer
              </NavLink>
              <NavLink
                to="/consulting/project-assessment"
                className="dropdown-link"
                onClick={closeAllMenus}
              >
                ✅ Project Assessment
              </NavLink>
              <NavLink
                to="/contact-us"
                className="dropdown-link"
                onClick={closeAllMenus}
              >
                📩 Contact Us
              </NavLink>

            </div>
          </div>

          {/* Menu: Testing 360° */}
          <div
            className={`nav-item dropdown ${activeDropdown === "testing360" ? "open" : ""}`}
            onMouseEnter={() => window.innerWidth > 768 && setActiveDropdown("testing360")}
            onMouseLeave={() => window.innerWidth > 768 && setActiveDropdown(null)}
          >
            <button
              type="button"
              className="dropdown-trigger"
              onClick={() => toggleDropdown("testing360")}
              aria-haspopup="true"
              aria-expanded={activeDropdown === "testing360"}
            >
              Testing 360° <span className="dropdown-caret" aria-hidden="true">▾</span>
            </button>
            <div className="dropdown-menu">
              <NavLink to="/kb-helpers" className="dropdown-link" onClick={closeAllMenus}>
                Test Helpers
              </NavLink>
              <NavLink to="/testing-zombie-pass" className="dropdown-link" onClick={closeAllMenus}>
                Blind Pass
              </NavLink>
              <NavLink to="/testing-network-seam" className="dropdown-link" onClick={closeAllMenus}>
                Network & API Seam
              </NavLink>
              <NavLink to="/testing-database-reality" className="dropdown-link" onClick={closeAllMenus}>
                Database Reality
              </NavLink>
              <NavLink to="/testing-identity-session" className="dropdown-link" onClick={closeAllMenus}>
                Identity & Session
              </NavLink>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;