import CourseCard from "@components/LMS/CourseCard";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@hero/HeroHeading";
import { useNavigate } from "react-router-dom";

const TechnicalIssueKB = () => {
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
            heading="Technical Issue - Knowledge Paths"
            id="technical-issue-heading"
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

        </div>
      </div>
    </Layout>
  );
};

export default TechnicalIssueKB;
