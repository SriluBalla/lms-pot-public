import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";

function RoleBoundaries() {
  const boundaryColumns = [
    {
      title: "Delivery & Execution Boundaries",
      colorClass: "rose-c",
      content: (
        <ul>
          <li><strong>Not a Bug Finder:</strong> Bugs are an inevitable byproduct of Testing 360°, not the primary metric of success or role purpose.</li>
          <li><strong>Not an Acceptance Criteria Validator:</strong> Story-level AC checking belongs to developers and embedded Quality Assistants inside the sprint.</li>
          <li><strong>Not a Domain Expert:</strong> Deep business lore belongs to the business Product Owner; the POT focuses on software mechanics, data flow, and architecture.</li>
        </ul>
      ),
    },
    {
      title: "Governance & Governance Boundaries",
      colorClass: "teal-c",
      content: (
        <ul>
          <li><strong>Not the Sole Quality Owner:</strong> Quality is a whole-team engineering discipline across development, architecture, DevOps, and product management.</li>
          <li><strong>Not the Product Decision Maker:</strong> Roadmap tradeoffs, feature inclusions, and business priorities remain with the business Product Owner.</li>
          <li><strong>Not a Release Gatekeeper:</strong> The POT provides empirical evidence through live demos; Go/No-Go decisions are owned collectively.</li>
          <li><strong>Not a QA Manager:</strong> Technical delegation of specialized checks (e.g., load, security) involves zero administrative personnel management.</li>
        </ul>
      ),
    },
  ];

  const advisoryTableHeaders = [
    "Operational Dimension",
    "Traditional QA Gatekeeper",
    "Product Owner in Test (The Advisory Model)",
  ];

  const advisoryTableAccessors = ["dimension", "qa", "pot"];

  const advisoryTableRows = [
    {
      dimension: "Release Role",
      qa: "Holds ceremonial sign-off authority; blamed when regressions escape to production.",
      pot: "Advises leadership via live system demos; business leaders own the release decision.",
    },
    {
      dimension: "Core Deliverable",
      qa: "Disposable test passes, burndown checkboxes, and defect tickets.",
      pot: "Living Check Cases, verified system data wikis, and dual-track live demonstrations.",
    },
    {
      dimension: "Team Authority",
      qa: "Embedded inside a single squad, answering to two-week sprint burndown quotas.",
      pot: "Autonomous and aligned to the product; evaluates working, integrated software.",
    },
    {
      dimension: "View of Issues",
      qa: "Mistakes to log and assign to developers for sprint points.",
      pot: "Empirical findings that provide opportunities for architectural hardening.",
    },
  ];

  const qaPairs = [
    {
      question: "Why is release gatekeeping explicitly rejected in the POT model?",
      answer: "Gatekeeping sets up an adversarial bottleneck and creates a scapegoat. When a tester holds unilateral veto power, delivery teams offload quality responsibility to that person. Under the POT model, releasing software is a shared business risk decision owned collectively by leadership and informed by the POT's empirical demonstration.",
    },
    {
      question: "If finding bugs is not the POT's main job, what is?",
      answer: "The POT's primary deliverable is an authoritative functional blueprint of the application through living Check Cases. Bugs surface naturally during thorough system exploration, but the goal is illuminating how the software actually behaves across all layers.",
    },
    {
      question: "What takes place during the Dual-Track Release Demonstration?",
      answer: "The POT hosts two focused live walkthroughs: (1) A Technical Walkthrough for developers and architects, showing network payloads, error handling, and database commits; and (2) A Stakeholder Walkthrough for business leaders, demonstrating user journeys, newly authored Check Cases, and known risk profiles.",
    },
  ];

  return (
    <>
      <Heading
        id="role-boundaries-heading"
        heading="What a POT Is NOT"
        headingLevel="h2"
      />

      <CourseContent
        id="role-boundaries-narrative"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/not-pot/NotDecisionMaker.png"
        imagePosition="right"
        imageAlt="Clear role demarcation between POT and surrounding engineering disciplines"
      >
        <p>
          A role without clear boundaries quickly becomes an administrative dumping ground. Historically, QA professionals have been saddled with conflicting mandates: bug catchers, story rubber-stampers, release bottlenecks, and delivery scapegoats.
        </p>
        <p>
          To maintain technical objectivity and independence, the Product Owner in Test adheres to strict operational boundaries. Rejecting these legacy roles ensures the POT remains focused on software integrity and empirical system truth.
        </p>
      </CourseContent>

      <Columns
        id="seven-boundaries-columns"
        heading="The 7 Role Demarcations"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={boundaryColumns}
      />

      <CourseContent
        heading="The Dual-Track Release Demonstration"
        headingLevel="h3"
        colorClass="blue"
        id="dual-track-demo"
      >
        <p>
          Rather than circulating static spreadsheets or ticket burnup charts, the POT demonstrates live software prior to major releases through two distinct walkthroughs:
        </p>
        <ul>
          <li>
            <strong>The Technical Walkthrough (Developers & Architects):</strong> Demonstrating data flows, API payloads, error handling, and database updates to verify system consistency.
          </li>
          <li>
            <strong>The Stakeholder Walkthrough (Product Owners & Executives):</strong> Walking through end-to-end user journeys, executing living Check Cases, highlighting open defects, and confirming release readiness.
          </li>
        </ul>
      </CourseContent>

      <Table
        id="advisory-vs-gatekeeper-table"
        heading="Traditional Gatekeeper vs. POT Advisory Model"
        headingLevel="h3"
        colorClass="lite-blue"
        headers={advisoryTableHeaders}
        accessors={advisoryTableAccessors}
        rows={advisoryTableRows}
      />

      <Callout type="warning">
        <strong>The Rule of Independence:</strong> Exactly <strong>One POT per Product</strong>. The POT does not sit inside an individual development squad and does not report to sprint velocity metrics. Structural autonomy ensures software evaluations remain objective, factual, and grounded in working code.
      </Callout>

      <PrsnUttar
        id="prsn-role-boundaries"
        heading="What a POT Is NOT"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(RoleBoundaries);