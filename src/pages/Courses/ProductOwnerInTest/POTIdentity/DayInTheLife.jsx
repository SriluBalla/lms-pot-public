import CourseContent from "@components/Course/CourseContent";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function DayInTheLife() {
  return (
    <>
      <CourseContent
        heading="A Day in the Life: Embedded QA vs. Product Owner in Test"
        headingLevel="h2"
        colorClass="lite-blue-r"
        id="day-in-the-life-intro"
        imageSrc="images/chapter2/pot-daily-rhythm.png"
        imagePosition="right"
        imageAlt="Split view comparing an embedded QA attending sprint ceremonies with a Product Owner in Test conducting full-stack system exploration"
      >
        <p>
          The distinction between traditional Quality Assurance and a Product Owner in Test is not a superficial title rebranding. It is a fundamental operational divergence in daily rhythm, cognitive focus, and primary deliverables.
        </p>
        <p>
          Conventional software delivery forces the Quality Assistant into sprint ceremonies, story point estimations, and sprint burndown tracking. In this model, the tester operates as a downstream verifier of isolated Jira cards, testing fluid code churn before it has stabilized.
        </p>
        <p>
          Conversely, the Product Owner in Test operates at the Settled Threshold—the point where working, integrated software is tangible and deployed. Instead of babysitting Jira transitions, the POT engages in empirical discovery: auditing persistent database schemas, tracing network payloads across service boundaries, interrogating application logs, and establishing permanent functional blueprints.
        </p>
      </CourseContent>

      <Table
        heading="Operational Rhythm: Embedded QA vs. Product Owner in Test"
        headingLevel="h3"
        colorClass="blue"
        headers={[
          "Operational Dimension",
          "Embedded Quality Assistant (QA)",
          "Product Owner in Test (POT)",
        ]}
        accessors={["dimension", "qa", "pot"]}
        rows={[
          {
            dimension: "Morning Focus",
            qa: "Attends daily Scrum standup, asks developers for testable builds, moves Jira cards, and updates ticket statuses.",
            pot: "Inspects server error logs, reviews recent pull request merges, queries database tables, and verifies lower-environment integrity.",
          },
          {
            dimension: "Scope of Execution",
            qa: "Validates Acceptance Criteria on assigned Jira tickets within the active two-week sprint.",
            pot: "Conducts empirical exploration across end-to-end user workflows, shared microservices, and integrated third-party systems.",
          },
          {
            dimension: "Primary Artifact",
            qa: "Pass/Fail logs, bug reports filed against sprint cards, and disposable sprint test checklists.",
            pot: "Living Check Cases, reproducible SQL data seeds, Diagnostic Maps, and root-cause issue logs.",
          },
          {
            dimension: "Technical Depth",
            qa: "Relies primarily on compiled UI builds provided by developers; rarely accesses underlying source code or direct database tables.",
            pot: "Maintains read-only codebase access, inspects API payload contracts via cURL and DevTools, and audits database constraints directly.",
          },
          {
            dimension: "Handling of Blockers",
            qa: "Marks the card as 'Blocked' in Jira and waits for a developer or Scrum Master to unblock the environment.",
            pot: "Diagnoses network headers, inspects server traces, isolates the service breakdown, and logs a structured technical issue with forensic evidence.",
          },
          {
            dimension: "Milestone Deliverable",
            qa: "Clear the sprint backlog so the sprint burndown chart reaches zero before sprint review.",
            pot: "Leads technical and business product demos to illuminate system truth, Dark Spots, and empirical release readiness.",
          },
        ]}
      />

      <Callout variant="tip">
        <strong>The Artifact Divergence:</strong> In traditional testing, the primary deliverable is a bug report. In the POT model, bugs are an inevitable byproduct of exploration, not the purpose of testing. The primary deliverable of the POT is the <strong>Check Case</strong>—a permanent, living functional contract documenting how the running system actually executes.
      </Callout>

      <PrsnUttar
        heading="Inquiry & Realities: Operational Rhythm"
        id="prsn-day-in-the-life"
        qaPairs={[
          {
            question: "Why doesn't the POT attend daily sprint standups as a core participant?",
            answer:
              "Sprint standups are operational tactical syncs for the engineering delivery squad to coordinate active feature construction. Because the POT operates parallel to the engineering squad, spending hours inside daily sprint ceremonies consumes bandwidth that belongs to deep system exploration, cross-service data auditing, and architectural mapping.",
          },
          {
            question: "If finding bugs is not the primary measure of a POT, how is productivity evaluated?",
            answer:
              "A POT is measured by system discovery and documentation integrity: establishing verified Check Cases that eliminate functional Dark Spots, curating reusable SQL test data wikis, uncovering cross-service architectural contradictions, and demonstrating product readiness across UI, API, and DB layers.",
          },
          {
            question: "How does the POT avoid duplicating the work of an embedded Quality Assistant?",
            answer:
              "The division of responsibility is absolute. The Quality Assistant assists developers with local story-level checks and edge-case probing inside the active sprint branch. The POT steps in once software reaches the Settled Threshold—evaluating the integrated, deployed product across services to ensure holistic integrity and architectural truth.",
          },
        ]}
      />
    </>
  );
}

export default memo(DayInTheLife);