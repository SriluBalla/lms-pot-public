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
      title="Product Owner in Test: Roles & Responsibilities | Academy"
      description="The operational blueprint for the Product Owner in Test (POT): organizational governance, full-stack exploration, living Check Cases, dual-track demos, and clear role boundaries."
      keywords={[
        "Product Owner in Test",
        "POT Roles and Responsibilities",
        "Introducing POT",
        "Production Data Sanctity",
        "Full-Stack 360 Testing",
        "Check Cases",
        "Bi-Directional Demo",
        "What a POT Is NOT",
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
            heading="Product Owner in Test: Roles & Responsibilities"
            id="product-owner-test-kb"
            dataTestId="heading-product-owner-test-kb"
          />

          <Callout type="tip">
            <strong>The Core Mission:</strong> A Product Owner in Test (POT) is an autonomous systems custodian dedicated to discovering, documenting, and demonstrating software truth. Operating parallel to sprint delivery squads, the POT focuses on the whole product as an integrated asset rather than ticking boxes on isolated Jira cards.
          </Callout>

          {/* Module 1: Introducing POT & The Independence Principle */}
          {/* <HeroSimple
            heading="Product Owner in Test"
            imageHref="/pot-intro"
            dataTestId="pot-introducing-pot"
            imageSrc="images/lms/pot/kb/POT_Intro.png"
            imgAlt="Introducing Product Owner in Test"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-intro")}
          >
            <p>
              Introducing Product Owner in Test. Explore the Rule of Independence (exactly one POT per product), why the POT operates outside sprint burndown quotas, and the Settled Threshold principle: testing begins only after working, integrated software is tangible and deployed.
            </p>
          </HeroSimple> */}

          {/* Module 4: Qualifications) */}

          <HeroSimple
            heading="Product Responsibilities"
            imageHref="/pot-product-responsibilities"
            dataTestId="pot-product-responsibilities"
            imageSrc="images/lms/pot/kb/POT_Explore.png"
            imgAlt="Product Owner in Test Product Responsibilities"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-product-responsibilities")}
          >
            <p>
              The primary mandate of the Product Owner in Test centers on whole-product exploration, moving beyond narrow ticket acceptance criteria. This chapter details hands-on 360° stack testing at the Settled Threshold, authoring living Check Cases and decoupled data wikis, reframing system contradictions as opportunities, conducting full-stack live walkthroughs, and guiding the test automation pyramid without becoming a QA manager.            </p>
          </HeroSimple>
          {/* Module 4: Qualifications) */}
          <HeroSimple
            heading="Organizational Responsibilities"
            imageHref="/pot-org-responsibilities"
            dataTestId="pot-org-responsibilities"
            imageSrc="images/lms/pot/kb/OrgResponsibilities.png"
            imgAlt="Product Owner in Test Organizational Responsibilities"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-org-responsibilities")}
          >
            <p>
              The Product Owner in Test establishes non-negotiable architectural standards across teams: enforcing absolute production data sanctity (zero raw customer PII in lower environments), standardizing recurring features, unifying environment tiers, and locking down release cadence and day-one MVP-1 utilities.
            </p>
          </HeroSimple>

          <HeroSimple
            heading="Test Tools Access Deliverables"
            imageHref="/pot-tools-access-deliverables"
            dataTestId="pot-tools-access-deliverables"
            imageSrc="images/lms/pot/kb/POT_Access.png"
            imgAlt="Product Owner in Test Tools Access Deliverables"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-tools-access-deliverables")}
          >
            <p>
              An autonomous product evaluator cannot inspect software strictly from the
              outside. Setting up for POT success demands securing
              lower-tier operational access upfront: a dedicated runtime environment,
              direct database read and write authority for state manipulation, source code
              visibility, an ecosystem service map, and an end-to-end walkthrough with
              product and engineering leadership. With foundational
              access established, the POT delivers living assets back to the organization:
              decoupled test data wikis, deterministic SQL seed scripts, durable Check
              Cases, and diagnostic full-stack issue telemetry.            </p>
          </HeroSimple>

          <HeroSimple
            heading="Qualifications"
            imageHref="/pot-qualifications"
            dataTestId="pot-qualifications"
            imageSrc="images/lms/pot/kb/POT_Demo.png"
            imgAlt="Product Owner in Test Qualifications"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-qualifications")}
          >
            <p>
              A Product Owner in Test requires a minimum of five years in QA or development. The role demands deep technical literacy across software architecture, code reading, and databases. A POT must run live system demos and author living Check Cases and data wikis.               </p>
          </HeroSimple>

          <HeroSimple
            heading="Not Responsibilities of Product Owner in Test"
            imageHref="/pot-not-pot-responsibilities"
            dataTestId="pot-not-pot-responsibilities"
            imageSrc="images/lms/pot/kb/POT_NotPot.png"
            imgAlt="Not Product Owner in Test Responsibilities"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-not-pot-responsibilities")}
          >
            <p>
              Clear boundaries preserve operational autonomy. A Product Owner in Test (POT)
              is neither an end-of-line bug hunter nor a Scrum ticket-checker. Finding issues is
              merely an inevitable byproduct of deep exploration, while story validation, release sign-offs,
              and overall quality remain shared engineering disciplines. Explore the 7 structural
              non-responsibilities that separate empirical software guardianship from traditional QA traps.
            </p>
          </HeroSimple>



        </div>
      </div>
    </Layout>
  );
};

export default POTKB;