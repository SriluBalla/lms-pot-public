import CourseCard from "@components/LMS/CourseCard";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@hero/HeroHeading";
import HeroSimple from "@hero/HeroSimple";
import { useNavigate } from "react-router-dom";

// import "@styles/Course/Course.css"; 


const TechnicalIssueKB = () => {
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
            heading="Technical Issue - Knowledge Paths"
            id="technical-issue-heading"
            dataTestId="heading-technical-issue"
          />


          <hr aria-hidden="true" />


          <CourseCard
            heading="Test, Search, Report"
            path="/issue-test-search"
            dataTestId="course-test-search"
            imgAlt="Test search Report"
            imageSrc={`images/lms/issue/kb/SearchIssue.png`}
            colorClass="issue-course"
          >
            <p>This knowledge block demonstrates how to document software issues in a way that is clear, actionable, and reproducible.</p>

             <p> It explains how to gather evidence, structure findings, and tailor communication for the different stakeholders who rely on issue reports.</p>
          </CourseCard>

          <CourseCard
            heading="Elements of an Issue"
            path="/issue-technical-report"
            imageSrc={`images/lms/issue/elements/IssueParts.png`}
            dataTestId="course-elements-issue"
            colorClass="issue-course"
          >
            <p>An Issue has 3 Required elements and 3 Optional elements. Find out what they are</p>
          </CourseCard>

          <CourseCard
            heading="Screenshots"
            path="/issue-screen-shots"
            imageSrc={`images/lms/issue/screenshot/M-Best.png`}
            dataTestId="course-screenshots"
            colorClass="issue-course"
          >
            <p>What is the big deal, Just Print screen and post an image. May be hightlight the area of focus. <strong>Right?</strong> </p>
            <p><strong>Right!!</strong> But there is more. </p>
          </CourseCard>

          <CourseCard
            heading="Screenshots Advanced"
            path="/issue-screen-shots-advanced"
            imageSrc={`images/lms/issue/screenshot/SS-Annotated.png`}
            dataTestId="course-screenshots-advanced"
            colorClass="issue-course"
          >
            <p>There is an <strong>Advanced</strong> way to capture and present screenshots? </p>
            <p><strong>Yes, there is.</strong> Complex scenarios require complex screenshots. </p>
          </CourseCard>

          <CourseCard
            heading="Videos"
            path="/issue-videos"
            imageSrc={`images/lms/issue/video/Video-Intro.png`}
            dataTestId="course-videos"
            colorClass="issue-course"
          >
            <p>Video Evidence is inevitable especially when showing state changes.</p>
          </CourseCard>

          <CourseCard
            heading="Files and Logs"
            path="/issue-logs-files"
            imageSrc={`images/lms/issue/kb/LogsFiles.png`}
            dataTestId="course-files-logs"
            colorClass="issue-course"
          >
            <p>Files and Logs as evidence are seldome necessary. Find out what scenarios they may help with.</p>
          </CourseCard>

          <CourseCard
            heading="Data and Prerequisites"
            path="/issue-data-prereq"
            imageSrc={`images/lms/issue/prereq/Prerequisites.png`}
            dataTestId="course-data-prereq"
            colorClass="issue-course"
          >
            <p>Prerequisite Data or Data set up is necessary in some scenarios. </p>
          </CourseCard>

          <CourseCard
            heading="Re-Test and Report"
            path="/issue-retest-report"
            imageSrc={`images/lms/issue/kb/ReTest.png`}
            dataTestId="course-retest-report"
            colorClass="issue-course"
          >
            <p>You are assigned a ticket and you test it. What could go wrong?</p>
          </CourseCard>

          <CourseCard
            heading="Issue Life Cycle"
            path="/issue-life-cycle"
            imageSrc={`images/lms/issue/kb/IssueLifeCycle.png`}
            dataTestId="course-lifecycle"
            colorClass="issue-course"
          >
            <p>Issue Life cycle. Customize it per your product, project and people. </p>
          </CourseCard>

          <CourseCard
            heading="Software Issue Prioritization Guide"
            path="/issue-prioritization-guide"
            imageSrc={`images/lms/issue/kb/IssuePrioritization.png`}
            dataTestId="course-prioritization-guide"
            colorClass="issue-course"
          >
            <p>The most underserved part of the issue process is Prioritization. Learn how to prioritize issues effectively.</p>
          </CourseCard>

          <hr aria-hidden="true" />

        </div>
      </div>
    </Layout>
  );
};

export default TechnicalIssueKB;
