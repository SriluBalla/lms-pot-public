import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Columns from "@components/Course/Columns";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function IntroducingProductOwnerInTest() {
  return (
    <>
      <Heading
        heading="Introducing Product Owner in Test"
        headingLevel="h2"
        id="introducing-product-owner-in-test"
      />

      <CourseContent
        heading="Beyond the Ticket Boundary: The Product-Centric Shift"
        colorClass="lite-blue-r"
        id="beyond-ticket-boundary"
        imageSrc="images/chapter2/pot-ecosystem-boundary.png"
        imagePosition="right"
        imageAlt="The Product Owner in Test observing the entire system across UI, API, and database boundaries"
      >
        <p>
          The <b>Product Owner in Test (POT)</b> is an autonomous product evaluator dedicated to the structural integrity, functional consistency, and architectural truth of software. Rather than acting as a reactive inspector checking off tasks, the POT approaches the system as an enduring asset.
        </p>
        <p>
          Conventional software delivery traps quality professionals directly inside sprint delivery pods. In this setup, daily tasks are dictated by sprint velocity, burndown metrics, and the narrow Acceptance Criteria (AC) of isolated Jira tickets. Verifying Acceptance Criteria only confirms that a developer satisfied the literal text of a single story; it completely overlooks cross-service side effects, broken database constraints, and contradictory application states.
        </p>
        <p>
          The Product Owner in Test does not report to sprint feature quotas and does not operate as an in-sprint ticket-signer. While the business Product Owner steers market strategy, roadmap prioritization, and commercial scope, the POT independently investigates, documents, and demonstrates how the software actually executes across UI, APIs, and databases.
        </p>
      </CourseContent>

      <Callout variant="tip">
        <strong>The Rule of Independence:</strong> Exactly <b>One POT per Product</b>. The POT operates parallel to the engineering organization rather than reporting inside a sprint feature squad. This structural autonomy guarantees that quality evaluations remain objective, free from sprint delivery pressure, and completely unhurried by artificial burndown deadlines.
      </Callout>

      <Columns
        id="the-quality-triad"
        heading="The Quality Triad: Quality Assurance, SDET, and POT"
        headingLevel="h3"
        colorClass="course-color"
        notes="The POT operates on a distinct architectural plane: neither an in-sprint story verifier nor a test-runner scripter, but the custodian of end-to-end system truth."
        columns={[
          {
            title: "Product Owner in Test (POT)",
            colorClass: "green-c",
            items: [
              <strong>Operational Scope:</strong>,
              "Autonomous and parallel to engineering. Exactly One POT per Product.",
              <strong>Primary Focus:</strong>,
              "Full-stack product integrity across UI, APIs, and database tables at the Settled Threshold.",
              <strong>Artifacts & Output:</strong>,
              "Living Check Cases, Diagnostic Maps, sanitized test data guides, and dual-track system demos.",
              <strong>System Boundary:</strong>,
              "The entire integrated software product as an enduring, unified system of record.",
            ],
          },
          {
            title: "Quality Assurance (QA)",
            colorClass: "blue-c",
            items: [
              <strong>Operational Scope:</strong>,
              "Embedded directly inside a sprint delivery pod or Scrum squad.",
              <strong>Primary Focus:</strong>,
              "Tactical story verification, Acceptance Criteria check-offs, and edge-case probing inside active sprint cards.",
              <strong>Artifacts & Output:</strong>,
              "Jira ticket status transitions, burndown clearance, and sprint defect tickets.",
              <strong>System Boundary:</strong>,
              "Confined to the isolated story branch and feature card under immediate construction.",
            ],
          },
          {
            title: "SDET",
            colorClass: "blue-c",
            items: [
              <strong>Operational Scope:</strong>,
              "Shared engineering services, platform teams, or pipeline enablement squads.",
              <strong>Primary Focus:</strong>,
              "Automation infrastructure, Playwright frameworks, CI/CD runners, and execution telemetry.",
              <strong>Artifacts & Output:</strong>,
              "Automated test scripts, pipeline configurations, mock fixtures, and CI pass/fail reports.",
              <strong>System Boundary:</strong>,
              "Code-level test harnesses, programmatic mocks, and regression execution suites.",
            ],
          },

        ]}
      />

      <CourseContent
        heading="Full-Stack Exploration: Uncovering System Truth"
        headingLevel="h3"
        colorClass="lite-blue-r"
        id="full-stack-exploration"
      >
        <p>
          A Product Owner in Test does not limit testing to surface-level button clicking. Testing is human exploration and empirical discovery—answering the fundamental question: <em>&quot;How does the system actually work?&quot;</em>
        </p>
        <p>
          By maintaining read-only access to source code, direct database query permissions, and network monitoring tools, the POT exposes systemic flaws such as the &quot;Zombie Pass&quot;—where the user interface displays a green success confirmation, but the API network payload returns a masked failure or the database silently drops critical persistent records.
        </p>
      </CourseContent>

      <PrsnUttar
        heading="Introducing Product Owner in Test"
        id="prsn-introducing-pot"
        qaPairs={[
          {
            question: "Does the Product Owner in Test replace the business Product Owner (PO)?",
            answer:
              "No. The business Product Owner owns commercial vision, customer prioritization, feature roadmaps, and business trade-offs. The Product Owner in Test owns technical product truth: discovering how the software actually behaves in execution, verifying cross-system data integrity, identifying functional contradictions, and demonstrating product readiness.",
          },
          {
            question: "Why must a POT operate independently instead of being embedded in a Scrum squad?",
            answer:
              "When testers are embedded inside a squad, their performance is judged by whether the pod clears its two-week backlog. This creates immediate structural pressure to sign off on incomplete tickets. Operating parallel to engineering allows the POT to evaluate software objectively without sprint-velocity conflicts of interest.",
          },
          {
            question: "Why is the standard rule 'One POT per Product'?",
            answer:
              "Dividing one person across multiple products fragments attention and recreates blind spots. Conversely, assigning multiple POTs to a single product creates conflicting documentation. Exactly one dedicated POT ensures singular ownership, deep architectural understanding, and an uncompromised product map.",
          },
          {
            question: "What is the primary deliverable of a POT if not bug tickets?",
            answer:
              "The primary output of a POT is the living Check Case—an authoritative, permanent functional blueprint of product behavior. Bugs and issues are an inevitable byproduct of thorough exploration, not the ultimate goal.",
          },
        ]}
      />
    </>
  );
}

export default memo(IntroducingProductOwnerInTest);