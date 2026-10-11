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

          <Callout variant="tip">
            <strong>The Core Mission:</strong> A Product Owner in Test (POT) is an autonomous systems custodian dedicated to discovering, documenting, and demonstrating software truth. Operating parallel to sprint delivery squads, the POT focuses on the whole product as an integrated asset rather than ticking boxes on isolated Jira cards.
          </Callout>

          {/* Module 1: Introducing POT & The Independence Principle */}
          <HeroSimple
            heading="Introducing Product Owner in Test"
            imageHref="#/pot-intro"
            dataTestId="pot-introducing-pot"
            imageSrc="images/why/HappyPots_Blue.png"
            imgAlt="Introducing Product Owner in Test"
            colorClass="pot-course"
            onClick={() => handleNavigate("#/pot-intro")}
          >
            <p>
              Step into the operational reality of the Product Owner in Test. Explore the Rule of Independence (exactly one POT per product), why the POT operates outside sprint burndown quotas, and the Settled Threshold principle: testing begins only after working, integrated software is tangible and deployed.
            </p>
          </HeroSimple>

          {/* Module 2: Organizational-Level Responsibilities */}
          <HeroSimple
            heading="Organizational-Level Responsibilities"
            imageHref="#/course-pot-org-responsibilities"
            dataTestId="pot-org-responsibilities"
            imageSrc="images/chapter2/pot-ecosystem-boundary.png"
            imgAlt="Organizational Standards and Data Sanctity"
            colorClass="pot-course"
            onClick={() => handleNavigate("#/course-pot-org-responsibilities")}
          >
            <p>
              The POT sets foundational engineering standards across teams: enforcing absolute Production Data Sanctity (zero customer PII in lower tiers), standardizing common features (email formats, password rules, auth flows), establishing lower environment tiers, and locking down day-one MVP-1 testability hooks.
            </p>
          </HeroSimple>

          {/* Module 3: 360° Full-Stack Product Exploration */}
          <HeroSimple
            heading="Full-Stack Product Exploration"
            imageHref="/course-pot-fullstack-exploration"
            dataTestId="pot-fullstack-exploration"
            imageSrc="images/chapter2/pot-daily-rhythm.png"
            imgAlt="Full-Stack 360 Exploration"
            colorClass="pot-course"
            onClick={() => handleNavigate("/course-pot-fullstack-exploration")}
          >
            <p>
              Testing goes far beyond browser clicking. Master 360° software forensics across the UI presentation layer, network/API contracts, and direct database queries. Learn to uncover the insidious "Zombie Pass" where the frontend displays a green success alert while the backend drops the record.
            </p>
          </HeroSimple>

          {/* Module 4: Living Artifacts (Check Cases & Data Wikis) */}
          <HeroSimple
            heading="Check Cases & Reusable Data Architecture"
            imageHref="/course-pot-artifacts-data"
            dataTestId="pot-artifacts-data"
            imageSrc="images/why/HappyPots_Blue.png"
            imgAlt="Living Check Cases and SQL Wikis"
            colorClass="pot-course"
            onClick={() => handleNavigate("/course-pot-artifacts-data")}
          >
            <p>
              The primary deliverable of a POT is the living Check Case library—not a pile of disposable bug tickets. Learn to structure immutable, environment-agnostic blueprints using Type-First syntax, isolate breadcrumb navigation, and build centralized SQL seed wikis that decouple test data from test steps.
            </p>
          </HeroSimple>

          {/* Module 5: Demonstrating the Product & Advisory Release */}
          <HeroSimple
            heading="Product Demos & The Advisory Model"
            imageHref="/course-pot-demos-governance"
            dataTestId="pot-demos-governance"
            imageSrc="images/chapter2/pot-advisory-model.png"
            imgAlt="Bi-Directional Demos and Advisory Governance"
            colorClass="pot-course"
            onClick={() => handleNavigate("/course-pot-demos-governance")}
          >
            <p>
              Replace release gatekeeping with transparent software demonstration. Master the dual-track demo practice: deep technical data flows for engineers/architects, and live Check Case user journeys for product leadership. The POT illuminates empirical risk so the business makes informed Go/No-Go decisions.
            </p>
          </HeroSimple>

          {/* Module 6: The Boundaries (The 7 Non-Responsibilities) */}
          <HeroSimple
            heading="What a POT Is NOT: Boundaries & Delegation"
            imageHref="/course-pot-boundaries"
            dataTestId="pot-boundaries"
            imageSrc="images/why/bomb.png"
            imgAlt="The 7 Non-Responsibilities of a POT"
            colorClass="pot-course"
            onClick={() => handleNavigate("/course-pot-boundaries")}
          >
            <p>
              Protect the integrity of the role by understanding its explicit limits. Unpack the 7 non-responsibilities: not a bug hunter, not an acceptance criteria checker, not solely responsible for quality, not a release gatekeeper, not a domain expert, not the product decision maker, and not a people-managing QA manager.
            </p>
          </HeroSimple>
        </div>
      </div>
    </Layout>
  );
};

export default POTKB;