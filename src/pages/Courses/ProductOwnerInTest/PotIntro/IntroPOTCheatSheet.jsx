import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function IntroPOTCheatSheet() {
  const summaryColumns = [
    {
      title: "What the POT Rejects",
      colorClass: "red-c",
      content: (
        <ul>
          <li><strong>Not a Bug Finder:</strong> Rejects bug counts as an evaluation metric.</li>
          <li><strong>Not an AC Checker:</strong> Leaves ticket-level acceptance checks to the sprint squad.</li>
          <li><strong>Not the Sole Quality Owner:</strong> Rejects being the team&apos;s end-of-line scapegoat.</li>
          <li><strong>Not the Product Decision Maker:</strong> Leaves commercial priorities to the business PO.</li>
          <li><strong>Not a Release Gatekeeper:</strong> Avoids single-point-of-failure deployment approvals.</li>
          <li><strong>Not a Domain Specialist:</strong> Prioritizes system mechanics over business lore.</li>
          <li><strong>Not a QA Manager:</strong> Avoids administrative overhead and timesheet bureaucracy.</li>
        </ul>
      ),
    },
    {
      title: "What the POT Delivers",
      colorClass: "green-c",
      content: (
        <ul>
          <li><strong>Whole-Product Custody:</strong> Evaluates behavior across UI, API, and DB layers via Testing 360°.</li>
          <li><strong>Living Check Cases:</strong> Authors clear blueprints using Type-First syntax.</li>
          <li><strong>Data Sanctity Standards:</strong> Enforces PII scrubbing and reliable test data wikis.</li>
          <li><strong>The Settled Threshold:</strong> Evaluates software after integrated features are tangible.</li>
          <li><strong>Dual-Track Demonstrations:</strong> Shows live runtime behavior to technical and business leadership.</li>
          <li><strong>Targeted Test Delegation:</strong> Identifies and routes performance and security checks.</li>
          <li><strong>Structural Independence:</strong> Operates at an objective ratio of One POT per Product.</li>
        </ul>
      ),
    },
  ];

  const translationHeaders = [
    "Legacy QA Concept",
    "POT Operational Replacement",
    "Systemic Value Delivered",
  ];

  const translationAccessors = ["legacy", "pot", "value"];

  const translationRows = [
    {
      legacy: "Test Cases",
      pot: "Check Cases",
      value: "Living, environment-agnostic blueprints of product truth that anyone can execute.",
    },
    {
      legacy: "Bugs / Defects",
      pot: "Opportunities for Improvement",
      value: "Empirical learning signals that reveal architectural gaps without assigning blame.",
    },
    {
      legacy: "Automated Testing",
      pot: "Automated Checking",
      value: "Accurate recognition that tools execute deterministic checks while humans test.",
    },
    {
      legacy: "Mid-Sprint Testing",
      pot: "The Settled Threshold",
      value: "Prevents wasted effort by testing tangible, integrated software builds.",
    },
    {
      legacy: "Release Sign-off",
      pot: "Dual-Track Demonstration",
      value: "Replaces paperwork with live system truth, enabling informed team release calls.",
    },
  ];

  const capstoneQA = [
    {
      question: "Why is the Product Owner in Test framework essential for modern software delivery?",
      answer: "Modern software is complex and multi-layered. Treating testing as a sprint-level chore focused only on Jira tickets leaves architectures vulnerable. The POT provides dedicated, independent custody over whole-product integrity, authoring living blueprints and surfacing runtime truth before releases reach customers.",
    },
    {
      question: "How does the 'weighing the baby' rule protect team velocity?",
      answer: "It stops testers from chasing unstable code and filing bug tickets that developers are already fixing mid-sprint. Waiting until features are integrated allows developers to build without interruption, while the POT enters at the Settled Threshold to conduct thorough, reliable testing.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#cheat-intro-pot"
        label="🖨 Print Product Owner in Test Cheat Sheet"
      />

      <article className="pcs-content" id="cheat-intro-pot">
        <Heading
          heading="Product Owner in Test: Cheat Sheet"
          headingLevel="h2"
          id="cheatsheet-heading"
        />

        <Callout type="tip" id="cheatsheet-summary">
          <strong>The Operational Core:</strong> The Product Owner in Test is the independent custodian of software integrity. The POT conducts Testing 360° across UI, API, and DB layers at the Settled Threshold, authoring living Check Cases and demonstrating unvarnished empirical truth.
        </Callout>

        <Columns
          id="cheat-boundaries-columns"
          heading="Rejection vs. Delivery"
          headingLevel="h3"
          colorClass="lite-blue"
          columns={summaryColumns}
        />

        <Table
          id="terminology-translation-table"
          heading="Terminology Translation Matrix"
          headingLevel="h3"
          colorClass="lite-blue-r"
          headers={translationHeaders}
          accessors={translationAccessors}
          rows={translationRows}
        />

        <Callout type="warning">
          <strong>The Settled Threshold:</strong> You cannot weigh a baby until the baby is born. Testing begins when working, integrated software is tangible and deployed, not during mid-sprint code churn.
        </Callout>

        <PrsnUttar
          heading="Introduction of Product Owner in Test"
          headingLevel="h3"
          qaPairs={capstoneQA}
        />
      </article>
    </>
  );
}

export default memo(IntroPOTCheatSheet);