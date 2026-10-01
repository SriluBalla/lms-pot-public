import HeroSimple from "@/components/Course/HeroSimple";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@/components/Course/Heading";
import { useNavigate } from "react-router-dom";
import "@styles/Course/Hero.css";

const IdentityAccessKB = () => {
  const navigate = useNavigate();

  const handleClick = (path, disabled) => {
    if (!disabled) {
      navigate(path);
    }
  };

  return (
    <Layout
      heading="Courses"
      description="Browse available courses"
      keywords={["courses", "learning", "online"]}
      image={`${import.meta.env.BASE_URL}images/auth/register-banner.png`}
    >
      <div
        className="body__outline"
        id="courses-identity-access"
        aria-label="Identity Access Management Courses"
        data-testid="courses-identity-access"
      >
        <div
          className="main-body"
          role="main"
          aria-labelledby="knowledge-paths"
        >
          <HeroHeading
            heading="Identity Access Management Knowledge Block"
            id="identity-access-heading"
            dataTestId="heading-identity-access"
          />


          <hr aria-hidden="true" />


          <HeroSimple
            imageSrc={`images/lms/access-identity/kb/AuthTitle.png`}
            imgAlt="Authentication"
            colorClass="auth-course"
            heading="Authentication"
            imageHref="#/auth-authentication"
            dataTestId="course-authentication"

          >
            <p>
              The system's ability to secure the front door by validating standard access credentials while vigorously rejecting unauthorized attempts. </p>

            <p>
              Beyond simple logins, this covers defensive mechanisms against brute-force attacks, handling of edge-case inputs like SQL injection, and the usability of password masking and recovery flows. </p>

            <p>
              We ensure that only the right keys turn the lock, while the system remains resilient against bad actors and clumsy fingers alike.
            </p>
          </HeroSimple>



          <hr aria-hidden="true" />

        </div>
      </div>
    </Layout>
  );
};

export default IdentityAccessKB;
