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
      title="Certified Product Owner in Test (CPOT™)"
      description="Operational curriculum for seasoned SDETs and Software Developers (5+ years) transitioning into autonomous whole-product stewardship."
      keywords={[
        "Product Owner in Test",
        "CPOT Credential",
        "POT Roles and Responsibilities",
        "Production Data Sanctity",
        "Full-Stack 360 Testing",
        "Living Check Cases",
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
            heading="🎓 Certified Product Owner in Test (CPOT™)"
            id="product-owner-test-kb"
            dataTestId="heading-product-owner-test-kb"
          />

          <Callout type="tip">
            <strong>Built for Seasoned Engineers (SDETs &amp; Software Developers):</strong> This credential is engineered exclusively for practitioners with 5+ years of coding and software architecture experience—not surface-level manual QA or commercial Product Owners. Operating parallel to engineering pods, the POT acts as an autonomous systems custodian who discovers, documents, and demonstrates empirical software truth across the entire product.
          </Callout>

          {/* Top Gate: Qualifications & Technical Baseline */}
          <HeroSimple
            heading="Qualifications & Technical Baseline"
            imageHref="/pot-qualifications"
            dataTestId="pot-qualifications"
            imageSrc="images/lms/pot/kb/POT_Demo.png"
            imgAlt="Product Owner in Test Qualifications and Entry Bar"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-qualifications")}
          >
            <p>
              Without years of programming fundamentals and software architecture literacy, a candidate is not qualified for this role. While AI helps bridge unfamiliar languages, evaluating system blast radiuses requires deep engineering instincts—reading pull request diffs, inspecting API payloads, writing complex SQL queries, authoring Type-First Check Cases and data wikis, and leading live, unscripted system demos.
            </p>
          </HeroSimple>

          {/* Module 1: Introducing POT & The Independence Principle */}
          <HeroSimple
            heading="Product Owner in Test: Autonomy & The Settled Threshold"
            imageHref="/pot-intro"
            dataTestId="pot-introducing-pot"
            imageSrc="images/lms/pot/kb/POT_Intro.png"
            imgAlt="Introducing Product Owner in Test"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-intro")}
          >
            <p>
              Explore the Rule of Independence (exactly one POT per product), why operating outside sprint burndown quotas eliminates rubber-stamping pressure, and the Settled Threshold principle: empirical testing begins only after working, integrated software is tangible and deployed.
            </p>
          </HeroSimple>

          {/* Module 2: Product Responsibilities */}
          <HeroSimple
            heading="Product Responsibilities: 360° Exploration & Living Blueprints"
            imageHref="/pot-product-responsibilities"
            dataTestId="pot-product-responsibilities"
            imageSrc="images/lms/pot/kb/POT_Explore.png"
            imgAlt="Product Owner in Test Product Responsibilities"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-product-responsibilities")}
          >
            <p>
              Move beyond narrow ticket acceptance criteria into whole-product stewardship. This chapter covers hands-on 360° stack inspection (UI, network payloads, database state) at the Settled Threshold, authoring living Check Cases and decoupled SQL seed wikis, reframing system contradictions as structural improvements, and conducting bi-directional release walkthroughs.
            </p>
          </HeroSimple>

          {/* Module 3: Organizational Responsibilities */}
          <HeroSimple
            heading="Organizational Responsibilities: Enterprise Guardrails"
            imageHref="/pot-org-responsibilities"
            dataTestId="pot-org-responsibilities"
            imageSrc="images/lms/pot/kb/OrgResponsibilities.png"
            imgAlt="Product Owner in Test Organizational Responsibilities"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-org-responsibilities")}
          >
            <p>
              Establish non-negotiable architectural standards across engineering teams: enforcing absolute production data sanctity (zero raw customer or employee PII in lower environments), standardizing recurring authentication and validation patterns, unifying environment tiers, and locking down release cadences and day-one MVP-1 testability hooks.
            </p>
          </HeroSimple>

          {/* Module 4: Test Tools, Access & Deliverables */}
          <HeroSimple
            heading="Operational Access & Living Deliverables"
            imageHref="/pot-tools-access-deliverables"
            dataTestId="pot-tools-access-deliverables"
            imageSrc="images/lms/pot/kb/POT_Access.png"
            imgAlt="Product Owner in Test Tools Access Deliverables"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-tools-access-deliverables")}
          >
            <p>
              An autonomous systems custodian cannot inspect software strictly from the outside. Securing POT effectiveness demands upfront lower-tier operational authority: a dedicated runtime environment, direct database read/write access for state manipulation, source code visibility, an ecosystem service map, and an end-to-end architectural walkthrough. In return, the POT delivers durable assets back to the organization: decoupled test data wikis, deterministic SQL seed scripts, living Check Cases, and diagnostic full-stack telemetry.
            </p>
          </HeroSimple>

          {/* Module 5: Boundaries & Non-Responsibilities */}
          <HeroSimple
            heading="Role Boundaries: What a POT Is NOT"
            imageHref="/pot-not-pot-responsibilities"
            dataTestId="pot-not-pot-responsibilities"
            imageSrc="images/lms/pot/kb/POT_NotPot.png"
            imgAlt="Not Product Owner in Test Responsibilities"
            colorClass="pot-course"
            onClick={() => handleNavigate("/pot-not-pot-responsibilities")}
          >
            <p>
              Clear boundaries preserve operational independence. A Product Owner in Test (POT) is neither an end-of-line bug hunter nor a Scrum ticket-checker. Defect discovery is merely an inevitable byproduct of deep exploration, while story validation, release sign-off gatekeeping, HR people management, and overall quality remain shared engineering disciplines. Explore the 7 structural non-responsibilities that separate empirical software stewardship from traditional QA traps.
            </p>
          </HeroSimple>
        </div>
      </div>
    </Layout>
  );
};

export default POTKB;