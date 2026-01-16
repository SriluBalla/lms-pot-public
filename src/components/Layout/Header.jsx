import { supabase } from "@db/supabaseClient";
import "@styles/Perm/Header.css";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import ButtonNav from "../Button/ButtonNav";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [profileImgUrl, setProfileImgUrl] = useState(null);
  const [userRole, setUserRole] = useState("user");

  const menuRef = useRef();
  const profileRef = useRef();
  const navigate = useNavigate();

  // Fetch user and listen for auth state changes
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

  // Fetch profile image and user role
  useEffect(() => {
    if (!user) {
      setProfileImgUrl(null);
      return;
    }

    const fetchProfileData = async () => {
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("profile_img_url")
        .eq("id", user.id)
        .maybeSingle();

      if (!profileError) setProfileImgUrl(profileData?.profile_img_url || null);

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

  // Close dropdown on outside click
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

  const userLinks = [
    { label: "Profile", to: "/profile" },
    { label: "Member Profiles", to: "/member-profiles" },
    { label: "Approved Issues", to: "/approved-issues" },
    { label: "Approved Check Cases", to: "/approved-checkcases" },
  ];
  const courseLinks = [
    { label: "POT RoadMap", to: "/pot-roadmap" },
    { label: "Knowledge Paths", to: "/knowledge-paths" },
  ];
  const memberLinks = [
    { label: "Submit Issues", to: "/submit-issues" },
    { label: "Submit Check Cases", to: "/submit-checkcases" },
    { label: "My Issues", to: "/my-issues" },
    { label: "My Check Cases", to: "/my-checkcases" },
    { label: "Chapter Quizes", to: "/practice-chapter-quiz" },
    { label: "My Exam Links", to: "/my-exam-links" },
    { label: "My Exam Results", to: "/my-exams-results" },
    { label: "My Certificates", to: "/my-certificates" },
  ];
  
  // These links will show for everyone EXCEPT "user"
  const examLinks = [
    { label: "Final Exam", to: "/admin-final-exam" },
  ];

  const roleHierarchy = {
    user: [...userLinks, ...courseLinks],
    // Added examLinks to all these roles
    member: [...userLinks, ...memberLinks, ...examLinks],
    leader: [...userLinks, ...memberLinks, ...examLinks],
    admin: [...userLinks, ...memberLinks, ...examLinks],
    superadmin: [...userLinks, ...memberLinks, ...examLinks],
  };

  const navLinks = roleHierarchy[userRole] || userLinks;

  const placeholderImg = `${
    import.meta.env.BASE_URL
  }images/global/Profile-placeholder.png`;
  const logoImg = `${import.meta.env.BASE_URL}images/global/Logo.png`;

  return (
    <header className="header">
      <div className="navbar__container">
        <Link to="/" className="logo">
          <img src={logoImg} alt="Logo" />
        </Link>
        <Link to="/" className="logo-text" id="logoText">
          Product Owner in Test™
        </Link>
      </div>

      <nav ref={menuRef} className={`nav-menu ${menuOpen ? "active" : ""}`}>
        {user ? (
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
                <p className="role-tag">{userRole.toUpperCase()}</p>
                <ButtonNav id="signOut" label="Sign Out" action="signOut" />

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

                {["member", "leader", "admin", "superadmin"].includes(
                  userRole
                ) && (
                  <>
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

                    {/* NEW SECTION: Only shows for member+ */}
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
          <>
            {/* <ButtonNav id="signIn" label="Sign In" to="/signin" /> */}
            {/* <ButtonNav id="signUp" label="Sign Up" to="/register" /> */}
          </>
        )}
      </nav>
    </header>
  );
};

export default Header;