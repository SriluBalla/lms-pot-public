import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function ExportedData() {
  const mismatchDimensionHeaders = [
    "Investigation Dimension",
    "On-Screen UI Observation",
    "Exported Data Record",
    "Underlying Failure Boundary",
  ];
  const mismatchDimensionAccessors = ["dimension", "ui", "export", "boundary"];
  const mismatchDimensionRows = [
    {
      dimension: <strong>Aggregation Drift</strong>,
      ui: "Summary card renders Total Sales as $10,000.00",
      export: "Raw line item sum in CSV totals $9,850.00",
      boundary: "Database aggregation view diverges from real-time row calculations.",
    },
    {
      dimension: <strong>Record Truncation</strong>,
      ui: "Paginated table states 'Showing 1-25 of 25 Active Users'",
      export: "Exported XLSX contains exactly 20 data rows",
      boundary: "Export query limits default to 20 or silently omits soft-deleted records.",
    },
    {
      dimension: <strong>Precision & Rounding</strong>,
      ui: "Tax column displays formatted value $4.15",
      export: "Exported raw decimal outputs unrounded 4.14892",
      boundary: "Premature client-side rounding versus backend double-precision storage.",
    },
    {
      dimension: <strong>Encoding & Charset</strong>,
      ui: "Customer name renders correctly as 'Renée Dupont'",
      export: "Exported CSV outputs corrupted string 'RenÃ©e Dupont'",
      boundary: "Missing UTF-8 BOM or incorrect HTTP download header encoding.",
    },
    {
      dimension: <strong>Filter Inconsistency</strong>,
      ui: "Filtered view displays records matching status 'Pending'",
      export: "Exported payload ignores UI active filter and delivers all statuses",
      boundary: "Export endpoint fails to parse active front-end query parameters.",
    },
  ];

  const commReferenceHeaders = [
    "Communication Channel",
    "Ticket Handling Protocol",
    "Operational Risk to Prevent",
  ];
  const commReferenceAccessors = ["channel", "protocol", "risk"];
  const commReferenceRows = [
    {
      channel: <strong>Slack / Teams Thread</strong>,
      protocol: "Summarize the technical decision in the ticket body; attach screenshot as secondary backup",
      risk: "Message history auto-archives, destroying the rationale behind the defect.",
    },
    {
      channel: <strong>Architecture Email Chain</strong>,
      protocol: "Document the confirmed business rule and stakeholder identity directly in the issue description",
      risk: "Engineering triage stalls while searching through private inbox silos.",
    },
    {
      channel: <strong>Verbal / Huddle Consensus</strong>,
      protocol: "Transcribe the agreed behavior into the Expected Result field immediately",
      risk: "Tribal knowledge evaporates, leading to conflicting fixes and retest debates.",
    },
  ];

  const qaPairs = [
    {
      question: "Why does exported data provide stronger proof than an on-screen screenshot?",
      answer: "A screenshot only captures rendered front-end DOM presentation, leaving room for assumptions about CSS clipping, pagination logic, or client-side caching. An exported file delivers the raw system payload, confirming whether data discrepancies stem from service-level aggregations, data pipeline truncation, or database persistence errors.",
    },
    {
      question: "Why should email and chat screenshots never serve as the primary defect description?",
      answer: "Chat threads and email chains reflect informal, conversational discussion rather than structured engineering artifacts. Attaching a screenshot of a conversation forces developers to parse message context and risks losing critical decisions when chat logs expire. The core technical insight must be summarized directly in the ticket body, with chat screenshots retained solely for reference.",
    },
    {
      question: "How should mathematical discrepancies in data exports be documented?",
      answer: "The attached spreadsheet should retain explicit formula evaluations (such as SUM or COUNT) alongside the screenshot of the UI total. This documents the arithmetic divergence immediately without requiring the triage engineer to recalculate the row data manually.",
    },
    {
      question: "What redaction requirements apply to exported business data files?",
      answer: "Exported files must undergo PII scrubbing before attachment. Customer names, personal email addresses, phone numbers, and payment tokens must be masked or substituted with synthetic equivalents, while numeric values, calculations, and column headers remain intact.",
    },
    {
      question: "How do export timestamps prevent false defect claims during synchronization lag?",
      answer: "Documenting the exact export timestamp and server time zone establishes whether missing records result from an active ETL sync window or a genuine data pipeline failure, correlating the exported data directly with backend processing logs.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        heading="Exported Data & External Reference"
        headingLevel="h2"
        id="exported-data-heading"
      />

      {/* 2. Primary Educational Content: Exported Data */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/Exported-Data.png"
        imageAlt="Exported data highlighting data discrepancies between UI and files"
        heading="Exported Data: Beyond Surface Presentation"
        colorClass="lite-blue-r"
        id="exported-data-mismatch"
      >
        <section aria-labelledby="exported-data-mismatch">
          <p>
            Screenshots capture what the user interface renders, but exported files reveal the raw
            state produced by backend services, aggregations, and ETL pipelines. When numbers,
            statuses, or line counts diverge, attaching exported CSV or XLSX files provides empirical
            proof that the issue extends beyond client-side styling.
          </p>
          <p>
            Attaching raw exports prevents defects from being dismissed as cosmetic glitches. It gives
            backend and data engineers the structured dataset needed to trace calculations back to SQL
            views, pagination limits, and serialization layers.
          </p>
        </section>
      </CourseContent>

      {/* 3. Standalone Investigation Matrix Table */}
      <Table
        id="table-export-discrepancies"
        heading="Data Discrepancy Dimensions: UI vs. Exported Record"
        colorClass="lite-blue"
        headers={mismatchDimensionHeaders}
        accessors={mismatchDimensionAccessors}
        rows={mismatchDimensionRows}
      />

      {/* 4. Production Scenarios */}
      <IssueExample
        heading="Production Scenario: Report Aggregation Divergence"
        headingLevel="h3"
        labels={{ evidence: "Export Evidence (CSV):", why: "Root-Cause Insight:" }}
        symptom={<>Dashboard KPI card displays <em>&ldquo;Total Billed: $10,000.00&rdquo;</em>.</>}
        evidence={<>Applying a <code>=SUM(E2:E101)</code> formula across the exported CSV yields <em>$9,850.00</em>.</>}
        why={<>The exported file proves the $150 discrepancy is a database calculation or cache-invalidation failure, not a front-end label formatting bug.</>}
        attach={<><code>billing_dashboard_view.png</code> + <code>billing_ledger_export.csv</code></>}
        issueTitle={<>Retail: Billing Dashboard: KPI Total displays $10,000.00 but export ledger sums to $9,850.00</>}
        expectedActual={{
          expected: <>Dashboard aggregated total matches the mathematical sum of the underlying exported line items ($9,850.00).</>,
          actual: <>Dashboard KPI renders $10,000.00 while line item export confirms $9,850.00 (Delta: $150.00).</>,
        }}
      />

      <IssueExample
        heading="Production Scenario: Data Truncation on Export"
        headingLevel="h3"
        labels={{ evidence: "Export Evidence (XLSX):", why: "Root-Cause Insight:" }}
        symptom={<>Administrative panel lists 25 active users within an enterprise account.</>}
        evidence={<>Exported roster XLSX contains only 20 rows, dropping the last 5 records.</>}
        why={<>The download microservice applies a default SQL <code>LIMIT 20</code> clause instead of respecting the dynamic pagination count.</>}
        attach={<><code>admin_user_roster.png</code> + <code>admin_user_roster_export.xlsx</code></>}
        issueTitle={<>Admin: User Management: Account roster export truncates list at 20 records instead of 25</>}
        expectedActual={{
          expected: <>User export matches the active member count displayed in the administrative view (25 records).</>,
          actual: <>Exported spreadsheet contains 20 records, omitting 5 verified active users.</>,
        }}
      />

      {/* 5. Best Practices Callout */}
      <Callout
        type="tip"
        title="Operational Standards for Exported Evidence"
        colorClass="green"
        listItems={[
          "Preserve audit formulas: Retain functional formulas (=SUM, =COUNT) inside attached spreadsheets to highlight mathematical discrepancies.",
          "Synchronize timestamps: Record the export execution time down to the second with UTC offset to align with background batch job runs.",
          "Ensure query parity: Apply identical filters, date ranges, and sorting rules in both the UI view and the exported query parameters.",
          "Enforce PII hygiene: Scrub customer identifiers, email addresses, and payment data while leaving IDs, numeric values, and delimiters intact.",
        ]}
      />

      {/* 6. Primary Educational Content: Communication Artifacts */}
      <CourseContent
        imageSrc="images/lms/issue/prereq/Email-Chat.png"
        imageAlt="Email and chat reference context"
        heading="Communication Logs: Reference Context, Not Primary Evidence"
        colorClass="lite-blue-r"
        id="email-chat-reference"
      >
        <section aria-labelledby="email-chat-reference">
          <p>
            Email threads, Slack discussions, and incident channels often capture critical context,
            such as architectural clarifications, technical hypotheses, or stakeholder approvals.
            However, communication screenshots serve only as <strong>supporting reference</strong>,
            never as a replacement for technical evidence or deterministic reproduction steps.
          </p>
          <p>
            Conversational chatter must be synthesized. The specific technical insight, decision, or
            workaround must be transcribed directly into the issue description, citing the contributor,
            while the original conversation snapshot remains an archival attachment for traceability.
          </p>
        </section>
      </CourseContent>

      {/* 7. Standalone Communication Governance Table */}
      <Table
        id="table-comm-reference-rules"
        heading="Communication Artifact Governance"
        colorClass="lite-blue"
        headers={commReferenceHeaders}
        accessors={commReferenceAccessors}
        rows={commReferenceRows}
      />

      {/* 8. Communication Issue Example */}
      <IssueExample
        heading="Production Scenario: Architectural Context from Chat"
        headingLevel="h3"
        labels={{ evidence: "Chat Excerpt Reference:", why: "Documentation Standard:" }}
        symptom={<>Applying promotional coupon code <em>SPRING20</em> fails at checkout with a generic validation error.</>}
        evidence={<>Pricing service engineer confirmed in Slack: <em>&ldquo;The coupon service rejects category-level discount overrides on bundle entities.&rdquo;</em></>}
        why={<>The ticket captures the root cause directly in the issue body, preventing developers from re-investigating known service limitations.</>}
        attach={<><code>checkout_coupon_error.png</code> + <code>pricing_eng_slack_thread.png</code></>}
        issueTitle={<>Checkout: Promotions: Coupon SPRING20 rejected on bundle line items due to category override constraint</>}
        expectedActual={{
          expected: <>Promotional code applies 20% discount across qualified items, or returns an explicit error stating bundle restrictions.</>,
          actual: <>Generic error banner displayed: &ldquo;Coupon not valid for this purchase.&rdquo;</>,
        }}
      />

      {/* 9. Communication Best Practices Callout */}
      <Callout
        type="tip"
        title="Rules for Communication Attachments"
        colorClass="green"
        listItems={[
          "Synthesize key decisions: Transcribe the core architectural statement or decision directly into the issue description.",
          "Attribute technical insights: Note the contributor and domain authority (e.g., 'Pricing Service Lead confirmed...').",
          "Secondary role only: Attach conversation captures solely to provide an audit trail, not as the primary explanation of the problem.",
          "Redact non-public information: Mask internal employee telephone numbers, direct internal IP paths, or personal discussions before uploading.",
        ]}
      />

      {/* 10. Practitioner Inquiry Dialogue */}
      <PrsnUttar
        heading="Exported Data"
        id="qa-exported-data"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(ExportedData);