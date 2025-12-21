import "@styles/Perm/Footer.css";
import { useState } from "react";
import { Link } from "react-router-dom";

/**
 * @component Footer
 * @description Displays the persistent footer across all pages, including navigation links.
 */
const Footer = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Toggle state is simple logic, so it's kept local to the component.
  const toggleMenu = () => setMenuOpen(!menuOpen); 

  return (
    <footer className="footer">

      {/* Footer menu, toggled visible/hidden */}
      <div className={`footer-menu ${menuOpen ? "open" : ""}`}>
        <Link to="/issue-practice" className="footer_link">
          Issue Practice
        </Link>
        <Link to="/approved-issues" className="footer_link">
          Approved Issues
        </Link>
        <Link to="/checkcase-practice" className="footer_link">
          Check Case Practice
        </Link>
        <Link to="/approved-checkcases" className="footer_link">
          Approved Check Cases
        </Link>
        <Link to="/practice-chapter-quiz" className="footer_link">
          Chapter Quizzes
        </Link>
      </div>

      <div className="footer__container">
        <p>
          &copy; {new Date().getFullYear()} Product Owner in Test™. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;