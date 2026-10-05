import HeroSimple from "@/components/Course/HeroSimple";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@/components/Course/Heading";
import { useNavigate } from "react-router-dom";

const POTKB = () => {
  const navigate = useNavigate();

  const handleNavigate = (path, disabled = false) => {
    if (!disabled && path) {
      navigate(path);
    }
  };

  return (
    <Layout
      title="Product Owner in Test Knowledge Block"
      description="Foundational courses and certifications for the Product Owner in Test (POT) paradigmmoving beyond legacy manufacturing QA toward total software integrity."
      keywords={[
        "Product Owner in Test",
        "POT Knowledge Block",
        "Software Integrity",
        "Manufacturing Trap",
        "SDLC Traps",
        "POT Identity",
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
            heading="Product Owner in Test"
            id="product-owner-test-kb"
            dataTestId="heading-product-owner-test-kb"
          />

          {/* Module 1: The Manufacturing History */}
          <HeroSimple
            heading="The Manufacturing History"
            imageHref="#/pot-manufacturing-history"
            dataTestId="pot-manufacturing-history"
            imageSrc="images/lms/pot/kb/KB-Manufacturing.png"
            imgAlt="The Manufacturing History"
            colorClass="pot-course"
            onClick={() => handleNavigate("/course-manufacturing-history")}
          >
            <p>
              Software delivery borrowed its playbooks directly from 19th-century
              industrial plants, civil engineering blueprints, and automotive assembly lines.
              This chapter traces the historical origins of Waterfall, Agile, SAFe, and CI/CD
              to expose why treating living digital logic like stamped steel systematically breaks
              software quality.
            </p>
          </HeroSimple>

          <HeroSimple
            heading="The Software Is Unique Every Time"
            imageHref="#/pot-software-unique"
            dataTestId="pot-software-unique"
            imageSrc="images/lms/pot/kb/KB-SoftwareUnique.png"
            imgAlt="The Software Is Unique Every Time"
            colorClass="pot-course"
            onClick={() => handleNavigate("/course-software-unique")}
          >
            <p>
              Software is never mass-produced; every build, configuration, and runtime environment represents 100% continuous design and invention.
              This chapter breaks down the economic divide between manufacturing reproduction and software creation, exposes the fallacy of interchangeable components,
              and establishes why true verification begins only after the system settles into working, tangible reality.
            </p>
          </HeroSimple>

          <HeroSimple
            heading="Checking vs. Testing"
            imageHref="#/pot-testing-vs-checking"
            dataTestId="pot-testing-vs-checking"
            imageSrc="images/lms/pot/kb/KB-CheckvsTest.png"
            imgAlt="Checking vs. Testing"
            colorClass="pot-course"
            onClick={() => handleNavigate("/course-testing-vs-checking")}
          >
            <p>
              Testing is human-centric empirical exploration, while checking is deterministic, algorithmic, and binary. This chapter deconstructs the difference between human exploration and machine assertion, exposes why requirements compliance masks system failure, and reframes bugs as opportunities for structural improvement.
            </p>
          </HeroSimple>

          {/* Module 2: The POT Identity */}
          <HeroSimple
            heading="Introducing Product Owner in Test"
            imageHref="#/pot-introduction"
            dataTestId="pot-introduction"
            imageSrc="images/why/HappyPots_Blue.png"
            imgAlt="Introducing Product Owner in Test"
            colorClass="pot-course"
            onClick={() => handleNavigate("/course-pot-introduction")}
          >
            <p>
              Establish the operational definition, organizational autonomy, and core responsibilities of the Product Owner in Test. Learn why the fundamental rule is "One POT per Product," compare daily routines between embedded story checkers and an autonomous POT, explore the 360° software stack (UI, Network/API, Database persistence, and Code repos), and understand why the POT acts as an objective release advisor rather than a gatekeeping bottleneck.
            </p>
          </HeroSimple>

        </div>
      </div>
    </Layout>
  );
};

export default POTKB;