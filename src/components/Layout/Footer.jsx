import "@styles/Perm/Footer.css";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@db/supabaseClient";

/**
 * @component Footer
 * @description Displays the persistent footer with role-based link visibility.
 */
const Footer = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState("user"); // Default to basic user
  const [loading, setLoading] = useState(true);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  // Fetch User Role on mount (Logic copied from Header for consistency)
  useEffect(() => {
    const fetchRole = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();

        if (!session?.user) {
          setUserRole("user"); // Guest/Basic User
          setLoading(false);
          return;
        }

        // Fetch role from assignments
        const { data: roleData, error } = await supabase
          .from("user_role_assignments")
          .select("role")
          .eq("user_id", session.user.id)
          .single();

        if (!error && roleData?.role) {
          setUserRole(roleData.role.toLowerCase());
        }
      } catch (err) {
        console.error("Footer: Error fetching role", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRole();
  }, []);

  // Define who gets to see the "Work/Practice" links
  // Members, Leaders, Admins, SuperAdmins
  const hasAccessToPractice = ["member", "leader", "admin", "superadmin"].includes(userRole);

  return (
    <footer className="footer">
      {/* Footer menu, toggled visible/hidden */}
      <div className={`footer-menu ${menuOpen ? "open" : ""}`}>

        {/* --- LINKS VISIBLE TO EVERYONE (Public & Users) --- */}

        {/* --- LINKS VISIBLE TO MEMBERS+ ONLY --- */}
        {!loading && hasAccessToPractice && (
          <>
            <Link to="/approved-issues" className="footer_link">
              Approved Issues
            </Link>
            <Link to="/approved-checkcases" className="footer_link">
              Approved Check Cases
            </Link>

            <Link to="/submit-issues" className="footer_link">
              Issue Practice
            </Link>
            <Link to="/submit-checkcases" className="footer_link">
              Check Case Practice
            </Link>
            <Link to="/practice-chapter-quiz" className="footer_link">
              Chapter Quizzes
            </Link>
          </>
        )}
      </div>

      <div className="footer__container">
        <p>
          &copy; {new Date().getFullYear()} Product Owner in Test™. All rights
          reserved.
        </p>

        {/* Optional: Mobile toggle button if you need it (you had toggleMenu logic but no button in your snippet) */}
        {/* <button onClick={toggleMenu} className="footer-toggle">Menu</button> */}
      </div>
    </footer>
  );
};

export default Footer;