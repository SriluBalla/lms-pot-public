import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function FixScope() {
  const scopeColumns = [
    {
      title: "Isolated Ticket Checking (The Narrow Trap)",
      colorClass: "red-c",
      itemsAs: "ul",
      marker: "dash",
      items: [
        "Inspects only the isolated UI symptom described in the original bug report.",
        "Ignores pull request diffs, database migrations, and shared service dependencies.",
        "Treats developer commit messages at face value without validating downstream contracts.",
        "Fails to verify legacy records against newly applied schema validations or backfill scripts.",
        "Triggers 'The Blind Pass' by marking tickets fixed while adjacent workflows quietly regress.",
      ],
    },
    {
      title: "POT Architectural Scope Audit (The 360° Standard)",
      colorClass: "green-c",
      itemsAs: "ul",
      marker: "check",
      items: [
        "Analyzes the pull request diff to map touched files, methods, database tables, and routes.",
        "Establishes strict boundaries: in-scope verification targets versus out-of-scope adjacent paths.",
        "Audits ripple zones across the full 360° stack: UI presentation, API contracts, and SQL state.",
        "Tests data parity across both freshly created records and pre-existing legacy rows.",
        "Documents permanent regression assertions into the living Check Case catalog.",
      ],
    },
  ];

  const scopeMatrixHeaders = [
    "Code Change Layer",
    "Observable Modification",
    "High-Risk Ripple Zones",
    "Mandatory POT Audit Action",
  ];

  const scopeMatrixAccessors = [
    "layer",
    "modification",
    "rippleZones",
    "auditAction",
  ];

  const scopeMatrixRows = [
    {
      layer: "Shared Calculation Logic",
      modification: "Discount math, currency conversion, or pricing helper functions.",
      rippleZones: "Checkout total, tax calculations, invoice PDFs, ledger exports, refund calculations.",
      auditAction: "Verify financial calculations across UI, API JSON, and database decimal columns.",
    },
    {
      layer: "Database Schema Migration",
      modification: "Added column constraints, new foreign keys, or column type alterations.",
      rippleZones: "Historical record hydration, legacy API consumers, background sync workers.",
      auditAction: "Execute SQL queries against pre-existing legacy records before running fresh writes.",
    },
    {
      layer: "Asynchronous Job / Event Bus",
      modification: "Message payload schema updates or worker queue delay timing.",
      rippleZones: "Downstream notification triggers, email delivery services, event subscriber tables.",
      auditAction: "Inspect event queue telemetry and background job logs for unhandled serialization drops.",
    },
    {
      layer: "Authentication / Session Tokens",
      modification: "JWT payload claims, cookie security flags, or expiry renewal intervals.",
      rippleZones: "Concurrent active sessions, refresh token rotations, role-based endpoint permissions.",
      auditAction: "Verify multi-tab session handling, back-button caching, and API 401/403 contract enforcement.",
    },
    {
      layer: "UI Component Refactor",
      modification: "Extracting a shared form input or rewriting a styled button container.",
      rippleZones: "Form submission payloads, responsive viewport layouts, accessibility (a11y) focus states.",
      auditAction: "Inspect browser network payloads to confirm DOM changes did not mutate outbound payloads.",
    },
  ];

  const qaPairs = [
    {
      question: "What does confirming fix scope mean in practice?",
      answer:
        "Confirming fix scope means deconstructing developer pull requests, commit diffs, and architectural dependencies to map the exact technical perimeter of a code change. It defines what must behave differently, which adjacent systems are exposed to ripple effects, and which boundaries must remain unchanged.",
    },
    {
      question: "Why is scope confirmation critical before executing a retest?",
      answer:
        "Without scope confirmation, verification drifts into two costly failure modes: testing too narrowly (verifying only the reported symptom while letting side-effect regressions escape) or testing too broadly (spending hours executing unrelated checks without clear risk priorities).",
    },
    {
      question: "What artifacts must be audited to establish fix boundaries?",
      answer:
        "The pull request git diff, modified database migration scripts, API contract specifications, developer commentary, and release branch manifests. Relying strictly on the Jira ticket description provides an incomplete picture of software changes.",
    },
    {
      question: "How does scope definition guard against silent regressions?",
      answer:
        "Defining explicit 'unchanged zones' establishes a deterministic boundary for secondary validation. When practitioners know which shared libraries or database tables were touched, they can target regression checks directly at shared integration seams.",
    },
    {
      question: "Why must database migrations be verified against both new and legacy data?",
      answer:
        "New form submissions follow updated validation rules, but pre-existing database records often contain null values, outdated schemas, or legacy enum strings. If migration scripts fail to sanitize or backfill historical rows, runtime errors occur when existing accounts access the feature.",
    },
    {
      question: "How should a practitioner handle a fix that touches a shared utility service?",
      answer:
        "When a shared service changes, the scope expands beyond the originating module. A dependency audit is performed to identify all consuming routes and endpoints, requiring targeted exploratory checks across every module dependent on that shared logic.",
    },
    {
      question: "What belongs in the retest notes to document scope compliance?",
      answer:
        "The git commit hash, verified pull request diff links, explicit lists of verified ripple zones, legacy and newly seeded record IDs, API status codes, and confirmation that adjacent workflows remained structurally intact.",
    },
    {
      question: "How does the POT prevent 'The Blind Pass' during scope verification?",
      answer:
        "The Blind Pass is prevented by inspecting all three runtime tiers: the UI presentation layer, the HTTP network request/response payloads, and the underlying database tables. A green UI confirmation is never accepted without verifying data persistence on disk.",
    },
    {
      question: "What immediate action is taken when developer notes state 'Only changed one line'?",
      answer:
        "The pull request diff is inspected directly. A single modified line in a core configuration, database schema, or calculation helper can alter runtime behavior across the entire application ecosystem.",
    },
    {
      question: "How are out-of-scope defects handled when discovered during a retest?",
      answer:
        "If a discrepancy is uncovered outside the established fix perimeter, it is evaluated for severity. If it does not block the primary remediation path, it is documented as a distinct, standalone issue with full 360° telemetry rather than derailing the current retest certification.",
    },
  ];

  return (
    <>
      <Heading heading="Confirm Fix Scope" id="confirm-fix-scope-root" />

      <CourseContent
        imageSrc="images/lms/issue/retest/ConfirmScope.png"
        imageAlt="Confirming scope of a fix before retesting"
        colorClass="lite-blue-r"
        id="confirm-fix-scope"
      >
        <p>
          Before beginning any retest, verification pauses to establish the{" "}
          <strong>exact architectural scope</strong> of the remediation. Scope
          confirmation requires translating developer notes, pull request diffs,
          and commit histories into an explicit technical perimeter. This analysis
          establishes the verification compass: identifying modified runtime
          logic, isolating exposed ripple areas, and defining systems that must
          remain unchanged.
        </p>

        <p>
          A defect remediation in a checkout calculation does not simply adjust
          a display total; it cascades into discount applications, tax modules,
          invoice generation, and financial ledger persistence. Remediations
          involving <strong>database migrations or schema changes</strong>{" "}
          demand validation across both freshly generated records and existing
          legacy data to ensure cross-version stability.
        </p>

        <p>
          Without disciplined scope definition, verification collapses into two
          extremes: <strong>too narrow</strong> (checking only the visible
          symptom while regressions escape into neighboring modules) or{" "}
          <strong>too broad</strong> (wasting engineering hours executing
          unfocused checks across unaffected features). Scope confirmation
          anchors testing directly where system risk resides.
        </p>

        <h4>Core Scope Protocols:</h4>
        <ul>
          <li>
            <strong>Inspect Code Diffs:</strong> Review pull request commits,
            modified methods, touched database models, and altered endpoints.
          </li>
          <li>
            <strong>Define Expected Behavior:</strong> Articulate the
            remediated behavior in deterministic, observable terms across UI,
            network, and database tiers.
          </li>
          <li>
            <strong>Map Ripple Zones:</strong> Catalog dependent modules, shared
            services, background queues, and data export pipelines exposed to
            side effects.
          </li>
          <li>
            <strong>Validate Data State:</strong> Audit schema migrations,
            backfill routines, and legacy database rows alongside newly created
            records.
          </li>
          <li>
            <strong>Establish Invariant Boundaries:</strong> Document features
            and endpoints that must remain completely unaffected to accelerate
            regression checks.
          </li>
        </ul>

        <Callout type="tip" title="Scope Documentation">
          Document the verified scope boundary directly in the retest record.
          Listing the exact pull request diff, tested ripple zones, and
          validated database schemas creates an auditable engineering trail.
        </Callout>

        <Callout type="warning" title="The Assumption Trap">
          Assuming code changes are confined to the ticket text guarantees
          escaped defects. Code dependencies and shared utilities routinely
          trigger regressions far beyond the originating screen.
        </Callout>
      </CourseContent>

      <Columns
        heading="Scope Verification Paradigms"
        id="scope-verification-paradigms"
        colorClass="lite-blue"
        columns={scopeColumns}
      />

      <Table
        heading="Architectural Ripple Matrix"
        id="architectural-ripple-matrix"
        colorClass="lite-blue-r"
        headers={scopeMatrixHeaders}
        accessors={scopeMatrixAccessors}
        rows={scopeMatrixRows}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/SMissedScope.png"
        imageAlt="Story about missing scope in retesting"
        heading="Story: The Unchecked Ripple Effect"
        colorClass="story-course"
        id="story-scope-not-confirmed"
      >
        <p>
          An issue was filed for an e-commerce checkout screen displaying an
          incorrect <strong>order total</strong> when promo codes were
          applied. The engineer modified the discount computation method and
          moved the ticket to <strong>Ready for Retest</strong> with a note
          stating the calculation was resolved.
        </p>
        <p>
          The verifier applied a coupon code on the staging frontend, observed
          that the discount subtracted accurately from the subtotal, and
          immediately closed the ticket as <strong>Fixed</strong>.
        </p>
        <p>
          Forty-eight hours later, customer operations escalated that{" "}
          <strong>tax calculations were corrupted</strong> across all
          subsequent orders. The developer had refactored a shared calculation
          utility without accounting for sales tax order-of-operations, breaking
          downstream invoice generation.
        </p>

        <Callout type="warning" title="Symptom-Only Verification">
          Verifying only the reported symptom without auditing the code diff
          leaves shared calculation pipelines and dependent downstream services
          completely exposed.
        </Callout>

        <Callout type="info" title="Operational Post-Mortem">
          Scope confirmation is a mandatory engineering safeguard. Without
          inspecting pull request diffs and shared architectural dependencies,
          teams certify superficial fixes while pushing breaking regressions
          into production.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Confirm Scope"
        id="confirm-fix-scope-inquiry"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(FixScope);