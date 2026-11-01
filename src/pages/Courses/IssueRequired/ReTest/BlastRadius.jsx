import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function BlastRadiusDependencies() {
  const blastRadiusColumns = [
    {
      title: "Isolated Ticket Retesting (The Tunnel-Vision Trap)",
      colorClass: "red-c",
      itemsAs: "ul",
      marker: "dash",
      items: [
        "Verifies only the exact input field, button, or symptom described in the original bug report.",
        "Ignores upstream dependencies, downstream event consumers, and shared database entities.",
        "Assumes passing the happy path guarantees system integrity across adjacent modules.",
        "Logs regression bugs as conversational comments buried inside the original resolved ticket.",
        "Triggers 'The Blind Pass' where code changes quietly destabilize peripheral business workflows.",
      ],
    },
    {
      title: "POT Blast Radius Architecture (The Comprehensive Boundary Standard)",
      colorClass: "green-c",
      itemsAs: "ul",
      marker: "check",
      items: [
        "Maps the pull request diff across the full 360° stack: UI components, API contracts, and SQL state.",
        "Exercises upstream prerequisites, downstream consumers, and shared data entities systematically.",
        "Executes targeted Playwright automated regression checks across peripheral functional paths.",
        "Performs negative assertions to guarantee prohibited states, double submissions, or duplicate writes never occur.",
        "Files independent, cross-linked defect records for newly uncovered regressions to preserve audit hygiene.",
      ],
    },
  ];

  const blastRadiusMatrixHeaders = [
    "Dependency Vector",
    "Architectural Relationship",
    "High-Risk Ripple Failure Mode",
    "Mandatory POT Verification Action",
  ];

  const blastRadiusMatrixAccessors = [
    "vector",
    "relationship",
    "failureMode",
    "action",
  ];

  const blastRadiusMatrixRows = [
    {
      vector: "Upstream Dependencies",
      relationship: "Core services and data providers feeding inputs into the remediated module.",
      failureMode: "Altered input assumptions break upstream authentication, SSO tokens, or upstream gateway payloads.",
      action: "Verify login, credential refreshing, and upstream API gateways feeding the modified subsystem.",
    },
    {
      vector: "Downstream Consumers",
      relationship: "Modules, workers, and pipelines that consume outputs produced by the changed code.",
      failureMode: "Modified payload schemas or invalidated session claims cause downstream transaction crashes.",
      action: "Audit checkout processing, invoice PDF rendering, and analytics webhooks consuming the module's outputs.",
    },
    {
      vector: "Adjacent / Shared UI Components",
      relationship: "Independent screens reusing the modified input field, modal container, or stylesheet token.",
      failureMode: "Styling overrides or DOM mutations break layout geometry or keyboard accessibility in adjacent forms.",
      action: "Inspect search filters, category sorting dropdowns, and saved view modals across unrelated routes.",
    },
    {
      vector: "Shared Persistence & Schemas",
      relationship: "Multiple services executing reads and writes against the same relational tables.",
      failureMode: "Updated table triggers, missing foreign keys, or locked rows stall parallel service operations.",
      action: "Execute direct SQL SELECT statements on shared tables to confirm data integrity across tenant boundaries.",
    },
    {
      vector: "Asynchronous Brokers & Queues",
      failureMode: "Topic serialization changes drop downstream worker events without triggering HTTP errors.",
      relationship: "Kafka/RabbitMQ topics, dead-letter exchanges, and scheduled background workers.",
      action: "Inspect message queue consumer offsets and verify background jobs settle within target SLA windows.",
    },
  ];

  const qaPairs = [
    {
      question: "What is the blast radius of a software remediation?",
      answer:
        "The blast radius comprises the entire operational perimeter impacted by a code change. This includes upstream services supplying data, downstream consumers processing outputs, adjacent workflows reusing shared UI or database models, and background messaging queues.",
    },
    {
      question: "Why does retesting only the reported symptom fail to protect system stability?",
      answer:
        "Bugs rarely mutate code in complete isolation. Fixing an isolated calculation or session variable often alters contract payloads, database constraints, or event serialization, causing critical regressions to manifest in adjacent workflows while the primary fix passes cleanly.",
    },
    {
      question: "How should newly discovered regressions be documented during a retest?",
      answer:
        "Regressions must be logged as discrete, standalone defect tickets linked back to the original issue. Burying regressions as narrative comments inside the original ticket destroys traceability, obscures release metrics, and prevents distinct triage ownership.",
    },
    {
      question: "What is the distinction between testing upstream dependencies and downstream consumers?",
      answer:
        "Upstream verification evaluates features that feed prerequisites into the modified module (such as identity providers or token brokers). Downstream verification evaluates services that rely on the outputs of the modified code (such as order fulfillment or transactional email workers).",
    },
    {
      question: "How does the POT incorporate automation when evaluating blast radius?",
      answer:
        "Targeted Playwright regression suites are executed against peripheral routes touching the modified code. Automation swiftly validates deterministic regression checks across dozens of shared routes, freeing human exploration to challenge boundary states.",
    },
    {
      question: "What role do negative checks play in blast radius verification?",
      answer:
        "Negative checks verify that prohibited conditions remain impossible. For instance, asserting that coupon codes cannot be applied more than once, expired tokens cannot bypass authorization, or database transactions cannot execute duplicate insertions.",
    },
    {
      question: "How does inspecting git pull request diffs expose the blast radius?",
      answer:
        "Reviewing the PR diff highlights modified utility functions, touched database migration scripts, updated package dependencies, and shared UI components, showing exactly which peripheral modules share the modified code paths.",
    },
    {
      question: "How does the POT prevent 'The Blind Pass' across shared database tables?",
      answer:
        "By querying database tables directly using SQL to verify that records, timestamps, foreign keys, and audit logs persisted correctly, rather than relying on optimistic UI confirmation messages that conceal backend transaction failures.",
    },
    {
      question: "What immediate action is required when a fix breaks a downstream microservice?",
      answer:
        "Ticket certification is halted immediately. Telemetry from the downstream service (such as stack traces, HTTP status codes, and dead-letter payloads) is gathered, and the issue is triaged with engineering to determine contract revisions.",
    },
    {
      question: "Why are shared frontend component libraries high-risk blast radius vectors?",
      answer:
        "Modifying a shared UI component (such as a generic date picker, input mask, or modal layout) updates that component across every screen in the product. A change tuned for one form can silently alter payload structures or validation rules across dozens of unrelated pages.",
    },
  ];

  return (
    <>
      <Heading
        heading="Blast Radius & Dependencies"
        id="blast-radius-dependencies"
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/BlastRadius.png"
        imageAlt="Blast radius and dependency checks around a fix"
        heading="Blast Radius & Dependencies"
        colorClass="lite-blue-r"
        id="retest-blast-radius"
      >
        <p>
          Even when a code remediation demonstrates local stability, the
          surrounding architecture remains exposed to risk. Software systems
          rarely mutate in total isolation: updates ripple across{" "}
          <strong>upstream dependencies</strong> (foundational services feeding
          the fix), <strong>downstream consumers</strong> (workflows relying on
          its output), and <strong>adjacent functionality</strong> sharing
          common database models, API routes, or user interface components.
          This expanded operational perimeter is the <strong>blast radius</strong>.
        </p>

        <p>
          Verifying only that the primary symptom has resolved overlooks the
          exact seams where regressions typically materialize. An update to a
          search filter component, for instance, frequently impacts table
          sorting (shared DOM elements), pagination (shared database query
          parameters), and saved user views (reused serialization logic).
          Exercising these integration boundaries deliberately elevates
          retesting from transactional checking into comprehensive product
          governance.
        </p>

        <h4>Core Boundary Protocols:</h4>
        <ul>
          <li>
            <strong>Audit Upstream Dependencies:</strong> Validate the foundational
            services feeding prerequisites into the updated code, such as
            authentication layers, SSO handshakes, or token brokers.
          </li>
          <li>
            <strong>Validate Downstream Consumers:</strong> Verify workflows
            consuming outputs from the modified module, including user profiles,
            checkout funnels, and event-driven worker tasks.
          </li>
          <li>
            <strong>Exercise Adjacent Seams:</strong> Stress features sharing
            common database schemas, utility functions, or interface controls.
          </li>
          <li>
            <strong>Enforce Negative Invariants:</strong> Execute deterministic
            negative checks to confirm prohibited outcomes (such as double
            billing, duplicate record writes, or security bypasses) remain
            blocked.
          </li>
          <li>
            <strong>Deploy Targeted Automated Suites:</strong> Run focused
            Playwright check suites covering peripheral application paths to
            accelerate regression coverage.
          </li>
        </ul>

        <Callout type="tip" title="Surrounding Perimeter Verification">
          The majority of production regressions do not occur directly on the
          remediated line of code; they manifest along peripheral integration
          seams. Methodical blast-radius checks prevent regressions from
          escaping into production environments.
        </Callout>

        <Callout type="warning" title="Independent Defect Traceability">
          When secondary regressions are identified during verification, document
          them as distinct, cross-linked defect records. Burying regressions as
          comments inside the original ticket destroys audit traceability and
          compromises delivery metrics.
        </Callout>
      </CourseContent>

      <Columns
        heading="Blast Radius Verification Paradigms"
        id="blast-radius-verification-paradigms"
        colorClass="lite-blue"
        columns={blastRadiusColumns}
      />

      <Table
        heading="Blast Radius Dependency Matrix"
        id="blast-radius-dependency-matrix"
        colorClass="lite-blue-r"
        headers={blastRadiusMatrixHeaders}
        accessors={blastRadiusMatrixAccessors}
        rows={blastRadiusMatrixRows}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/SBlastRadius.png"
        imageAlt="Story about a login fix causing downstream checkout issues"
        heading="Story: The Login Ripple Effect"
        colorClass="story-course"
        id="story-blast-radius"
      >
        <p>
          A high-priority defect was logged against the customer authentication
          gateway: accounts could not authenticate following password resets.
          The backend engineering team patched the identity service, deployed
          the candidate build, and moved the ticket to{" "}
          <strong>Ready for Retest</strong>. The assigned verifier validated that
          re-authentication succeeded, closed the card as <strong>Fixed</strong>,
          and bypassed peripheral validation.
        </p>
        <p>
          Within days of production release, enterprise customer support
          escalated severe checkout failures: active shopping carts were being
          wiped clean whenever users logged in during checkout. System telemetry
          revealed that the authentication patch modified the session token
          renewal contract, silently dropping active session payloads consumed
          by the downstream checkout service.
        </p>

        <Callout type="warning" title="Downstream Blindspots">
          Verifying only the isolated fix without inspecting downstream
          consumers allows breaking contract changes to compromise revenue-critical
          transactions.
        </Callout>

        <Callout type="info" title="Operational Takeaway">
          Evaluating code changes requires validating upstream prerequisites,
          downstream consumers, and shared data contracts across the entire
          stack before granting sign-off.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Blast Radius & Dependencies"
        id="retest-blast-radius-qacontent"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(BlastRadiusDependencies);