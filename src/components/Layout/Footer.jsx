import "@styles/Perm/Footer.css";

/**
 * @component Footer
 * @description Displays the persistent public footer.
 */
const Footer = () => {
  return (
    <footer className="footer">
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