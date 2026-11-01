import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function DBSnapshots() {
  const tableHeaders = ["UI Action Performed", "Database Snapshot Finding", "Diagnostic Impact"];
  const tableAccessors = ["action", "finding", "impact"];
  const tableRows = [
    {
      action: "Profile phone number updated (UI displays success banner)",
      finding: "Users table retains original phone string; updated_at timestamp is unchanged",
      impact: "Confirms silent persistence failure; user updates are dropped without feedback",
    },
    {
      action: "Entity row deleted from on-screen administrative list",
      finding: "Row remains active on disk; deleted_at is null and foreign keys are intact",
      impact: "Client-only DOM removal; backend mutation never executed",
    },
    {
      action: "Single checkout submission executed",
      finding: "Orders table records two identical rows within 8 milliseconds",
      impact: "Duplicate database insertion causing financial and fulfillment discrepancies",
    },
    {
      action: "Dashboard summary aggregates ledger balance as $1,000.00",
      finding: "Direct SQL sum across active line items totals $975.00",
      impact: "Front-end aggregation diverges from the persistent system of record",
    },
  ];

  const qaPairs = [
    {
      question: "When should database queries be extracted instead of relying on front-end screenshots?",
      answer: "Whenever the symptom indicates state persistence anomalies: missing rows, duplicate records, aggregated totals that diverge from line items, or actions where the interface displays a success confirmation while persisted storage remains unchanged. The database serves as the immutable ground truth.",
    },
    {
      question: "How can database evidence be captured safely without risking data integrity?",
      answer: "Execute read-only queries against lower-environment replicas (DEV, QA, STAGING), include the execution timestamp alongside the environment tag, and export outputs to structured CSV or TXT files. Mask all customer PII and authentication credentials before uploading.",
    },
    {
      question: "What constitutes the minimum evidence bundle for a persistence defect?",
      answer: "A timestamped screenshot of the interface action, an uncropped read-only SQL query result displaying the underlying table rows, and the corresponding network transaction with its correlation identifier to link the client action directly to the database transaction.",
    },
    {
      question: "Why is capturing both before and after database states critical?",
      answer: "Before-and-after snapshots isolate the exact persistence transition. Comparing the table state immediately prior to the user event against the state immediately following it proves whether the write operation committed, silently aborted, or rolled back in transit.",
    },
    {
      question: "How should persistence issues be documented if direct database access is unavailable?",
      answer: "Request an authorized read-only export or query result with timestamps from an engineer or DBA, or attach application server logs that reference the failing request correlation ID to document the persistence breakdown.",
    },
    {
      question: "How do database snapshots correlate with other diagnostic artifacts?",
      answer: "Align execution timestamps and unique transaction or entity identifiers across UI captures, network HAR files, and database exports. Synchronizing evidence by timestamp and correlation ID eliminates speculation and accelerates triage.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        heading="DB Snapshots / Queries"
        headingLevel="h2"
        id="db-snapshots-queries-heading"
      />

      {/* 2. Educational Content */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/DB-Snapshot.png"
        imageAlt="Database snapshot and queries for persistence validation"
        heading="Validating State at the Persistence Layer"
        colorClass="lite-blue-r"
        id="db-snapshots-queries"
      >
        <section aria-labelledby="db-snapshots-queries">
          <p>
            Interface checks reveal only the presentation layer. Verifying application reliability
            requires confirming that user actions correctly commit, update, or remove data in
            durable storage. Direct database queries uncover silent transaction rollbacks, dropped
            foreign keys, and data-binding discrepancies that the front end masks.
          </p>

          <p>
            Attaching read-only SQL query exports connects visual observations directly to storage
            reality. This prevents defects from being dismissed as temporary client-side caching
            anomalies and directs investigation to the underlying data layer.
          </p>
        </section>
      </CourseContent>

      {/* 3. Standalone Verification Matrix Table */}
      <Table
      colorClass="yellow"
        id="db-snapshot-vs-ui"
        heading="UI Observation vs. Persistence Reality"
        headers={tableHeaders}
        accessors={tableAccessors}
        rows={tableRows}
      />

      {/* 4. Production Scenarios */}
      <IssueExample
        heading="Production Scenario: User Profile Mutation Dropped"
        headingLevel="h3"
        labels={{ evidence: "DB Query Evidence:", why: "Investigation Insight:" }}
        symptom={<>User submits a phone number update and the application renders a green success confirmation.</>}
        evidence={
          <>
            Executing <code>SELECT phone, updated_at FROM users WHERE id=123;</code> returns the legacy phone value and an unchanged timestamp.
          </>
        }
        why={<>The query confirms the write transaction was rejected or lost before database commitment, despite positive UI feedback.</>}
        attach={<><code>profile_update_ui.png</code> + <code>user_profile_query.csv</code></>}
        issueTitle={<>Retail: Profile Management: Phone number update displays success banner but database row remains unmutated</>}
        expectedActual={{
          expected: <>Database table reflects the updated phone number with an incremented updated_at timestamp.</>,
          actual: <>Database record retains the original value; updated_at timestamp remains unchanged.</>,
        }}
      />

      <IssueExample
        heading="Production Scenario: Duplicate Record Persistence"
        headingLevel="h3"
        labels={{ evidence: "DB Query Evidence:", why: "Investigation Insight:" }}
        symptom={<>User triggers a single checkout submission, but the account history lists duplicate transactions.</>}
        evidence={
          <>
            Executing <code>SELECT id, order_total, created_at FROM orders WHERE user_id=456 ORDER BY created_at DESC;</code> outputs two distinct rows created 8 milliseconds apart.
          </>
        }
        why={<>The snapshot proves the mutation lacks idempotency controls, creating multiple persistent records from one client interaction.</>}
        attach={<><code>checkout_screen.png</code> + <code>orders_duplicate_query.csv</code></>}
        issueTitle={<>Billing: Checkout: Single submission creates duplicate orders in database due to missing idempotency constraint</>}
        expectedActual={{
          expected: <>Single submission results in exactly one database record in the orders table.</>,
          actual: <>Two distinct order records are committed within milliseconds for the same checkout action.</>,
        }}
      />

      {/* 5. Best Practices Callout */}
      <Callout
        type="tip"
        title="Standards for Database Evidence"
        colorClass="green"
        listItems={[
          "Ensure read-only execution: Execute queries strictly with read-only permissions on lower-environment replicas.",
          "Preserve audit timestamps: Include server-derived timestamps (now()) to align database records with client actions and server logs.",
          "Deliver machine-readable files: Export query outputs to structured .csv or .txt files rather than capturing screenshots of query consoles.",
          "Document transitional deltas: Capture table rows both before and after the action to confirm whether the record updated or remained unchanged.",
          "Sanitize customer records: Redact passwords, tokens, and personally identifiable customer data while leaving primary and foreign keys intact.",
        ]}
      />

      {/* 6. Practitioner Inquiry Dialogue */}
      <PrsnUttar
        heading="DB Snapshots and SQL Queries"
        id="qa-db-snapshots"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(DBSnapshots);