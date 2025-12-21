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
      title="Courses"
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
              title="Defining POT"
              path="/defining-pot"
              dataTestId="defining-pot"
            />
            <CourseCard
              title="Core Responsibilities"
              path="/core-responsibilities"
              dataTestId="core-responsibilities"
            />
            <CourseCard
              title="Scope, Skills, and Scaling"
              path="/scope-skills-scaling"
              dataTestId="scope-skills-scaling"
            />
          </ul>

          <hr aria-hidden="true" />

          <HeroHeading
            heading="Technical Issue Reporting"
            headingLevel="h3"
            id="technical-issue-heading"
            align="left"
            dataTestId="heading-technical-issue"
          />
          <hr aria-hidden="true" />

          <ul
            className="course-list-horizontal"
            aria-labelledby="technical-issue-heading"
            data-testid="course-list-technical-issue"
          >
            <CourseCard
              title="Test, Search, Report"
              path="/issue-test-search"
              dataTestId="course-test-search"
            />
            <CourseCard
              title="Elements of an Issue"
              path="/issue-technical-report"
              dataTestId="course-elements-issue"
            />
            <CourseCard
              title="Screenshots"
              path="/issue-screen-shots"
              dataTestId="course-screenshots"
            />
            <CourseCard
              title="Screenshots Advanced"
              path="/issue-screen-shots-advanced"
              dataTestId="course-screenshots-advanced"
            />

            <CourseCard
              title="Videos"
              path="/issue-videos"
              dataTestId="course-videos"
            />
            <CourseCard
              title="Files and Logs"
              path="/issue-logs-files"
              dataTestId="course-files-logs"
            />
            <CourseCard
              title="Data and Prerequisites"
              path="/issue-data-prereq"
              dataTestId="course-data-prereq"
            />
            <CourseCard
              title="Re-Test and Report"
              path="/issue-retest-report"
              dataTestId="course-retest-report"
            />
            <CourseCard
              title="Issue Life Cycle"
              path="/issue-life-cycle"
              dataTestId="course-lifecycle"
            />
            <CourseCard
              title="Software Issue Prioritization Guide"
              path="/issue-prioritization-guide"
              dataTestId="course-prioritization-guide"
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
              title="SDLC"
              path="/other-topics-sdlc"
              dataTestId="course-other-topics-sdlc"
            />

            <CourseCard
              title="SDLC - Agile"
              path="/other-topics-sdlc-agile"
              dataTestId="course-other-topics-sdlc-agile"
            />
            <CourseCard
              title="Agile Disaster Stories"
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
              title="SDLC"
              path="/check-case-sdlc"
              dataTestId="course-check-case-sdlc"
            />

            <CourseCard
              title="SDLC - Agile"
              path="/check-case-sdlc-agile"
              dataTestId="course-check-case-sdlc-agile"
            />
            <CourseCard
              title="Agile Disaster Stories"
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
              title="API Checking"
              path="/API-types"
              disabled
              dataTestId="course-api-checking"
            />
            <CourseCard
              title="Functional Testing"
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
              title="SQL Queries"
              path="/course-sql-queries"
              dataTestId="course-sql-queries"
            />

            <CourseCard
              title="Browser Console & JavaScript"
              path="/course-browser-console"
              dataTestId="course-browser-console"
            />

            <CourseCard
              title="cURL & API / Log Analysis & Debugging"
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
