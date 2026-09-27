import HeroSimple from "@/components/Course/HeroSimple";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@/components/Course/Heading";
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
          title="Technical Issue Knowledge Block"
      heading="Technical Issue Knowledge Block"
      description="Browse available courses for Technical Issues"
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


          <HeroSimple
            imageSrc={`images/lms/issue/kb/SearchIssue.png`}
            imgAlt="Test search Report"
            colorClass="issue-course"
            heading="Test, Search, Report"
            imageHref="#/issue-test-search"
            dataTestId="course-test-search"
            
          >
            <p>This knowledge block demonstrates how to document software issues in a way that is clear, actionable, and reproducible.</p>

             <p> It explains how to gather evidence, structure findings, and tailor communication for the different stakeholders who rely on issue reports.</p>
          </HeroSimple>

          <HeroSimple
            heading="Elements of an Issue"
            imageHref="#/issue-technical-report"
            imageSrc={`images/lms/issue/elements/IssueParts.png`}
            dataTestId="course-elements-issue"
            colorClass="issue-course"
          >
            <p>An Issue has 3 Required elements and 3 Optional elements. Find out what they are</p>
          </HeroSimple>

          <HeroSimple
            heading="Screenshots"
            imageHref="#/issue-screen-shots"
            imageSrc={`images/lms/issue/screenshot/M-Best.png`}
            dataTestId="course-screenshots"
            colorClass="issue-course"
          >
            <p>What is the big deal, Just Print screen and post an image. May be hightlight the area of focus. <strong>Right?</strong> </p>
            <p><strong>Right!!</strong> But there is more. </p>
          </HeroSimple>

          <HeroSimple
            heading="Screenshots Advanced"
            imageHref="#/issue-screen-shots-advanced"
            imageSrc={`images/lms/issue/screenshot/SS-Annotated.png`}
            dataTestId="course-screenshots-advanced"
            colorClass="issue-course"
          >
            <p>There is an <strong>Advanced</strong> way to capture and present screenshots? </p>
            <p><strong>Yes, there is.</strong> Complex scenarios require complex screenshots. </p>
          </HeroSimple>

          <HeroSimple
            heading="Videos"
            imageHref="#/issue-videos"
            imageSrc={`images/lms/issue/video/Video-Intro.png`}
            dataTestId="course-videos"
            colorClass="issue-course"
          >
            <p>Video Evidence is inevitable especially when showing state changes.</p>
          </HeroSimple>

          <HeroSimple
            heading="Files and Logs"
            imageHref="#/issue-logs-files"
            imageSrc={`images/lms/issue/kb/LogsFiles.png`}
            dataTestId="course-files-logs"
            colorClass="issue-course"
          >
            <p>Files and Logs as evidence are seldome necessary. Find out what scenarios they may help with.</p>
          </HeroSimple>

          <HeroSimple
            heading="Data and Prerequisites"
            imageHref="#/issue-data-prereq"
            imageSrc={`images/lms/issue/prereq/Prerequisites.png`}
            dataTestId="course-data-prereq"
            colorClass="issue-course"
          >
            <p>Prerequisite Data or Data set up is necessary in some scenarios. </p>
          </HeroSimple>

          <HeroSimple
            heading="Re-Test and Report"
            imageHref="#/issue-retest-report"
            imageSrc={`images/lms/issue/kb/ReTest.png`}
            dataTestId="course-retest-report"
            colorClass="issue-course"
          >
            <p>You are assigned a ticket and you test it. What could go wrong?</p>
          </HeroSimple>

          <HeroSimple
            heading="Issue Life Cycle"
            imageHref="#/issue-life-cycle"
            imageSrc={`images/lms/issue/kb/IssueLifeCycle.png`}
            dataTestId="course-lifecycle"
            colorClass="issue-course"
          >
            <p>Issue Life cycle. Customize it per your product, project and people. </p>
          </HeroSimple>

          <HeroSimple
            heading="Software Issue Prioritization Guide"
            imageHref="#/issue-prioritization-guide"
            imageSrc={`images/lms/issue/kb/IssuePrioritization.png`}
            dataTestId="course-prioritization-guide"
            colorClass="issue-course"
          >
            <p>The most underserved part of the issue process is Prioritization. Learn how to prioritize issues effectively.</p>
          </HeroSimple>

          <hr aria-hidden="true" />

        </div>
      </div>
    </Layout>
  );
};

export default TechnicalIssueKB;
