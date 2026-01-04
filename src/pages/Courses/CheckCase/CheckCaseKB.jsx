import HeroSimple from "@hero/HeroSimple";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@hero/HeroHeading";
import { useNavigate } from "react-router-dom";

const CheckCaseKB = () => {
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
            heading="📚 Check Case Design and Documentation"
            id="check-case-kb"
            dataTestId="heading-check-case-kb"
          />

          <hr aria-hidden="true" />

          <HeroSimple
            heading="Product Lifecycle"
            imageHref="#/check-case-product-life-cycle"
            dataTestId="check-case-product-life-cycle"
            imageSrc={`images/lms/issue/kb/SearchIssue.png`}
            imgAlt="Test search Report"
            colorClass="check-course"
          >
            <p> </p>
          </HeroSimple>

          <HeroSimple
            heading="Browser Console & JavaScript"
            imageHref="#/course-browser-console"
              dataTestId="course-browser-console"
            // imageSrc={`images/lms/issue/elements/IssueParts.png`}
            // imgAlt="Test search Report"
            colorClass="check-course"
          >
            <p> </p>
          </HeroSimple>

          <HeroSimple
            heading="CURL & API / Log Analysis & Debugging"
            imageHref="#/course-api-curl"
              dataTestId="course-api-curl"
            // imageSrc={`images/lms/issue/screenshot/M-Best.png`}
            // imgAlt="Test search Report"
            colorClass="check-course"
          >
            <p> </p>
          </HeroSimple>

          <hr aria-hidden="true" />

        </div>
      </div>
    </Layout>
  );
};

export default CheckCaseKB;
