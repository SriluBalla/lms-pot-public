import { memo } from "react";
import Heading from "@components/Course/Heading";
import CourseContent from "@components/Course/CourseContent";
import Callout from "@components/Course/Callout";
import Columns from "@components/Course/Columns";
import Table from "@components/Course/Table";
import PrsnUttar from "@components/Course/PrsnUttar";

function ProductionDataSanctity() {
  const contrastColumns = [
    {
      title: "Lazy Practice: Raw Production Dumps",
      colorClass: "rose",
      content: (
        <ul>
          <li>Cloning production SQL databases directly into QA or DEV to get "realistic" test data.</li>
          <li>Exposing real customer credentials, social security numbers, and billing tokens to open lower tiers.</li>
          <li>Treating internal employee records as disposable company property without privacy scrubbing.</li>
          <li>Relying on manual promises from developers to avoid triggering live third-party notifications.</li>
        </ul>
      ),
    },
    {
      title: "POT Standard: Production Data Sanctity",
      colorClass: "teal",
      content: (
        <ul>
          <li>Customer production data is completely forbidden in lower environments without explicit customer request.</li>
          <li>Irreversible automated data scrubbers execute before any data backup crosses network boundaries.</li>
          <li>Employee records receive identical legal privacy scrubbing to external customer records.</li>
          <li>Deterministic seed scripts and synthetic factory fixtures generate repeatable testing states.</li>
        </ul>
      ),
    },
  ];

  const environmentTableHeaders = [
    "Environment Tier",
    "Permitted Data Source",
    "Scrubbing & Masking Standard",
    "POT Operational Authority",
  ];

  const environmentTableAccessors = ["tier", "source", "scrubbing", "authority"];

  const environmentTableRows = [
    {
      tier: "DEV / Local Sandbox",
      source: "Synthetic factories, mock JSON fixtures, local SQL scripts",
      scrubbing: "100% synthetic; zero production origin records permitted",
      authority: "Full schema alteration, record truncation, and local seeding",
    },
    {
      tier: "QA / Dedicated Test",
      source: "Scrubbed database clones or automated seed wikis",
      scrubbing: "Irreversible obfuscation of PII, salt/hash re-keying, email domain nullification",
      authority: "Direct SQL query execution, transaction inspection, and state reset",
    },
    {
      tier: "Staging / Demo",
      source: "Anonymized full-scale schema replica",
      scrubbing: "Automated ETL sanitization pipelines validated prior to deployment",
      authority: "Read-only database auditing and production release rehearsal verification",
    },
    {
      tier: "Production",
      source: "Live client database instances",
      scrubbing: "None; live operational client and enterprise records",
      authority: "Zero write manipulation; read verification only when explicitly authorized",
    },
  ];

  const qaPairs = [
    {
      question: "Why can an embedded Scrum QA tester rarely stop unscrubbed data copies, while a POT can enforce it?",
      answer: "Embedded testers are subordinate to sprint velocity and feature delivery metrics. Halting an environment sync because data is unscrubbed causes sprint delays that development managers reject. A POT operates with organizational independence, reporting on systemic integrity and legal risk directly to cross-product leadership."
    },
    {
      question: "Why must internal employee records receive the exact same scrubbing protocols as customer data?",
      answer: "Companies often operate under the false assumption that corporate ownership of employee equipment equals ownership of employee privacy. Storing real employee addresses, bank direct deposits, and payroll IDs in lower environments violates global privacy regulations and creates the exact same corporate liability as a customer data breach."
    },
    {
      question: "What is the concrete failure mechanism when staging environments use unscrubbed production email addresses?",
      answer: "Automated regression runs or staging email services process active workflows and dispatch real notifications, password reset links, or payment receipts to actual customers, causing customer panic, public relations fallout, and immediate loss of enterprise trust."
    },
    {
      question: "How does the POT balance the need for edge-case data with the ban on production dumps?",
      answer: "The POT constructs deterministic SQL seed scripts and shared data wikis. Real system anomalies are isolated to specific data conditions such as missing tax IDs or null character encodings which are recreated synthetically rather than importing whole unmasked databases."
    }
  ];

  return (
    <>
      <Heading
        id="production-data-sanctity"
        heading="Production Data Sanctity"
        headingLevel="h2"
      />

      <CourseContent
        id="data-sanctity-context"
        colorClass="lite-blue-r"
        imageSrc="images/lms/pot/org-responsiblities/Data-Sanctity.png"
        imagePosition="right"
        imageAlt="Sanitization boundary separating production databases from lower testing environments"
      >
        <p>
          The fastest shortcut in software testing is pulling a live production database snapshot into a lower environment. It bypasses the work of drafting test seeds and provides immediate volumetric scale. This shortcut represents one of the largest corporate liabilities in the technology industry. A single unmasked database leak from an insecure QA server can terminate a company.
        </p>
        <p>
          The Product Owner in Test establishes and enforces Production Data Sanctity across the entire engineering organization. Customer-sensitive data and employee records are strictly forbidden from lower environments. When production snapshots are required for scale or legacy discovery, automated, irreversible data scrubbing pipelines must execute before that data crosses the production boundary.
        </p>
      </CourseContent>

      <Columns
        id="data-sanctity-comparison"
        heading="Operating Standards: Data Handling"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastColumns}
      />

      <Callout type="danger">
        <strong>The Sanctity Mandate:</strong> Production data belongs to the customer, not the engineering team. Real customer data is never touched in testing unless the customer submits an explicit, documented operational request.
      </Callout>

      <Table
        id="data-sanctity-matrix"
        heading="Environment Data Governance Matrix"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={environmentTableHeaders}
        accessors={environmentTableAccessors}
        rows={environmentTableRows}
      />

      <PrsnUttar
        id="prsn-data-sanctity"
        heading="Inquiries: Production Data Sanctity"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ProductionDataSanctity);