import HeroSimple from "@/components/Course/HeroSimple";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@/components/Course/Heading";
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
          title="Product Owner in Test Knowledge Block"
      heading="Product Owner in Test Knowledge Block"
      description="Browse available courses for Product Owner in Test"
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


          <HeroSimple
            heading="Quality Assurance vs Quality Control History"
            imageHref="#/check-case-qc-history"
            dataTestId="course-check-case-tc-vs-cc"
            imageSrc={`images/lms/checkcase/kb/QCvsQA.png`}
            imgAlt="Test Case vs Check Case"
            colorClass="check-course"
          >
            <p>
              Software quality practices have long been a "hand-me-down" from the manufacturing era.
              In manufacturing, a stable design is locked in before production, and a checklist is used to validate that the output matches the original blueprint.
              However, software is unique; it is developed only once and is constantly evolving.
            </p>

          </HeroSimple>

          <HeroSimple
            heading="Product Lifecycle"
            imageHref="#/check-case-product-life-cycle"
            dataTestId="check-case-product-life-cycle"
            imageSrc={`images/lms/checkcase/productlife/SPLC.png`}
            imgAlt="Software Product Life Cycle"
            colorClass="check-course"
          >
            <p> The Software Product Life Cycle (SPLC) represents the developmental journey of a product from its initial conceptualization through to its eventual retirement or migration. Regardless of the entry point, a Product Owner in Test (POT) must prioritize the acquisition of high-fidelity inputs—such as logic models, technical contracts, or production telemetry—to ensure they can proactively protect the system's "Golden Path" and maintain a shared understanding of success across the team. </p>
          </HeroSimple>

        </div>
      </div>
    </Layout>
  );
};

export default CheckCaseKB;
