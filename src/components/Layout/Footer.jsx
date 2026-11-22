import "@styles/Perm/Footer.css";
import { Link } from "react-router-dom";

/**
 * @component Footer
 * @description Persistent public footer with legal and direct inquiry links.
 */
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-menu">
        <div className="footer-copyright">
          <span>
            &copy; 2017&ndash;{new Date().getFullYear()} Product Owner in Test Society, LLC. All rights reserved.
          </span>
        </div>
        <div className="footer-links">
          <Link to="/consulting/overview" className="footer_link">
            POT Consulting
          </Link>
          <span className="footer-divider">|</span>
          <Link to="/contact-us" className="footer_link">
            Contact Us
          </Link>
          <span className="footer-divider">|</span>
          <Link to="/faq" className="footer_link">
            FAQ
          </Link>
          <span className="footer-divider">|</span>
          <Link to="/privacy-policy" className="footer_link">
            Privacy Policy
          </Link>
          <span className="footer-divider">|</span>
          <Link to="/terms-conditions" className="footer_link">
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;