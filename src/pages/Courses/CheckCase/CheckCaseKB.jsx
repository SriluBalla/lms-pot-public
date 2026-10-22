import HeroSimple from "@/components/Course/HeroSimple";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@/components/Course/Heading";
import Callout from "@components/Course/Callout";
import { useNavigate } from "react-router-dom";

const CheckCaseKB = () => {
  const navigate = useNavigate();

  const handleClick = (path, disabled) => {
    if (!disabled && path) {
      navigate(path);
    }
  };

  return (
    <Layout
      title="Check Case Design and Documentation | POT™ Academy"
      heading="Check Case Design and Documentation"
      description="Learn how to capture real, working software behavior through durable Check Cases, clean navigation breadcrumbs, decoupled test data, and undeniable visual proof."
      keywords={[
        "Check Cases",
        "Product Owner in Test",
        "Functional Blueprint",
        "Type-First Actions",
        "Decoupled Test Data",
        "Visual Evidence",
        "Software Integrity",
      ]}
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
            heading="📐 Check Case Design & Documentation"
            id="check-case-kb"
            dataTestId="heading-check-case-kb"
          />

          <Callout type="tip">
            <strong>The Ground Truth:</strong> We don't write check cases to stroke a requirement's ego. Requirements tell you what someone <em>wished</em> would happen; a Check Case documents what the software <em>actually does</em> when you run it. Stop checking boxes on sprint tickets and start authoring the living functional manual of your product.
          </Callout>

          {/* Module 1: Introducing the Check Case */}
          <HeroSimple
            heading="Introducing the Check Case"
            imageHref="/check-case-intro"
            dataTestId="course-check-case-tc-vs-cc"
            imageSrc="images/lms/checkcase/kb/CCIntro.png"
            imgAlt="Introducing the Check Case"
            colorClass="check-course"
            onClick={() => handleClick("/check-case-intro")}
          >
            <p>
              Traditional test cases are written from guesswork before code even exists, then left to rot the moment a sprint ends. A Check Case is born only after you touch working software, observe how it handles data, and see where the seams are. It isn’t a disposable ticket artifact it is the permanent, living blueprint of how your product operates.
            </p>
          </HeroSimple>

          {/* Module 2: Elements of a Check Case */}
          <HeroSimple
            heading="Elements of a Check Case"
            imageHref="/check-case-elements"
            dataTestId="check-case-elements"
            imageSrc="images/lms/checkcase/kb/CCElements.png"
            imgAlt="Elements of a Check Case"
            colorClass="check-course"
            onClick={() => handleClick("/check-case-elements")}
          >
            <p>
              A check case is not a messy to-do list or an internal sticky note. To stand the test of time, it rests on four solid pillars: a clean functional Address for a name, a natural Order of Execution where yesterday’s pass is today’s setup, bulleted Navigation paths, and atomic Actions. If an engineer has to ask you what a step means, your check failed before it even ran.
            </p>
          </HeroSimple>

          {/* Module 3: Check Case Steps */}
          <HeroSimple
            heading="Check Case Steps: Navigation vs. Action"
            imageHref="/check-case-steps"
            dataTestId="check-case-steps"
            imageSrc="images/lms/checkcase/kb/CCSteps.png"
            imgAlt="Check Case action steps and navigation steps"
            colorClass="check-course"
            onClick={() => handleClick("/check-case-steps")}
          >
            <p>
              Stop cluttering your tests by numbering every single menu click. We push setup noise into bulleted breadcrumbs so the executor can skim straight to the test point. Once there, we switch to strict Type-First actions paired directly with observable results. If a path breaks on the way, you are Blocked; if the action fails, the product is broken.
            </p>
          </HeroSimple>

          {/* Module 4: Data in Check Cases */}
          <HeroSimple
            heading="Data & Setup in Check Cases"
            imageHref="/check-case-data"
            dataTestId="check-case-data"
            imageSrc="images/lms/checkcase/kb/CCData.png"
            imgAlt="Data in Check Case"
            colorClass="check-course"
            onClick={() => handleClick("/check-case-data")}
          >
            <p>
              Binding test steps to static records turns execution into fragile guesswork the moment databases cycle or credentials rotate. Check Cases replace brittle values with criteria-driven SQL locators, autonomous state construction, and decoupled Product Data Sheets—ensuring functional verifications remain executable across any environment tier without maintenance rot.
            </p>
          </HeroSimple>

          {/* Module 5: Visual Evidence in Check Cases */}
          <HeroSimple
            heading="Visual Evidence: The Golden State Blueprint"
            imageHref="/check-case-visual-evidence"
            dataTestId="check-case-visual-evidence"
            imageSrc="images/lms/checkcase/kb/CCVisualEvidence.png"
            imgAlt="Visual Evidence in Check Case"
            colorClass="check-course"
            onClick={() => handleClick("/check-case-visual-evidence")}
          >
            <p>
              In bug reports, screenshots are evidence of a crime; in Check Cases, they are the architectural blueprints of the building. We don’t take snapshots just to make pages look pretty. We capture the Golden State clean DevTools 200 OKs, exact UI layouts, and database persistence rows that prove the frontend isn't masking a silent failure underneath.
            </p>
          </HeroSimple>
        </div>
      </div>
    </Layout>
  );
};

export default CheckCaseKB;