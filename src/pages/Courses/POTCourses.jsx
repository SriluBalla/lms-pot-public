import CourseCard from "@components/LMS/CourseCard";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@hero/HeroHeading";
import { useNavigate } from "react-router-dom";

const POTCourses = () => {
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
            heading="📘 Knowledge Paths"
            id="knowledge-paths"
            dataTestId="heading-knowledge-paths"
          />

          <HeroHeading
            heading="Product Owner in Test"
            headingLevel="h3"
            id="pot-heading"
            align="left"
            dataTestId="heading-pot"
          />
          <hr aria-hidden="true" />

          <ul
            className="course-list-horizontal"
            aria-labelledby="technical-issue-heading"
            data-testid="course-list-technical-issue"
          >
            <CourseCard
              heading="Defining POT"
              path="/defining-pot"
              dataTestId="defining-pot"
            />
            <CourseCard
              heading="Core Responsibilities"
              path="/core-responsibilities"
              dataTestId="core-responsibilities"
            />
            <CourseCard
              heading="Scope, Skills, and Scaling"
              path="/scope-skills-scaling"
              dataTestId="scope-skills-scaling"
            />
          </ul>

          <hr aria-hidden="true" />


          <HeroHeading
            heading="Other Topics"
            headingLevel="h3"
            id="other-topics-heading"
            align="left"
            dataTestId="heading-other-topics"
          />
          <hr aria-hidden="true" />

          <ul
            className="course-list-horizontal"
            aria-labelledby="other-topics-heading"
            data-testid="course-list-other-heading"
          >
            <CourseCard
              heading="SDLC"
              path="/other-topics-sdlc"
              dataTestId="course-other-topics-sdlc"
            />

            <CourseCard
              heading="SDLC - Agile"
              path="/other-topics-sdlc-agile"
              dataTestId="course-other-topics-sdlc-agile"
            />
            <CourseCard
              heading="Agile Disaster Stories"
              path="/other-topics-agile-disaster-stories"
              dataTestId="course-other-topics-agile-disaster-stories"
            />
          </ul>

          <hr aria-hidden="true" />

          <HeroHeading
            heading="Check Case Designing"
            headingLevel="h3"
            id="check-case-heading"
            align="left"
            dataTestId="heading-check-case"
          />
          <hr aria-hidden="true" />

          <ul
            className="course-list-horizontal"
            aria-labelledby="check-case-heading"
            data-testid="course-list-check-case"
          >
            <CourseCard
              heading="SDLC"
              path="/check-case-sdlc"
              dataTestId="course-check-case-sdlc"
            />

            <CourseCard
              heading="SDLC - Agile"
              path="/check-case-sdlc-agile"
              dataTestId="course-check-case-sdlc-agile"
            />
            <CourseCard
              heading="Agile Disaster Stories"
              path="/check-case-agile-disaster-stories"
              dataTestId="course-check-case-agile-disaster-stories"
            />
          </ul>
          <hr aria-hidden="true" />

          <HeroHeading
            heading="Testing"
            headingLevel="h3"
            id="functional-testing"
            align="left"
            dataTestId="functional-testing"
          />
          <hr aria-hidden="true" />

          <ul
            className="course-list-horizontal"
            aria-labelledby="functioinal-test-heading"
            data-testid="course-func-test-heading"
          >

            <CourseCard
              heading="API Checking"
              path="/API-types"
              disabled
              dataTestId="course-api-checking"
            />
            <CourseCard
              heading="Functional Testing"
              path="/functional-testing"
              disabled
              dataTestId="course-functional-testing"
            />
          </ul>

          <hr aria-hidden="true" />
          <HeroHeading
            heading="Helpers to Copy Paste to make your life easy"
            headingLevel="h3"
            id="sql-queries"
            align="left"
            dataTestId="sql-queries"
          />
          <hr aria-hidden="true" />

          <ul
            className="course-list-horizontal"
            aria-labelledby="sql-queriesheading"
            data-testid="course-sql-queries"
          >

            <CourseCard
              heading="SQL Queries"
              path="/course-sql-queries"
              dataTestId="course-sql-queries"
            />

            <CourseCard
              heading="Browser Console & JavaScript"
              path="/course-browser-console"
              dataTestId="course-browser-console"
            />

            <CourseCard
              heading="cURL & API / Log Analysis & Debugging"
              path="/course-api-curl"

              dataTestId="course-api-curl"
            />

          </ul>

          <hr aria-hidden="true" />

        </div>
      </div>
    </Layout>
  );
};

export default POTCourses;
