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
            imageSrc={`images/lms/checkcase/kb/CCSteps.png`}
            imgAlt="Check Case action steps and navigation steps"
            colorClass="check-course"
          >
            <p>
              In the POT framework, we transform standard test cases into a Functional Blueprint by strictly separating "Navigation" (the setup noise) from "Actions" (the atomic heart of the test). Every step follows a "Type-First" nomenclature and must end with an integrated result (=&gt;) to establish a definitive cause-and-effect relationship. This technical hierarchy ensures that every check acts as a durable source of truth that verifies the 360° Product Truth across the UI, API, and Database layers.
            </p>
          </HeroSimple>
          <HeroSimple
            heading="Data in Check Cases"
            imageHref="#/check-case-data"
            dataTestId="check-case-data"
            imageSrc={`images/lms/checkcase/kb/CCData.png`}
            imgAlt="Data in Check Case"
            colorClass="check-course"
          >
            <p> Check Cases define the What by documenting functional logic and atomic actions, while Product Data Sheets define the How by centralizing complex operational setups. This modular approach protects checks from documentation rot and ensures every scenario is executable without tribal knowledge. Traditional prerequisites are a lazy "dead end" that waste hours on assumptions; high-quality checks replace them with active state construction.
            </p>
          </HeroSimple>

          <HeroSimple
            heading="Visual Evidence in Check Cases"
            imageHref="#/check-case-visual-evidence"
            dataTestId="check-case-visual-evidence"
            imageSrc={`images/lms/checkcase/kb/CCVisualEvidence.png`}
            imgAlt="Visual Evidence in Check Case"
            colorClass="check-course"
          >
            <p> 
              Visual Evidence is the POT framework's method for embedding proof directly into the Check Case. By integrating screenshots, API responses, and database snapshots, we create a multi-dimensional verification system that transcends traditional pass/fail metrics. This approach not only enhances clarity but also ensures that every functional claim is backed by tangible evidence, making the Check Case a robust and reliable source of truth for product behavior.
            </p>
          </HeroSimple>

        </div>
      </div>
    </Layout>
  );
};

export default CheckCaseKB;
