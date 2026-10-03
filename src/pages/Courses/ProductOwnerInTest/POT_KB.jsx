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
      title="Product Owner in Test Knowledge Block | Product Owner in Test"
      description="Foundational courses and certifications for the Product Owner in Test (POT) paradigm—moving beyond legacy manufacturing QA toward total software integrity."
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
            heading="Product Owner in Test Role and Responsibilities"
            id="product-owner-test-kb"
            dataTestId="heading-product-owner-test-kb"
          />

          {/* Module 1: The Manufacturing Trap */}
          <HeroSimple
            heading="The Manufacturing Trap & The Broken QA Landscape"
            imageHref="#/pot-manufacturing-trap"
            dataTestId="pot-manufacturing-trap"
           imageSrc="images/lms/pot/SDLC-KB-MTrap.png"
            imgAlt="The Manufacturing Trap & The Broken QA Landscape"
            colorClass="pot-course"
            onClick={() => handleNavigate("/course-manufacturing-trap")}
          >
            <p>
              Examine how software engineering borrowed its delivery and inspection models from 19th-century physical factories and 1960s mainframe constraints. This module exposes why assembly-line Quality Control collapses when applied to mutating digital logic, unpacks the five systemic failures of legacy QA (The Ticket Trap, The Scapegoat Cycle, The Acceptance Criteria Fallacy, The Automation Delusion, and Documentation Debt), and breaks down how Waterfall, Scrum, SAFe, and CI/CD pipelines isolate testers and destroy ROI.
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

          <HeroSimple
            heading="POT Qualifications & Competency Matrix"
            imageHref="#/pot-qualifications"
            dataTestId="pot-qualifications"
            imageSrc="images/why/HappyPots_Blue.png"
            imgAlt="POT Qualifications & Competency Matrix"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-qualifications")}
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