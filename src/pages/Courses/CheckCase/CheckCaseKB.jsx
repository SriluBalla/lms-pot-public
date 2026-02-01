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
      title="Check Case Knowledge Block"
      heading="Check Case Knowledge Block"
      description="Browse available courses for Check Case Design and Documentation."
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



          <HeroSimple
            heading="Introducing the Check Case"
            imageHref="#/check-case-intro"
            dataTestId="course-check-case-tc-vs-cc"
            imageSrc={`images/lms/checkcase/kb/CCIntro.png`}
            imgAlt="Introducing the Check Case"
            colorClass="check-course"
          >

            <p>
              To bridge the gap, the POT framework introduces the <strong> Check Case</strong> to capture the dynamic nature of software products.
            </p>
            <p>
              How do Check Cases differ from traditional Test Cases? While Test Cases are static and tied to fixed requirements, Check Cases are living documents that evolve with the product. They are created based on actual product behavior observed during exploratory testing, ensuring that documentation reflects reality rather than assumptions.
            </p>

          </HeroSimple>

          <HeroSimple
            heading="Elements of a Check Case"
            imageHref="#/check-case-elements"
            dataTestId="check-case-elements"
            imageSrc={`images/lms/checkcase/kb/CCElements.png`}
            imgAlt="Check Case Elements"
            colorClass="check-course"
          >
            <p> There is something deeper. A Check Case isn’t just a list of what to do; it is a Functional Contract of how a feature exists in reality. To be a true Check Case, it must be built with a specific architecture that transforms "testing" into "documented truth.
            </p>
          </HeroSimple>

          <HeroSimple
            heading="Check Case Steps"
            imageHref="#/check-case-steps"
            dataTestId="check-case-steps"
            imageSrc={`images/lms/checkcase/kb/CCCCStepsPrereq.png`}
            imgAlt="Check Case action steps and navigation steps"
            colorClass="check-course"
          >
            <p>
            </p>
          </HeroSimple>
          <HeroSimple
            heading="Check Case Prerequisites and Data"
            imageHref="#/check-case-prereq"
            dataTestId="check-case-prereq"
            imageSrc={`images/lms/checkcase/kb/CCPrereq.png`}
            imgAlt="Check Case Pre-Requisites and Data"
            colorClass="check-course"
          >
            <p> A Check case has 3 Required elements and 3 Optional elements. Find out what they are
            </p>
          </HeroSimple>

        </div>
      </div>
    </Layout>
  );
};

export default CheckCaseKB;
