import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function OrgaResponsibilitiesCheatSheet() {
  const summaryColumns = [
    {
      title: "Core Mandates",
      colorClass: "teal",
      content: (
        <ul>
          <li><strong>Production Data Sanctity:</strong> Zero raw PII in lower tiers. Irreversible automated scrubbers on every clone.</li>
          <li><strong>Common Feature Standards:</strong> Universal patterns for emails, passwords, auth, and form inputs.</li>
          <li><strong>Strict Environment Parity:</strong> DEV, QA, STAGING, PROD with hard isolation and explicit boundaries.</li>
        </ul>
      ),
    },
    {
      title: "Governance Rules",
      colorClass: "blue",
      content: (
        <ul>
          <li><strong>Release Cadence:</strong> Strict code freezes, semantic versioning tags, and transparent scopes.</li>
          <li><strong>MVP-1 Infrastructure:</strong> Utility plumbing, databases, and CI/CD pipelines before UI feature sprints.</li>
          <li><strong>Systemic Integrity:</strong> Focus on organizational defect prevention over manual bug catching.</li>
        </ul>
      ),
    },
  ];

  const referenceHeaders = [
    "Responsibility Domain",
    "Operational Rule of Thumb",
    "Failure Mode Prevented",
  ];

  const referenceAccessors = ["domain", "rule", "failure"];

  const referenceRows = [
    {
      domain: "Production Data Sanctity",
      rule: "Never clone production databases without irreversible automated scrubbing scripts",
      failure: "Customer PII leaks, compliance breaches, and rogue email dispatches from staging",
    },
    {
      domain: "Common Features",
      rule: "Standardize email, password, and session handling into reusable cross-app patterns",
      failure: "Conflicting validation logic, duplicated codebases, and fractured user experiences",
    },
    {
      domain: "Lower Environments",
      rule: "Enforce uniform tier naming and hard isolation between DEV, QA, STAGE, and PROD",
      failure: "Staging database queries mutating production records; cross-team test collisions",
    },
    {
      domain: "Release Lifecycle",
      rule: "Lock in code freezes 48 hours prior to release; reset baseline if late code is merged",
      failure: "Untested midnight hotfixes causing emergency release rollbacks and service outages",
    },
    {
      domain: "MVP-1 Foundation",
      rule: "Require running databases, API specs, and CI/CD before accepting user stories",
      failure: "Rushed 'Winchester Mansion' architectures that collapse under production loads",
    },
  ];

  const cheatSheetQa = [
    {
      question: "What is the primary difference between a traditional QA manager and a POT operating at the organizational level?",
      answer: "A QA manager coordinates staffing, approves vacation, and tallies bug metrics across sprint teams. A POT acts as an autonomous guardian of software integrity, establishing non-negotiable architectural standards for data safety, environments, common features, and release governance across all products."
    },
    {
      question: "How does the POT justify halting a release due to an unscrubbed database clone?",
      answer: "The POT grounds the decision in corporate risk: a single breach of customer PII in lower environments can shut down an enterprise. Convenience is never an acceptable reason to bypass legal and security standards."
    }
  ];

  return (
    <>
      <PrintButton
        target="#cheat-organizational-responsibilities"
        label="🖨 Print Executive Reference Sheet"
      />

      <article className="pcs-content" id="cheat-organizational-responsibilities">
        <Heading
          heading="Organizational Responsibilities: Executive Reference Sheet"
          headingLevel="h3"
          id="cheatsheet-heading"
        />

        <Callout type="tip" id="cheatsheet-summary">
          <strong>Practitioner Rule:</strong> It is not enough for the Product Owner in Test to explore software and discover how it works. The POT's strategic focus is the prevention of predictable systemic defects by guiding the organization toward disciplined architectural choices.
        </Callout>

        <Columns
          id="cheat-summary-columns"
          heading="Executive Standard Summary"
          headingLevel="h4"
          colorClass="lite-blue"
          columns={summaryColumns}
        />

        <Table
          id="cheat-reference-table"
          heading="Organizational Operating Baseline"
          headingLevel="h4"
          colorClass="lite-blue-r"
          headers={referenceHeaders}
          accessors={referenceAccessors}
          rows={referenceRows}
        />

        <PrsnUttar
          id="prsn-cheat-review"
          heading="Capstone Inquiry Review"
          headingLevel="h4"
          qaPairs={cheatSheetQa}
        />
      </article>
    </>
  );
}

export default memo(OrgaResponsibilitiesCheatSheet);