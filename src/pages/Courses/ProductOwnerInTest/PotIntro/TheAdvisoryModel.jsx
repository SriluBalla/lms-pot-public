import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function TheAdvisoryModel() {
  return (
    <>
      <CourseContent
        heading="Release Governance: The Advisory Model"
        headingLevel="h2"
        colorClass="lite-blue-r"
        id="advisory-model-intro"
        imageSrc="images/chapter2/pot-advisory-model.png"
        imagePosition="right"
        imageAlt="The Product Owner in Test conducting live system demonstrations for business and technical leaders"
      >
        <p>
          In traditional setups, QA is placed at the end of the release pipeline as an operational <b>gatekeeper</b>. This creates an adversarial bottleneck: developers push to deploy, business managers rush to meet target dates, and testers are forced to sign off under pressure. When an unpredicted defect hits production, the tester becomes the convenient scapegoat.
        </p>
        <p>
          The POT framework replaces this dynamic with an <b>Advisory Model</b>. Deploying software to production is a commercial risk decision owned jointly by business Product Owners and engineering leads. The POT does not block pipelines or issue unilateral vetos. Instead, the POT provides clear, empirical visibility into system health through live demonstrations and documented Check Cases.
        </p>
      </CourseContent>

      <CourseContent
        heading="The Dual-Track Release Demo"
        headingLevel="h3"
        colorClass="blue"
        id="dual-track-demo"
      >
        <p>
          Rather than circulating static spreadsheets or ticket burnup charts, the POT demonstrates live software prior to major releases through two distinct walkthroughs:
        </p>
        <ul>
          <li>
            <b>The Technical Walkthrough (Developers & Architects):</b> Demonstrating data flows, API payloads, error handling, and database updates to verify system consistency.
          </li>
          <li>
            <b>The Stakeholder Walkthrough (Product Owners & Executives):</b> Walking through end-to-end user journeys, executing living Check Cases, highlighting open defects, and confirming release readiness.
          </li>
        </ul>
      </CourseContent>

      <Table
        heading="Summary of Operational Boundaries: Traditional QA vs. POT"
        colorClass="lite-blue"
        headers={["Operational Dimension", "Traditional QA", "Product Owner in Test (POT)"]}
        accessors={["dimension", "qa", "pot"]}
        rows={[
          {
            dimension: "Release Role",
            qa: "Gatekeeper holding sign-off authority; blamed for production regressions.",
            pot: "Advises leadership using live demonstrations; business leaders own the release decision.",
          },
          {
            dimension: "Core Deliverable",
            qa: "Disposable test passes, burndown checkboxes, and defect tickets.",
            pot: "Living Check Cases, verified system data wikis, and dual-track live demos.",
          },
          {
            dimension: "Team Authority",
            qa: "Embedded inside a single squad, answering to two-week sprint deadlines.",
            pot: "Autonomous and aligned to the product; evaluates working, integrated software.",
          },
          {
            dimension: "View of Issues",
            qa: "Mistakes to log and assign to developers for sprint points.",
            pot: "Empirical findings that provide opportunities for architectural hardening.",
          },
        ]}
      />

      <Callout variant="tip">
        <strong>The Boundary Rule:</strong> A POT is not an Acceptance Criteria checker, not a bug hunter hitting quotas, not a release gatekeeper, and not a people-managing QA manager. The POT provides visibility into software reality so the business makes informed decisions.
      </Callout>

      <PrsnUttar
        heading="Inquiry & Reality: Release Governance"
        id="prsn-advisory-model"
        qaPairs={[
          {
            question: "Q: If the POT does not gatekeep releases, who makes the Go/No-Go call?",
            answer:
              "A: The business Product Owner and the Engineering Lead make the call. The POT demonstrates observable system behavior, executes Check Cases live, and surfaces known risks. The decision to accept those risks belongs to leadership.",
          },
          {
            question: "Q: What happens if leadership decides to ship with known issues?",
            answer:
              "A: The POT documents the exact behavior in the Check Case library and ensures leadership clearly understands the technical trade-offs. The business owns the release decision; the POT ensures that decision is never made blindly.",
          },
          {
            question: "Q: Why is holding release veto power a trap for testers?",
            answer:
              "A: Giving a testing role release veto power makes them a target for delivery blame. If dates slip, testing is seen as a bottleneck; if a bug ships, testing is blamed for missing it. Quality is a shared engineering outcome, not a stamp from an isolated gatekeeper.",
          },
        ]}
      />
    </>
  );
}

export default memo(TheAdvisoryModel);