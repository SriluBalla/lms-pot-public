import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function PrepareTestData() {
  const dataStrategyColumns = [
    {
      title: "Ad-Hoc / Generic Placeholders (The Fragile Habit)",
      colorClass: "red-c",
      itemsAs: "ul",
      marker: "dash",
      items: [
        "Relies on generic accounts or convenient cached logins like 'admin_qa' or 'valid_user'.",
        "Assumes historical data remains static without auditing date stamps, token expiries, or ledger drifts.",
        "Verifies remediations using fresh, ideal happy-path values that completely bypass the original failure edge.",
        "Omits explicit database keys, SKU values, and transaction IDs from verification records.",
        "Enables 'The Blind Pass' where defects remain live for complex legacy states in production.",
      ],
    },
    {
      title: "POT Deterministic Data Architecture (The Precision Standard)",
      colorClass: "green-c",
      itemsAs: "ul",
      marker: "check",
      items: [
        "Seeds exact, deterministic preconditions mirroring the precise boundary failure state.",
        "Audits temporal validity: promotion windows, account age, and SLA timer intervals.",
        "Binds verification to concrete keys: entity IDs, coupon strings, SKU arrays, and RBAC claims.",
        "Enforces Production Data Sanctity by decoupling volatile data into structured data catalogs.",
        "Validates the full 360° stack: UI presentation, network JSON payloads, and SQL rows on disk.",
      ],
    },
  ];

  const dataPreconditionMatrixHeaders = [
    "Data Dimension",
    "Failure Mode Trap",
    "POT Deterministic Preparation Action",
    "Target Verification Artifact",
  ];

  const dataPreconditionMatrixAccessors = [
    "dimension",
    "trap",
    "action",
    "artifact",
  ];

  const dataPreconditionMatrixRows = [
    {
      dimension: "Temporal / Age Boundaries",
      trap: "Using an unverified test account whose age has exceeded the target SLA boundary.",
      action: "Execute direct SQL update or API setup to pin created_at and expired_at timestamps.",
      artifact: "Database timestamp offset, system time mock parameters.",
    },
    {
      dimension: "Financial / Cart Calculations",
      trap: "Testing promo codes on empty carts or standard zero-discount test fixtures.",
      action: "Seed line items with varying tax classifications, shipping zones, and exact line counts.",
      artifact: "SELECT subtotal, tax_amt, discount_amt FROM carts WHERE id = '...';",
    },
    {
      dimension: "RBAC & Authorization Scopes",
      trap: "Verifying with a superadmin profile that bypasses microservice permission checks.",
      action: "Construct synthetic user identities with discrete claims (e.g., can_refund = FALSE).",
      artifact: "Decoded JWT payload claims, user_roles table mapping.",
    },
    {
      dimension: "Relational State & Dependencies",
      trap: "Attempting transaction verification on records with missing parent entities.",
      action: "Seed clean parent account, verified payment method row, and active subscription.",
      artifact: "Foreign key validation query, relational state dump.",
    },
    {
      dimension: "Localization & Character Sets",
      trap: "Using simple ASCII strings for names, addresses, or coupon codes.",
      action: "Inject boundary lengths, multi-byte UTF-8 glyphs, and regional postal formats.",
      artifact: "Raw network request payload with explicit Content-Type headers.",
    },
  ];

  const qaPairs = [
    {
      question: "What defines intentional test data for a retest?",
      answer:
        "Intentional test data replicates the precise baseline failure preconditions down to exact strings, boundary lengths, time windows, and relational states. Rather than testing generic paths, it establishes the exact environment conditions required to trigger the defect prior to fix evaluation.",
    },
    {
      question: "Which data identifiers must be recorded in retest documentation?",
      answer:
        "The retest record must contain primary relational keys, account IDs, coupon strings, product SKUs, session tokens, correlation IDs, and specific seed script parameters so any engineer can reproduce the run months later.",
    },
    {
      question: "How should time-sensitive test data be audited before retesting?",
      answer:
        "Time-sensitive parameters (such as token expirations, billing cycles, or account age rules) must be audited directly in persistent storage. If a record aged beyond the boundary threshold, SQL setup scripts or mock time providers are used to restore the exact temporal condition.",
    },
    {
      question: "What failure mode occurs when generic accounts are reused across runs?",
      answer:
        "Reusing shared accounts causes state collision and data vampirism. Parallel automated runs, background cron jobs, or unrecorded updates alter permissions and balances, masking defects or generating false-negative failures.",
    },
    {
      question: "How do roles, permissions, and locale boundaries dictate data preparation?",
      answer:
        "Authorization filters branch execution based on specific identity claims. Verification must use identities explicitly scoped to the boundary role—such as a store manager without refund authority—to confirm security gates hold across regional currency and locale formatting rules.",
    },
    {
      question: "Why is a screenshot containing test data insufficient for an engineering record?",
      answer:
        "Screenshots cannot be copied into terminal consoles or API testing clients, creating transcription errors during triage. Furthermore, images conceal invisible runtime telemetry such as trailing whitespace, character encoding, HTTP payload headers, and raw entity GUIDs.",
    },
    {
      question: "How does the POT prevent 'The Blind Pass' during test data preparation?",
      answer:
        "The Blind Pass is prevented by inspecting all three runtime layers: confirming the client UI accepts the prepared values, validating that outbound API payloads transmit the exact fields, and executing SQL queries to verify data persists correctly on disk.",
    },
    {
      question: "What immediate action is taken when shared test data has been mutated by another process?",
      answer:
        "Retest execution halts immediately. The compromised record is abandoned, and a dedicated, isolated test record is provisioned using deterministic seed scripts to ensure application code is validated against a known baseline.",
    },
    {
      question: "How is customer privacy preserved when preparing production-like test data?",
      answer:
        "Production Data Sanctity is enforced. Live customer PII, unmasked card numbers, real passwords, and production JWT tokens must never enter lower environments or retest notes. Records must be scrubbed, masked, or generated synthetically.",
    },
    {
      question: "What is the structured naming standard for retest data artifacts?",
      answer:
        "Artifacts follow a deterministic pattern: ISSUEID_ENV_AREA_YYYYMMDD-HHMM. Applying this standard across exported JSON payloads, database snapshots, and console logs guarantees absolute traceability across sprint cycles.",
    },
  ];

  return (
    <>
      <Heading heading="Prepare Test Data" id="prepare-test-data" />

      <CourseContent
        imageSrc="images/lms/issue/retest/PrepData.png"
        imageAlt="Preparing precise, intentional test data for retest"
        colorClass="lite-blue-r"
        id="retest-prepare-data"
      >
        <p>
          Deploying remediated code represents only half the verification
          equation; system validation is only as reliable as the data used to
          exercise runtime paths. Retests cannot rely on convenient or generic
          accounts. Data must be constructed intentionally to mirror the exact
          operational baseline of the original failure state. Bypassing
          precision risks evaluating the wrong code path or letting boundary
          regressions escape into production.
        </p>

        <p>
          Test data is dynamic and subject to decay. An account seeded three
          months prior now carries different relational age flags; a promotional
          token valid during triage may now be expired by active cron workers.
          Auditing data freshness before execution is essential. Recording exact
          primary keys, entity identifiers, and payload parameters transforms
          the retest into an immutable, auditable engineering artifact.
        </p>

        <h4>Core Data Protocols:</h4>
        <ul>
          <li>
            <strong>Reconstruct Baseline Criteria:</strong> Assemble intentional
            datasets that replicate the exact failure state, including edge
            conditions like expired coupons or locked user profiles.
          </li>
          <li>
            <strong>Audit Freshness &amp; Time Offsets:</strong> Validate
            temporal parameters, such as account age thresholds, active promo
            windows, and session timeouts, directly in storage.
          </li>
          <li>
            <strong>Isolate Entity Identifiers:</strong> Record explicit primary
            keys, account IDs, SKU strings, and correlation tokens in the retest
            record.
          </li>
          <li>
            <strong>Enforce RBAC Boundaries:</strong> Provision accounts with
            explicit role claims and locale attributes aligned with the failure
            boundary.
          </li>
          <li>
            <strong>Reject Stale Shared Data:</strong> Avoid shared fixtures
            subject to background mutation; execute deterministic setup scripts
            to guarantee isolation.
          </li>
        </ul>

        <Callout type="tip" title="Data Naming Standard">
          Name all retest data artifacts using the traceable standard:{" "}
          <strong>ISSUEID_ENV_AREA_YYYYMMDD-HHMM</strong>. Apply this
          consistently to exported payloads, database dumps, and network logs.
        </Callout>

        <Callout type="warning" title="Vague Inputs Create False Results">
          Vague placeholders like &quot;valid user&quot; or &quot;standard
          cart&quot; conceal critical runtime dependencies. Precision in data
          inputs eliminates false-positive passes and misleading test failures.
        </Callout>
      </CourseContent>

      <Columns
        heading="Data Strategy Breakdown"
        id="data-strategy-breakdown"
        colorClass="lite-blue"
        columns={dataStrategyColumns}
      />

      <Table
        heading="Data Precondition Matrix"
        id="data-precondition-matrix"
        colorClass="lite-blue-r"
        headers={dataPreconditionMatrixHeaders}
        accessors={dataPreconditionMatrixAccessors}
        rows={dataPreconditionMatrixRows}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/SPrepData.png"
        imageAlt="Story about wrong data breaking the retest"
        heading="Story: The Invalid Fixture"
        colorClass="story-course"
        id="story-prepare-data"
      >
        <p>
          A critical defect was filed when expired checkout coupons triggered
          unhandled server exceptions and crashed the billing pipeline. The
          engineering team deployed a patch designed to intercept expired codes
          and return a clean HTTP 400 validation response.
        </p>
        <p>
          The assigned verifier accessed the staging environment, applied an
          active, valid coupon to the checkout session, observed a successful
          order completion, and immediately certified the defect as{" "}
          <strong>Fixed</strong>.
        </p>
        <p>
          Production telemetry quickly escalated unhandled 500 Internal Server
          Errors as real users continued applying expired codes. The verifier
          had tested a standard happy-path condition rather than reconstructing
          the original failure state—an expired promo code. The oversight
          triggered customer refunds, emergency engineering escalations, and an
          off-cycle release patch.
        </p>

        <Callout type="warning" title="Data-Fix Alignment">
          When test inputs do not match the original defect parameters, the
          retest cannot certify the remediation. Verification must stress the
          exact failing condition.
        </Callout>

        <Callout type="info" title="Operational Takeaway">
          Validating remediations using convenient, non-failing test fixtures
          creates false confidence while leaving production vulnerabilities
          unresolved. Deterministic data preparation is a core verification
          safeguard.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Prepare Test Data"
        id="prepare-test-data-inquiry"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(PrepareTestData);