import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SSMultiApp() {
  const contrastPanels = [
    {
      title: "Isolated UI Screenshots (The Weak Practice)",
      colorClass: "rose",
      content: (
        <ul>
          <li>Captures only the terminal symptom in the end-user portal or consumer interface.</li>
          <li>Leaves upstream administrative settings, pricing rules, and flag toggles invisible.</li>
          <li>Omits intermediate message brokers, webhook logs, and asynchronous worker run histories.</li>
          <li>Forces engineering squads into speculative debate over whether the fault is UI, API, or DB.</li>
        </ul>
      ),
    },
    {
      title: "Multi-Application Systems Telemetry (The POT™ Standard)",
      colorClass: "teal",
      content: (
        <ul>
          <li>Presents the complete architectural flow across administrative, worker, data, and client tiers.</li>
          <li>Maintains unbroken entity provenance (order IDs, customer UUIDs, store keys) across all systems.</li>
          <li>Pairs UI breakdowns with exact SQL database snapshots and service integration event logs.</li>
          <li>Establishes immutable cross-stack evidence that pinpoints the exact point of system divergence.</li>
        </ul>
      ),
    },
  ];

  const architecturalSeamHeaders = [
    "System Tier / Seam",
    "Targeted Integration Failure",
    "Observable Technical Signals",
    "Diagnostic Triage Value",
  ];

  const architecturalSeamAccessors = ["tier", "failure", "signals", "value"];

  const architecturalSeamRows = [
    {
      tier: <strong>Admin / Configuration</strong>,
      failure: "Misconfigured business rules, invalid tax rates, stale feature flags, or incorrect endpoint URLs.",
      signals: "Saved rule inputs, tenant configuration panels, toggle states, and admin audit log entries.",
      value: "Proves upstream intent and eliminates speculation regarding baseline system configuration.",
    },
    {
      tier: <strong>Integration / Message Bus</strong>,
      failure: "Asynchronous worker crashes, message serialization drops, partial batch drops, or retry stalls.",
      signals: "Job run status, queue inspector metrics, dead-letter payloads, HTTP status codes, and error traces.",
      value: "Pinpoints pipeline breakdowns that occur between administrative save and database storage.",
    },
    {
      tier: <strong>Relational Database</strong>,
      failure: "Uncommitted writes, constraint failures, orphan foreign keys, or stale replica propagation lag.",
      signals: "Direct SQL query outputs, target entity primary keys, column values, and updated_at timestamps.",
      value: "Provides definitive empirical proof of ground-truth data persisted to disk.",
    },
    {
      tier: <strong>End-User Portal (UI)</strong>,
      failure: "Stale cache display, token claim desynchronization, client-side math errors, or unhandled null states.",
      signals: "Rendered interface canvas, DevTools Console exceptions, and Network response payloads.",
      value: "Exposes discrepancies where the client application diverges from verified database state.",
    },
  ];

  const caseStudyHeaders = [
    "Investigation Scenario",
    "Cross-Application Seam Chain",
    "Empirical Telemetry Captured",
    "Root-Cause Finding & Remediation",
  ];

  const caseStudyAccessors = ["scenario", "chain", "evidence", "outcome"];

  const caseStudyRows = [
    {
      scenario: <strong>Tax Calculation Mismatch</strong>,
      chain: "Admin Config → SQL Database → Checkout Portal",
      evidence:
        "Admin console displays regional tax set to 7%; SQL query on tax_rules confirms 7% for the active store_id and region_code; checkout UI renders 10% tax with identical session identifiers and timestamps visible.",
      outcome:
        "Frontend checkout client was serving rates from an uninvalidated regional cache partition upon cache miss; fixed edge cache invalidation hooks on rule publish.",
    },
    {
      scenario: <strong>Catalog SKU Eviction</strong>,
      chain: "Admin Catalog → Sync Worker → DB Inventory → Storefront UI",
      evidence:
        "Admin catalog setup contains 5 items; background sync job execution history logs a partial schema validation error on 2 SKUs; catalog_items DB table contains 5 rows; storefront UI renders only 3 items.",
      outcome:
        "ETL mapper silently dropped records containing null category strings; added schema validation guards, pipeline alerting, and automated failure retries.",
    },
    {
      scenario: <strong>Permission & Role Drift</strong>,
      chain: "Admin Management → Security Audit Log → DB user_roles → User Portal",
      evidence:
        "Admin console assigns Editor role; security audit stream logs the grant event; database user_roles confirms the role_id update; user portal maintains disabled read-only controls.",
      outcome:
        "User portal authorization layer evaluated a stale JWT claim cached in local storage; implemented immediate token invalidation on role changes and added a UI re-sync hook.",
    },
    {
      scenario: <strong>SSO Federation Loop</strong>,
      chain: "IdP Admin → OIDC Exchange Logs → Client App Modal",
      evidence:
        "IdP application registry displays an invalid redirect URI path; network trace captures an HTTP 400 invalid_grant nonce mismatch; client UI renders an unhandled generic login error with correlation ID.",
      outcome:
        "Corrected redirect URI formatting in IdP configuration; added automated correlation ID mapping to client error boundaries for immediate server log triage.",
    },
  ];

  const qaPairs = [
    {
      question: "What defines a multi-application defect in system testing?",
      answer:
        "A multi-application defect occurs whenever functional behavior or state transitions span two or more decoupled systems—such as an administrative back office, an asynchronous batch/message worker, a database ledger, and an end-user client. The primary indicator is an operational divergence between layers, such as correct administrative configuration and database state but corrupt client rendering.",
    },
    {
      question: "Why is the canonical order Admin → Integration/Logs → Database → UI strictly enforced?",
      answer:
        "This canonical chain mirrors how data and operational state flow through modern software architecture: administrative intent is configured, background workers or APIs transform and transport data, databases persist ground truth, and frontend viewports consume it. Presenting evidence in this sequential order exposes the first point of divergence and immediately isolates the responsible tier.",
    },
    {
      question: "When should a single annotated composite collage be chosen over a sequential image set?",
      answer:
        "A single annotated collage is ideal for linear, tightly coupled investigations spanning up to four application screens, allowing triage teams to view the entire system chain in one frame. When the workflow exceeds four screens, contains branching logic, or requires dense DevTools logs and SQL tables, switch to a chronologically numbered multi-file sequence to keep each asset legible at native resolution.",
    },
    {
      question: "How is provenance and entity integrity preserved across disparate applications?",
      answer:
        "Retain the browser URL bar, active route parameters, environment badges (DEV, QA, STAGING, PROD), and host system clocks across all captures. Crucially, ensure the exact same entity identifiers—such as order_id, user_uuid, or sku_number—are maintained and visible throughout every frame to prove causal continuity.",
    },
    {
      question: "How should sensitive production or tenant credentials be handled in multi-tier captures?",
      answer:
        "Adhere to strict data sanitization standards: mask customer PII, payment details, session tokens, and passwords with solid fill redactions. Never redact structural schema elements like database table names, SQL column headers, primary key relationships, or HTTP response status codes, as these are required for engineering reproduction.",
    },
    {
      question: "What is the primary root cause pattern revealed by multi-application evidence?",
      answer:
        "The most frequent pattern is asynchronous state propagation failure. This includes uninvalidated edge caches, partial batch drops in ETL workers, stale JWT token claims, or database replica lag. Multi-tier evidence definitively demonstrates whether state failed to transport, failed to persist, or merely failed to render.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="multi-app-issues-heading"
        heading="Multiple Application Screenshots: Cross-System Forensics"
        headingLevel="h2"
      />

      {/* 2. Narrative Anchor with Visual Asset */}
      <CourseContent
        id="multi-app-issues"
        dataTestId="course-content--multi-app-issues"
        ariaLabel="Multiple application screenshots overview"
        colorClass="lite-blue-r"
        imagePosition="right"
        imageSrc="images/lms/issue/screenshot/SS-Ap-Ap.png"
        imageAlt="Collage of multiple applications showing end-to-end issue flow"
      >
        <p>
          When a defect spans <strong>multiple applications</strong>—such as an Admin Console, an asynchronous background <strong>sync service / worker</strong>, a relational <strong>database</strong>, and an <strong>end-user client portal</strong>—capturing only the isolated UI symptom forces engineering squads into speculative debate.
        </p>

        <p>
          Documenting distributed system defects requires rendering the system-of-systems visible: proving the <strong>upstream configuration</strong> driving behavior, the <strong>state at rest</strong> in the database, intermediate <strong>integration and sync events</strong>, and the final <strong>client UI outcome</strong>.
        </p>

        <p>
          Structuring evidence across the full architectural chain accelerates triage, eliminates finger-pointing across specialized squads, and isolates the root cause directly to an administrative oversight, a message pipeline stall, a database constraint drop, or a client rendering defect.
        </p>

        <h3>Why it matters</h3>
        <ul>
          <li>
            <strong>Faster triage:</strong> Side-by-side evidence collapses the search space by exposing where data or system behavior diverges first.
          </li>
          <li>
            <strong>Root-cause isolation:</strong> Distinguishes configuration defects (admin layer), integration defects (sync job, API, queue), data persistence defects (DB constraints), and UI defects (rendering/logic) without speculation.
          </li>
          <li>
            <strong>Cross-team alignment:</strong> Product, QA, backend engineering, frontend squads, and DevOps collaborate around an identical, objective artifact, cutting down back-and-forth communication.
          </li>
          <li>
            <strong>Compliance &amp; audit:</strong> An end-to-end cross-system capture serves as defensible documentation when defects impact pricing algorithms, tax liabilities, security permissions, or regulated records.
          </li>
        </ul>
      </CourseContent>

      {/* 3. Mental Model / Contrast Panels */}
      <Columns
        id="multi-app-contrast"
        heading="Visual Evidence Paradigms: Isolated UI Captures vs. Multi-Application Forensics"
        headingLevel="h3"
        colorClass="lite-blue"
        columns={contrastPanels}
      />

      {/* 4. Multi-Tier Diagnostic Specification Matrix */}
      <Table
        id="table-multi-app-seams"
        heading="Architectural Seams & Diagnostic Telemetry"
        headingLevel="h3"
        colorClass="lite-blue-r"
        headers={architecturalSeamHeaders}
        accessors={architecturalSeamAccessors}
        rows={architecturalSeamRows}
      />

      {/* 5. Recommended Practices */}
      <CourseContent
        id="multi-app-best-practices"
        dataTestId="course-content--multi-app-best-practices"
        ariaLabel="Recommended practices for multi-application screenshots"
        colorClass="lite-blue"
        heading="Recommended Practices for Multi-Application Screenshots"
        headingLevel="h3"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Capture the Canonical Chain:</strong> Present evidence in natural system execution order: <strong>Admin Configuration → Integration / Middleware Logs → Database Query → End-User UI</strong>. If an ETL job, webhook, or message bus is involved, include the job detail, run history, or queue inspector.
          </li>
          <li>
            <strong>Preserve System Provenance:</strong> Retain the browser address bar, tab title, application name, and deployment environment tier (e.g., <code>staging</code> vs <code>prod</code>). Include host system clocks and timestamps to ground the flow in absolute time.
          </li>
          <li>
            <strong>Maintain Entity Continuity:</strong> Anchor the entire capture series to the identical entity identifier (e.g., <code>order_id</code>, <code>user_id</code>, <code>sku_number</code>). Show the same primary key across all administrative panels, database rows, and frontend cards.
          </li>
          <li>
            <strong>Make Architectural Relationships Legible:</strong> Add concise directional vectors and labels indicating the dependency chain (e.g., &ldquo;Config feeds nightly sync → updates price in DB → UI renders price&rdquo;).
          </li>
          <li>
            <strong>Interrogate State Transitions:</strong> If the issue requires time to propagate across worker jobs or replicas, capture distinct before/after states and note the sync schedule or manual trigger executed.
          </li>
          <li>
            <strong>Query Precise Database Records:</strong> In database captures, display the exact SQL statement, execution parameters, and returned table records. Redact raw credentials while preserving primary keys so engineering can replicate the query.
          </li>
          <li>
            <strong>Select Format Based on Complexity:</strong> Use a single annotated composite collage for short, linear flows (≤ 4 screens). For longer, branching, or high-density flows, switch to a chronologically numbered sequence of separate images.
          </li>
          <li>
            <strong>Enforce Visual Uniformity:</strong> Capture all application windows at standard 100% zoom, native display scaling, and consistent theme modes (light/dark) to prevent scaling shifts from distracting reviewers.
          </li>
          <li>
            <strong>Enforce Canonical File Naming:</strong> Name sequential assets chronologically by tier: <code>01-Admin-TaxConfig.png</code>, <code>02-ETL-JobHistory.png</code>, <code>03-DB-TaxRules.png</code>, <code>04-Checkout-CartUI.png</code>.
          </li>
        </ul>

        <Callout
          type="tip"
          title="Workflow Collage vs. Numbered Sequence"
          compact
          dataTestId="callout--multi-app-collage"
          listItems={[
            "If a composite collage begins to feel crowded or reduces text legibility below native scaling, transition immediately to a chronologically numbered multi-file sequence (01, 02, 03, 04).",
            "When displaying database tables and network payloads, blur sensitive customer PII but leave structural schema identifiers (table names, column headers, HTTP status codes) intact.",
          ]}
        />
      </CourseContent>

      {/* 6. Concrete Case Studies */}
        <Table
          id="table-multi-app-case-studies"
          heading="Examples & Mini Case Studies"
          headingLevel="h4"
          colorClass="purple-r"
          headers={caseStudyHeaders}
          accessors={caseStudyAccessors}
          rows={caseStudyRows}
        />

      {/* 7. Pitfalls and Operational Risks */}
      <CourseContent
        id="multi-app-pitfalls-section"
        dataTestId="course-content--multi-app-pitfalls"
        ariaLabel="Common pitfalls in multi-application evidence"
        heading="Operational Pitfalls to Avoid"
        headingLevel="h3"
        colorClass="lite-blue"
        imagePosition="left"
      >
        <ul>
          <li>
            <strong>Entity Identifier Disconnect:</strong> Switching test accounts, customer records, or order numbers between screens breaks the causal chain and invalidates the report.
          </li>
          <li>
            <strong>Omission of Intermediate Middleware Seams:</strong> Capturing only the upstream admin screen and terminal frontend failure while omitting message queues or database state leaves the exact failure point ambiguous.
          </li>
          <li>
            <strong>Unordered or Inverted Narrative Flow:</strong> Presenting screenshots out of sequential order forces reviewers to spend effort reconstructing causality rather than debugging.
          </li>
          <li>
            <strong>Mixed Display Scaling &amp; Themes:</strong> Fluctuating zoom levels, cropping boundaries, or alternating between dark and light themes across frames degrades readability.
          </li>
          <li>
            <strong>PII &amp; Credential Exposure:</strong> Leaving real customer email addresses, API bearer tokens, or database passwords visible in captures violates security governance.
          </li>
        </ul>

        <Callout
          type="warning"
          title="Common Pitfalls to Avoid"
          dataTestId="callout--multi-app-pitfalls"
          listItems={[
            "Unordered screenshots that obscure the causal execution flow.",
            "Missing labels and entity IDs, preventing engineers from correlating the same record across systems.",
            "Over-annotation or mixed zoom levels that hinder side-by-side comparison.",
            "Capturing only the failing client application and skipping upstream configuration and database evidence.",
          ]}
        />
      </CourseContent>

      {/* 8. Pre-Flight Verification Checklist */}
      <CourseContent
        id="multi-app-checklist-section"
        dataTestId="course-content--multi-app-checklist"
        ariaLabel="Pre-flight verification checklist for multi-application evidence"
        heading="Pre-Flight Verification Checklist"
        headingLevel="h3"
        colorClass="lite-blue-r"
        imagePosition="right"
      >
        <ul>
          <li>
            <strong>Cross-Stack Coverage:</strong> Admin configuration, middleware/job logs, database state, and client UI are all represented where applicable.
          </li>
          <li>
            <strong>Entity Continuity:</strong> The exact same primary key identifiers (e.g., <code>order_id</code>, <code>user_id</code>, <code>region_code</code>) are visible across all captures.
          </li>
          <li>
            <strong>Environmental Provenance:</strong> Browser URLs, deployment tier tags (DEV, QA, STAGING), and host system clocks are visible in each frame.
          </li>
          <li>
            <strong>Visual Uniformity:</strong> All captures adhere to native 100% zoom scaling, readable typography, and consistent theme formatting.
          </li>
          <li>
            <strong>Deterministic Sequence:</strong> Filenames and on-canvas numbers strictly follow the canonical chronological order (01, 02, 03, 04).
          </li>
          <li>
            <strong>Sanitization Standards:</strong> Customer PII, secrets, and auth tokens are masked with solid fills while preserving table schemas and JSON structures.
          </li>
        </ul>

        <Callout
          type="info"
          title="Quick Checklist"
          dataTestId="callout--multi-app-checklist"
          listItems={[
            "Admin, Integration/Logs, DB, and UI all represented?",
            "Same entity identifiers across shots (e.g., order_id, user_id)?",
            "URLs/env/timestamps visible where relevant?",
            "Consistent zoom and readable annotations?",
            "Sequence clear (numbers) or collage legible?",
          ]}
        />
      </CourseContent>

      {/* 9. Seeker-to-Expert Dialogue */}
      <PrsnUttar
        id="qa-multi-app"
        heading="Multi-Application Screenshots"
        headingLevel="h3"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(SSMultiApp);