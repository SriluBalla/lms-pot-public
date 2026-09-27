import HeroSimple from "@/components/Course/HeroSimple";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@/components/Course/Heading";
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
            <HeroSimple
              heading="Defining POT"
              imageHref="#/defining-pot"
              dataTestId="defining-pot"
            />
            <HeroSimple
              heading="Core Responsibilities"
              imageHref="#/core-responsibilities"
              dataTestId="core-responsibilities"
            />
            <HeroSimple
              heading="Scope, Skills, and Scaling"
              imageHref="#/scope-skills-scaling"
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
            <HeroSimple
              heading="SDLC"
              imageHref="#/other-topics-sdlc"
              dataTestId="course-other-topics-sdlc"
            />

            <HeroSimple
              heading="SDLC - Agile"
              imageHref="#/other-topics-sdlc-agile"
              dataTestId="course-other-topics-sdlc-agile"
            />
            <HeroSimple
              heading="Agile Disaster Stories"
              imageHref="#/other-topics-agile-disaster-stories"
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
            <HeroSimple
              heading="SDLC"
              imageHref="#/check-case-sdlc"
              dataTestId="course-check-case-sdlc"
            />

            <HeroSimple
              heading="SDLC - Agile"
              imageHref="#/check-case-sdlc-agile"
              dataTestId="course-check-case-sdlc-agile"
            />
            <HeroSimple
              heading="Agile Disaster Stories"
              imageHref="#/check-case-agile-disaster-stories"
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

            <HeroSimple
              heading="API Checking"
              imageHref="#/API-types"
              disabled
              dataTestId="course-api-checking"
            />
            <HeroSimple
              heading="Functional Testing"
              imageHref="#/functional-testing"
              disabled
              dataTestId="course-functional-testing"
            />
          </ul>

          <hr aria-hidden="true" />

        </div>
      </div>
    </Layout>
  );
};

export default POTCourses;
