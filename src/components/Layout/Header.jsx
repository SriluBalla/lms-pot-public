import { supabase } from "@db/supabaseClient";
import "@styles/Perm/Header.css";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import ButtonNav from "../Button/ButtonNav";

/**
 * @component Header
 * @description The main navigation header for the application.
 * Handles user authentication state, profile image display, and role-based navigation menus.
 */
const Header = () => {
  // State for UI toggles (mobile menu, profile dropdown)
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // State for User Data
  const [user, setUser] = useState(null);
  const [profileImgUrl, setProfileImgUrl] = useState(null);
  const [userRole, setUserRole] = useState("user"); // Default role is 'user'

  // Refs for click-outside detection
  const menuRef = useRef();
  const profileRef = useRef();
  const navigate = useNavigate();

  /**
   * Effect: Auth Listener
   * Fetches the current session on mount and subscribes to auth state changes (login/logout).
   */
  useEffect(() => {
    const fetchSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setUser(session?.user || null);
    };

    fetchSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_, session) => {
        setUser(session?.user || null);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  /**
   * Effect: Fetch Profile & Role
   * When a user is logged in, fetches their profile image and assigned role from Supabase.
   */
  useEffect(() => {
    if (!user) {
      setProfileImgUrl(null);
      return;
    }

    const fetchProfileData = async () => {
      // 1. Get Profile Image
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("profile_img_url")
        .eq("id", user.id)
        .maybeSingle();

      if (!profileError) setProfileImgUrl(profileData?.profile_img_url || null);

      // 2. Get User Role
      const { data: roleData, error: roleError } = await supabase
        .from("user_role_assignments")
        .select("role", { head: false, count: undefined })
        .eq("user_id", user.id)
        .single();

      if (!roleError && roleData?.role) {
        setUserRole(roleData.role.toLowerCase());
      }
    };

    fetchProfileData();
  }, [user]);

  /**
   * Effect: Click Outside Handler
   * Closes the mobile menu or profile dropdown if the user clicks outside of them.
   */
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        !menuRef.current?.contains(e.target) &&
        !profileRef.current?.contains(e.target)
      ) {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  // --- Navigation Links Configuration ---
  const userLinks = [
    { label: "Profile", to: "/profile" },
    { label: "Member Profiles", to: "/member-profiles" },
    
  ];
  const courseLinks = [
    { label: "POT RoadMap", to: "/pot-roadmap" },
    { label: "Knowledge Paths", to: "/knowledge-paths" },
  ];
  const memberLinks = [
    // Links for Users. Kept here for prod release Jan 16 2026
    { label: "Approved Issues", to: "/approved-issues" },
    { label: "Approved Check Cases", to: "/approved-checkcases" },
    // Links for members and above
    { label: "Submit Issues", to: "/submit-issues" },
    { label: "Submit Check Cases", to: "/submit-checkcases" },
    { label: "My Issues", to: "/my-issues" },
    { label: "My Check Cases", to: "/my-checkcases" },
    { label: "Chapter Quizes", to: "/practice-chapter-quiz" },
    { label: "My Exam Links", to: "/my-exam-links" },
    { label: "My Exam Results", to: "/my-exams-results" },
    { label: "My Certificates", to: "/my-certificates" },
  ];

  // Exam links: visible to everyone EXCEPT basic "user"
  const examLinks = [
    { label: "Final Exam", to: "/admin-final-exam" },
  ];

  // Define which links are visible for each role
  const roleHierarchy = {
    user: [...userLinks],
    // Added examLinks to all these roles
    member: [...userLinks,  ...memberLinks, ...examLinks],
    leader: [...userLinks, ...memberLinks, ...examLinks],
    admin: [...userLinks, ...memberLinks, ...examLinks],
    superadmin: [...userLinks, ...memberLinks, ...examLinks],
  };

  // Determine active links based on current role (Note: currently unused in render, as sections are hardcoded)
  const navLinks = roleHierarchy[userRole] || userLinks;

  // Asset paths
  const placeholderImg = `${import.meta.env.BASE_URL
    }images/global/Profile-placeholder.png`;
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

      {/* Navigation Menu */}
      <nav ref={menuRef} className={`nav-menu ${menuOpen ? "active" : ""}`}>
        {user ? (
          /* --- Logged In View: Profile Dropdown --- */
          <div ref={profileRef} className="profile-dropdown">
            <img
              src={
                profileImgUrl?.startsWith("http")
                  ? profileImgUrl
                  : placeholderImg
              }
              alt="Profile"
              className="profile-icon"
              onClick={() => {
                setDropdownOpen((prev) => !prev);
                setMenuOpen(false);
              }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = placeholderImg;
              }}
            />

            {dropdownOpen && (
              <div className="profile-menu">
                {/* Role Badge */}
                <p className="role-tag">{userRole.toUpperCase()}</p>
                <ButtonNav id="signOut" label="Sign Out" action="signOut" />

                {/* Course Links */}
                {/* These links will eventually belong to the users */}
                {["admin", "superadmin"].includes(userRole) && (
                  <div className="role-section role-course">
                    {courseLinks.map((link) => (
                      <NavLink
                        key={link.to}
                        className="nav__link"
                        to={link.to}
                        onClick={() => setDropdownOpen(false)}
                      >
                        {link.label}
                      </NavLink>
                    ))}
                  </div>
                )}
                {/* User Links */}
                <div className="role-section role-user">
                  {userLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      className="nav__link"
                      to={link.to}
                      onClick={() => setDropdownOpen(false)}
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>

                {/* Member+ Links (Member, Leader, Admin, SuperAdmin) */}
                {["member", "leader", "admin", "superadmin"].includes(
                  userRole
                ) && (
                    <>
                      {/* Member Specific Links */}
                      <div className="role-section role-member">
                        {memberLinks.map((link) => (
                          <NavLink
                            key={link.to}
                            className="nav__link"
                            to={link.to}
                            onClick={() => setDropdownOpen(false)}
                          >
                            {link.label}
                          </NavLink>
                        ))}
                      </div>

                      {/* Exam Links: Only shows for member+ */}
                      <div className="role-section role-exam">
                        {examLinks.map((link) => (
                          <NavLink
                            key={link.to}
                            className="nav__link"
                            to={link.to}
                            onClick={() => setDropdownOpen(false)}
                          >
                            {link.label}
                          </NavLink>
                        ))}
                      </div>
                    </>
                  )}
              </div>
            )}
          </div>
        ) : (
          /* --- Guest View: Sign In Button --- */
          <>
            <ButtonNav id="signIn" label="Sign In / Sign Up" to="/signup-signin" />
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;