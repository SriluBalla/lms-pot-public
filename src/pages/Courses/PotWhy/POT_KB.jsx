import HeroSimple from "@/components/Course/HeroSimple";
import Layout from "@components/Layout/Layout";
import HeroHeading from "@/components/Course/Heading";
import Callout from "@components/Course/Callout";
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
      title="Part 1: The Breakdown — How Existing Models Failed Software Testing | Product Owner in Test"
      description="A forensic analysis of how manufacturing-era SDLCs, ticket silos, staffing ratio traps, and brittle automation dogma systematically broke software testing."
      keywords={[
        "Software Testing Failures",
        "Manufacturing Trap",
        "SDET Misuse",
        "Staffing Ratios",
        "Checking vs Testing",
        "Testing Frameworks",
        "Shift Left Trap",
        "Product Owner in Test",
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
            heading="Part 1: How Existing Options & Evolutions Failed Software Testing"
            id="product-owner-test-kb"
            dataTestId="heading-product-owner-test-kb"
          />

          <Callout variant="tip">
            <strong>The Core Premise:</strong> You cannot fix software quality by repeating the same sixty-year-old assembly-line mistakes. Before exploring the operational blueprint of a Product Owner in Test, we must dismantle the industry dogma that turned testing into a reactive bottleneck.
          </Callout>

          {/* Module 1: The Manufacturing History */}
          <HeroSimple
            heading="The Manufacturing History"
            imageHref="/course-manufacturing-history"
            dataTestId="pot-manufacturing-history"
            imageSrc="images/lms/pot/kb/KB-Manufacturing.png"
            imgAlt="The Manufacturing History"
            colorClass="pot-course"
            onClick={() => handleNavigate("/course-manufacturing-history")}
          >
            <p>
              Software delivery borrowed its playbooks directly from 19th-century industrial plants, civil engineering blueprints, and automotive assembly lines. This chapter traces the origins of Waterfall, Agile, SAFe, and CI/CD to expose why treating living digital logic like stamped steel systematically breaks software quality.
            </p>
          </HeroSimple>

          {/* Module 2: The Software Is Unique Every Time */}
          <HeroSimple
            heading="The Software Is Unique Every Time"
            imageHref="/course-software-unique"
            dataTestId="pot-software-unique"
            imageSrc="images/lms/pot/kb/KB-SoftwareUnique.png"
            imgAlt="The Software Is Unique Every Time"
            colorClass="pot-course"
            onClick={() => handleNavigate("/course-software-unique")}
          >
            <p>
              Software is never mass-produced; every build, configuration, and runtime environment represents continuous design and invention. We break down the economic divide between physical reproduction and software creation, expose the fallacy of interchangeable components, and establish why verification begins only after software settles.
            </p>
          </HeroSimple>

          {/* Module 3: Checking vs. Testing */}
          <HeroSimple
            heading="Checking vs. Testing"
            imageHref="/course-testing-vs-checking"
            dataTestId="pot-testing-vs-checking"
            imageSrc="images/lms/pot/kb/KB-CheckvsTest.png"
            imgAlt="Checking vs. Testing"
            colorClass="pot-course"
            onClick={() => handleNavigate("/course-testing-vs-checking")}
          >
            <p>
              Testing is human-centric empirical exploration, while checking is deterministic, algorithmic, and binary. This chapter deconstructs the difference between human discovery and machine assertion, exposes why ticket acceptance criteria mask system failure, and reframes unexpected behavior as structural insight.
            </p>
          </HeroSimple>

          {/* Module 4: Staffing Ratios & The SDET Trap */}
          <HeroSimple
            heading="Quality Assurance | Software Developer in Test"
            imageHref="/course-qa-sdet"
            dataTestId="pot-qa-sdet"
            imageSrc="images/lms/pot/kb/KB-QA-SDET.png"
            imgAlt="QA and SDET Staffing Traps"
            colorClass="pot-course"
            onClick={() => handleNavigate("/course-qa-sdet")}
          >
            <p>
              Examine why traditional QA and SDET staffing models struggle to protect modern software. We dismantle the arithmetic illusions of squad staffing ratios (the 1:8 lone failsafe and the 1:2 waiting room), the ticket conveyor trap that creates learned helplessness, and the misuse of SDET engineers as automated garbage collectors scripting fragile UI clickers.
            </p>
          </HeroSimple>

          {/* Module 5: Testing Frameworks (Shift-Left & TDD) */}
          <HeroSimple
            heading="Testing Frameworks"
            imageHref="/course-testing-frameworks"
            dataTestId="pot-testing-frameworks"
            imageSrc="images/lms/pot/kb/KB-TestFrameworks.png"
            imgAlt="Testing Frameworks: Shift-Left and TDD"
            colorClass="pot-course"
            onClick={() => handleNavigate("/course-testing-frameworks")}
          >
            <p>
              Tools only check binary rules; only humans can test software. This module cuts through the industry hype around Shift-Left and TDD to expose the real maintenance bill behind automated suites. Learn why banking on rigid, early specifications punishes code refactoring, and how to build pragmatic Playwright and Vitest component harnesses that assert system truth without becoming technical overhead.
            </p>
          </HeroSimple>
        </div>
      </div>
    </Layout>
  );
};

export default POTKB;