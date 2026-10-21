import "@styles/Perm/Footer.css";
import { Link } from "react-router-dom";

/**
 * @component Footer
 * @description Standard persistent footer with legal and help links.
 */
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-menu">
        <div className="footer-copyright">
          <span>
            &copy; {new Date().getFullYear()} Product Owner in Test Academy. All rights reserved.
          </span>
        </div>
        <div className="footer-links">
          <Link to="/contact-us" className="footer_link">
            Contact Us
          </Link>
          <span className="footer-divider">|</span>
          <Link to="/privacy-policy" className="footer_link">
            Privacy Policy
          </Link>
          <span className="footer-divider">|</span>
          <Link to="/terms-conditions" className="footer_link">
            Terms & Conditions
          </Link>
          <span className="footer-divider">|</span>
          <Link to="/faq" className="footer_link">
            FAQ
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;