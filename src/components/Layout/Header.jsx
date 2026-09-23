import "@styles/Perm/Header.css";
import { Link } from "react-router-dom";

/**
 * @component Header
 * @description The main navigation header for the application.
 * Simplified clean layout with no navigation links or authentication dependencies.
 */
const Header = () => {
  const logoImg = `${import.meta.env.BASE_URL}images/global/Logo.png`;

  return (
    <header className="header">
      <div className="navbar__container">
        <Link to="/" className="logo">
          <img src={logoImg} alt="Logo" />
        </Link>
        <Link to="/" className="logo-text" id="logoText">
          Product Owner in Test™ Academy
        </Link>
      </div>
    </header>
  );
};

export default Header;