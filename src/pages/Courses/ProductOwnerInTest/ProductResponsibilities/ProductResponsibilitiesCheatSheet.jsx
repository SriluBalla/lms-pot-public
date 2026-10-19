import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function ProductResponsibilitiesCheatSheet() {
  const summaryColumns = [
    {
      title: "Core Execution Mandates",
      colorClass: "teal",
      content: (
        <ul>
          <li><strong>Primary Calling:</strong> Majority of time spent actively testing and exploring the running product.</li>
          <li><strong>The Settled Threshold:</strong> Test working software, not project assumptions. Code must be deployed.</li>
          <li><strong>Check Case Standard:</strong> Author living blueprints with Type-First syntax and decoupled data wikis.</li>
        </ul>
      ),
    },
    {
      title: "Governance & Enablement",
      colorClass: "blue",
      content: (
        <ul>
          <li><strong>Full-Stack Demos:</strong> Transparent walkthroughs revealing what works, what fails, and how data persists.</li>
          <li><strong>Opportunities, Not Blame:</strong> Systemic contradictions and issues logged with full diagnostic payloads.</li>
          <li><strong>Architectural Delegation:</strong> Guiding the automation pyramid without becoming a QA manager.</li>
        </ul>
      ),
    },
  ];

  const executiveHeaders = [
    "Responsibility Domain",
    "Operational Standard Operating Procedure",
    "Organizational Failure Prevented",
  ];

  const executiveAccessors = ["domain", "sop", "failure"];

  const executiveRows = [
    {
      domain: "Whole-Product Testing",
      sop: "Dedicate majority of hours to hands-on exploration across UI, API, and DB tiers",
      failure: "Blindness to cross-service breakages caused by ticket-bound checking",
    },
    {
      domain: "Product Documentation",
      sop: "Maintain living Check Cases with Type-First syntax; decouple data into central wikis",
      failure: "Test documentation rot, lost institutional knowledge, and tribal silos",
    },
    {
      domain: "Issue Identification",
      sop: "Capture defects, gaps, and contradictions with complete HAR logs and SQL states",
      failure: "Adversarial developer friction, unrepeatable bugs, and shallow bug counts",
    },
    {
      domain: "Product Demonstration",
      sop: "Execute live Check Cases end-to-end, displaying UI actions and DB mutations simultaneously",
      failure: "Scripted happy-path theater hiding critical risks from decision-makers",
    },
    {
      domain: "Automation & Delegation",
      sop: "Recommend unit/integration checks to developers; delegate specialized runs to QAs/SDETs",
      failure: "Brittle end-to-end UI test bloat and senior testers becoming spreadsheet administrators",
    },
  ];

  const cheatSheetQa = [
    {
      question: "How does the POT balance writing unit checks versus delegating them to developers?",
      answer: "The POT evaluates risk and velocity. If a developer has already covered complex calculation logic with thorough unit checks, the POT reviews the coverage. If critical boundary logic is exposed without checks and time permits, the POT writes the unit or integration check directly or pairs with the developer to put it in place.",
    },
    {
      question: "What is the single most critical differentiator between a traditional QA tester and a POT at the product level?",
      answer: "A traditional QA tester verifies whether a piece of software meets the written Acceptance Criteria of an assigned sprint ticket. A Product Owner in Test takes ownership of the software as a complete, living system discovering how it actually works, documenting its operational blueprint, and proving its readiness through empirical demonstration.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#cheat-product-responsibilities"
        label="🖨 Print Product Responsibilities"
      />

      <article className="pcs-content" id="cheat-product-responsibilities">
        <Heading
          heading="Product Responsibilities: Cheat Sheet"
          headingLevel="h3"
          id="cheatsheet-heading"
        />

        <Callout type="tip" id="cheatsheet-summary">
          <strong>Practitioner Reference:</strong> The Product Owner in Test is an autonomous guardian of software truth. The POT does not live inside Jira tickets or serve as a bug hunter. The POT explores the running application across the full stack, authors living functional blueprints, and demonstrates operational reality to the organization.
        </Callout>

        <Columns
          id="cheat-summary-columns"
          heading="Product Ownership Core Tenets"
          headingLevel="h4"
          colorClass="lite-blue"
          columns={summaryColumns}
        />

        <Table
          id="cheat-reference-table"
          heading="Product-Level Operational Baseline"
          headingLevel="h4"
          colorClass="lite-blue-r"
          headers={executiveHeaders}
          accessors={executiveAccessors}
          rows={executiveRows}
        />

        <PrsnUttar
          id="prsn-cheat-review"
          heading="Product Responsibilities"
          headingLevel="h4"
          qaPairs={cheatSheetQa}
        />
      </article>
    </>
  );
}

export default memo(ProductResponsibilitiesCheatSheet);