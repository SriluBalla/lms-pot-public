import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function NotPotCheatSheet() {
  const summaryColumns = [
    {
      title: "What the POT Rejects",
      colorClass: "rose",
      content: (
        <ul>
          <li><strong>Not a Bug Finder:</strong> Defect discovery is an incidental byproduct, never a performance scorecard.</li>
          <li><strong>Not an AC Validator:</strong> Does not halt testing at narrow in-sprint user story checklists.</li>
          <li><strong>Not the Sole Quality Owner:</strong> Rejects being the end-of-line filter and delivery scapegoat.</li>
          <li><strong>Not the Product Decision Maker:</strong> Never steers commercial scope or signs off on feature viability.</li>
          <li><strong>Not a Release Gatekeeper:</strong> Holds zero deployment veto power and never signs release checklists.</li>
          <li><strong>Not a Domain Expert:</strong> Disregards domain lore to focus on runtime mechanics and engineering standards.</li>
          <li><strong>Not a QA Manager:</strong> Rejects administrative bureaucracy, timesheets, and resource herding.</li>
        </ul>
      ),
    },
    {
      title: "What the POT Delivers",
      colorClass: "teal",
      content: (
        <ul>
          <li><strong>Living Functional Blueprints:</strong> Authors durable, atomic Check Cases using Type-First syntax.</li>
          <li><strong>System-Wide Exploration:</strong> Evaluates running software across UI, API payloads, and SQL tables.</li>
          <li><strong>Shared Accountability:</strong> Treats product quality as a whole-team engineering discipline across the SDLC.</li>
          <li><strong>The Objective Mirror:</strong> Demonstrates empirical system reality so leadership makes informed scope calls.</li>
          <li><strong>Risk Advisory & Telemetry:</strong> Unveils live system behavior with full diagnostic trails prior to release.</li>
          <li><strong>Technical System Integrity:</strong> Evaluates code against known requirements, tech stacks, and architectures.</li>
          <li><strong>Peer-to-Peer Enablement:</strong> Recommends pyramid check layers and collaborates with sovereign module POTs.</li>
        </ul>
      ),
    },
  ];

  const boundaryHeaders = [
    "Boundary Dimension",
    "What It Is Not (The Legacy Trap)",
    "Where Accountability Truly Belongs",
    "The POT Operational Reality",
  ];

  const boundaryAccessors = ["boundary", "isNot", "belongsTo", "potReality"];

  const boundaryRows = [
    {
      boundary: "Defect Tallies",
      isNot: "Not a Bug Finder evaluated by daily defect quotas or Jira tallies.",
      belongsTo: "Bugs are an inevitable byproduct; delivery squads own code hygiene.",
      potReality: "Explores the full stack; defects surface naturally while building living Check Cases.",
    },
    {
      boundary: "Story Verification",
      isNot: "Not an Acceptance Criteria Checker confined to in-sprint ticket checklists.",
      belongsTo: "The active Scrum delivery pod validates story card completion.",
      potReality: "Uses AC purely as a baseline, then explores systemic data boundaries across the product.",
    },
    {
      boundary: "Total Product Health",
      isNot: "Not the single guarantor or downstream scapegoat for overall product quality.",
      belongsTo: "Whole-team discipline: Product, Architecture, Dev, DevOps, and SRE.",
      potReality: "Quality is not UI-deep; the POT illuminates runtime behavior across all layers.",
    },
    {
      boundary: "Scope & Direction",
      isNot: "Not the product decision maker dictating commercial roadmap or feature viability.",
      belongsTo: "Business Product Owner and engineering leaders own scope tradeoffs.",
      potReality: "Practices a hands-off approach during development, then holds up an objective mirror.",
    },
    {
      boundary: "Release Authority",
      isNot: "Not a release gatekeeper possessing ceremonial sign-offs or veto power.",
      belongsTo: "Collaborative go/no-go risk decision owned by Business PO and Tech Leads.",
      potReality: "Unveils system truth; if teams ship flawed builds, the onus rests on the decision-makers.",
    },
    {
      boundary: "Business Lore",
      isNot: "Not an industry domain specialist (e.g., certified clinician, tax actuary).",
      belongsTo: "Subject Matter Experts and business POs provide domain input data.",
      potReality: "Evaluates software against known requirements, the tech stack, and engineering standards.",
    },
    {
      boundary: "Organizational Tier",
      isNot: "Not a QA Manager dealing with timesheets, quotas, and resource herding.",
      belongsTo: "HR and administrative management hierarchies.",
      potReality: "Architectural triage: recommends testing layers and partners peer-to-peer with other POTs.",
    },
  ];

  const capstoneQA = [
    {
      question: "Why is defining what a POT does NOT do just as critical as defining their core duties?",
      answer:
        "Without strict non-responsibilities, organizations instinctively drag testers back into the assembly-line factory trap. Testers become end-of-line card checkers, bug hunters, and the convenient scapegoats for escaped production defects. Clear boundaries protect the independence required to evaluate software objectively.",
    },
    {
      question: "How does the POT avoid becoming defensive when a flawed feature reaches production?",
      answer:
        "By relying on verified Check Cases and diagnostic telemetry rather than ceremonial approvals. The POT never signs off on releases or claims to inspect quality into code after the fact. Unveiling system behavior across UI, API, and DB leaves an immutable audit trail proving that risks were fully disclosed before deployment.",
    },
    {
      question: "Why should a POT allow a delivery team to release half-baked features or evident bugs?",
      answer:
        "The POT is an advisor, not a business gatekeeper. One person cannot know every commercial pressure, funding deadline, or market urgency driving the business. Shielding teams from their own deployment calls reinforces reckless shortcuts; letting the team own the outcome forces collective accountability.",
    },
    {
      question: "What is the difference between an administrative QA manager and a POT delegating tasks?",
      answer:
        "A QA manager performs human-resource administration: managing timesheets, fighting over sprint deadlines, and enforcing arbitrary test-case quotas. A POT performs architectural triage: determining where unit, contract, or load checks belong and partnering with sovereign peer POTs without bureaucratic overhead.",
    },
    {
      question: "What is the single guiding mission that remains once these seven boundaries are established?",
      answer:
        "Operating as the autonomous guardian of software integrity: evaluating running software across the 360° stack at the Settled Threshold, authoring living Check Cases, and demonstrating unvarnished empirical truth to the entire organization.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#cheat-not-pot"
        label="🖨 Print Not Responsibilities Cheatsheet"
      />

      <article className="pcs-content" id="cheat-not-pot">
        <Heading
          heading="Not Responsibilities of a POT: Cheat Sheet"
          headingLevel="h2"
          id="cheatsheet-heading"
        />

        <Callout type="tip" id="cheatsheet-summary">
          <strong>The Operational Guardrail:</strong> The Product Owner in Test maintains autonomy and objectivity by rejecting broken legacy habits. The POT is not a reactive bug hunter, story-card checker, release gatekeeper, or administrative manager the POT is an autonomous explorer and custodian of living software blueprints.
        </Callout>

        <Columns
          id="cheat-boundaries-columns"
          heading="Core Posture: Rejection vs. Delivery"
          headingLevel="h3"
          colorClass="lite-blue"
          columns={summaryColumns}
        />

        <Table
          id="not-pot-matrix-table"
          heading="Summary Matrix: The Structural Non-Responsibilities"
          headingLevel="h3"
          colorClass="lite-blue-r"
          headers={boundaryHeaders}
          accessors={boundaryAccessors}
          rows={boundaryRows}
        />

        <Callout type="warning">
          <strong>The Autonomy Axiom:</strong> Quality cannot be inspected into software downstream, and software truth exists only in the running binary. The POT uncovers system reality across UI, API, and DB layers; business scope and release decisions belong to the delivery team.
        </Callout>

        <PrsnUttar
          heading="Not responsibility of POT"
          headingLevel="h3"
          qaPairs={capstoneQA}
        />
      </article>
    </>
  );
}

export default memo(NotPotCheatSheet);