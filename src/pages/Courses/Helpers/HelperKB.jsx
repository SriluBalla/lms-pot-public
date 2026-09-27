import HeroSimple from "@/components/Course/HeroSimple";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@/components/Course/Heading";
import { useNavigate } from "react-router-dom";

const HelperKB = () => {
  const navigate = useNavigate();

  const handleClick = (path, disabled) => {
    if (!disabled) {
      navigate(path);
    }
  };

  return (
    <Layout
          title="Helpers for Testing"
      heading="Testing Helpers"
      description="Browse available blocks for Testing Helpers"
      keywords={["courses", "learning", "online"]}
      image={`${import.meta.env.BASE_URL}images/auth/register-banner.png`}
    >
      <div
        className="body__outline"
        id="courses-home"
        aria-label="Courses Home"
        data-testid="courses-home"
      >
        <div
          className="main-body"
          role="main"
          aria-labelledby="knowledge-paths"
        >
          <HeroHeading
            heading="Copy Paste Helpers"
            id="copy-paste-helpers"
            dataTestId="heading-copy-paste-helpers"
          />


          <hr aria-hidden="true" />


          <HeroSimple
            heading="SQL Queries"
            imageHref="#/course-sql-queries"
            dataTestId="course-sql-queries"
            // imageSrc={`images/lms/issue/kb/SearchIssue.png`}
            // imgAlt="Test search Report"
            colorClass="helper-course"
          >
            <p> </p>
          </HeroSimple>

          <HeroSimple
            heading="Browser Console & JavaScript"
            imageHref="#/course-browser-console"
              dataTestId="course-browser-console"
            // imageSrc={`images/lms/issue/elements/IssueParts.png`}
            // imgAlt="Test search Report"
            colorClass="helper-course"
          >
            <p> </p>
          </HeroSimple>

          <HeroSimple
            heading="CURL & API / Log Analysis & Debugging"
            imageHref="#/course-api-curl"
              dataTestId="course-api-curl"
            // imageSrc={`images/lms/issue/screenshot/M-Best.png`}
            // imgAlt="Test search Report"
            colorClass="helper-course"
          >
            <p> </p>
          </HeroSimple>


          <hr aria-hidden="true" />

        </div>
      </div>
    </Layout>
  );
};

export default HelperKB;
