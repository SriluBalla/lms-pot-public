import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function AttachFiles() {
  const whatWhenHeaders = ["Artifact Category", "Investigation Scope", "Concrete Production Scenario"];
  const whatWhenAccessors = ["artifact", "scope", "scenario"];
  const whatWhenRows = [
    {
      artifact: <strong>HAR Archives & Network Traces</strong>,
      scope: "Failing API contracts, gateway timeouts, auth handshakes, CORS preflights",
      scenario: "HTTP 500 on checkout submission; OPTIONS 403 preflight drop on staging gateway.",
    },
    {
      artifact: <strong>Browser Console & Stack Traces</strong>,
      scope: "Client runtime exceptions, unhandled Promise rejections, bundle asset breaks",
      scenario: "TypeError reading properties of undefined on dashboard render; unhandled boundary crash.",
    },
    {
      artifact: <strong>Exported Data Files (CSV/JSON)</strong>,
      scope: "Data integrity issues, aggregation discrepancies, encoding and batch format drift",
      scenario: "Invoice report CSV totals mismatching front-end grid aggregates by rounding differentials.",
    },
    {
      artifact: <strong>Configuration & Environment Diffs</strong>,
      scope: "Environment parity failures, missing flags, invalid base URLs, secrets drift",
      scenario: "Feature operating in QA but failing in Staging due to mismatched service endpoint routes.",
    },
    {
      artifact: <strong>Database Snapshots & SQL Proof</strong>,
      scope: "State mutation failures, missing relational keys, silent transaction rollbacks",
      scenario: "UI displays 'Saved Successfully' but orders table row state remains set to 'Draft'.",
    },
    {
      artifact: <strong>System Crash Logs & Core Dumps</strong>,
      scope: "Low-level binary segmentation faults, thread deadlocks, mobile memory aborts",
      scenario: "Native iOS .crash log or Android tombstone following unhandled camera permission fault.",
    },
    {
      artifact: <strong>Design Specifications & Token Sheets</strong>,
      scope: "Visual design token regressions, typography divergence, layout spec conflicts",
      scenario: "Figma token link proving padding was implemented as 32px instead of the 16px specification.",
    },
  ];

  const captureFastHeaders = ["Artifact", "Extraction Protocol", "File Naming & Delivery Rules"];
  const captureFastAccessors = ["artifact", "protocol", "rules"];
  const captureFastRows = [
    {
      artifact: <strong>Network HAR Archive</strong>,
      protocol: "DevTools > Network > Reproduce failure > Right-click > Save all as HAR with content",
      rules: "Redact Bearer tokens and cookies; name as App_Module_Failure_StepNN.har.",
    },
    {
      artifact: <strong>Console Error Log</strong>,
      protocol: "DevTools > Console > Right-click > Save as... (or copy expanded stack trace)",
      rules: "Preserve source-mapped file paths and line numbers; exclude unrelated third-party ad noise.",
    },
    {
      artifact: <strong>API Payload Pair</strong>,
      protocol: "DevTools Network or REST Client > Copy Request Body and Response Body",
      rules: "Save as formatted JSON snippet; maintain structural schema and field keys verbatim.",
    },
    {
      artifact: <strong>Correlation / Request ID</strong>,
      protocol: "Inspect response headers (x-correlation-id, x-request-id) or runtime error banner",
      rules: "Place string directly in the issue body header for backend distributed trace lookups.",
    },
    {
      artifact: <strong>Database State Record</strong>,
      protocol: "Run read-only SELECT against primary and foreign keys; export result set to CSV",
      rules: "Capture both Pre-Action and Post-Action timestamps (now()) to verify persistence.",
    },
    {
      artifact: <strong>Configuration Diff</strong>,
      protocol: "Diff non-sensitive application settings between working and failing environments",
      rules: "Never attach raw secrets or private connection strings; export sanitized diff snippets.",
    },
    {
      artifact: <strong>Mobile & Native Logs</strong>,
      protocol: "Extract via adb logcat (Android) or Xcode Devices & Simulators Console (iOS)",
      rules: "Filter by process PID and crash timestamp; package as compressed plain text.",
    },
  ];

  const symptomMapHeaders = ["Runtime Failure Symptom", "Minimum Viable Telemetry", "Root-Cause Diagnostic Value"];
  const symptomMapAccessors = ["symptom", "evidence", "value"];
  const symptomMapRows = [
    {
      symptom: <strong>Generic Error Toast ('An error occurred')</strong>,
      evidence: "Side-by-side screenshot + Console stack + Network HAR + Correlation ID",
      value: "Pinpoints the exact failing microservice and endpoint instead of guessing the subsystem.",
    },
    {
      symptom: <strong>Blind Pass (UI green, data missing)</strong>,
      evidence: "UI confirmation screenshot + Read-only DB SELECT export before/after",
      value: "Proves silent transaction rollback or unhandled async persistence drops immediately.",
    },
    {
      symptom: <strong>Intermittent API Timeout / Latency Stalls</strong>,
      evidence: "HAR traces from consecutive failures + Network Timing breakdown (TTFB)",
      value: "Separates DNS/gateway connection bottlenecks from slow SQL table scans.",
    },
    {
      symptom: <strong>Environment Parity Failure (QA works, Staging breaks)</strong>,
      evidence: "Sanitized config diff + Failing preflight OPTIONS/POST response",
      value: "Exposes CORS whitelist gaps, routing misconfigurations, or missing feature flags.",
    },
    {
      symptom: <strong>Aggregated Data Mismatch (UI vs Export)</strong>,
      evidence: "Screen capture of table + Raw exported CSV/JSON with calculation audit",
      value: "Demonstrates calculation logic divergence between backend queries and client formatting.",
    },
  ];

  const qualityCheckHeaders = ["Quality Dimension", "Operational Standard", "Defective Pattern to Avoid"];
  const qualityCheckAccessors = ["dimension", "standard", "avoid"];
  const qualityCheckRows = [
    {
      dimension: <strong>Canonical Traceability</strong>,
      standard: "App(Platform-Env):Module-Feature:Symptom_StepNN.ext syntax matching Check Cases",
      avoid: "Arbitrary OS filenames (e.g., ScreenShot_001.png, export(1).csv).",
    },
    {
      dimension: <strong>Temporal Synchronization</strong>,
      standard: "Preserve OS system clock, UTC timestamps, and server header dates",
      avoid: "Cropped panels lacking temporal anchors, leaving backend log alignment impossible.",
    },
    {
      dimension: <strong>PII & Security Hygiene</strong>,
      standard: "Surgical redaction: mask customer names, auth tokens, and secrets while keeping schema intact",
      avoid: "Attaching raw credentials or completely obscuring JSON structures needed for replay.",
    },
    {
      dimension: <strong>Format Appropriateness</strong>,
      standard: "Machine-readable artifacts (HAR, CSV, JSON, TXT) for data and network events",
      avoid: "Taking low-resolution screenshots of database tables or text terminal output.",
    },
  ];

  const qaPairs = [
    {
      question: "Why attach a raw HAR archive when a screenshot of the failing network panel is already provided?",
      answer: "Screenshots of DevTools display only visible rows and a static preview of the response. A HAR archive preserves the full machine-readable HTTP transaction: complete request and response headers, serialized JSON payloads, cookie states, DNS resolution, and SSL timing. Backend developers can import the HAR directly into tooling to replay the exact failed request without manual data re-entry.",
    },
    {
      question: "What constitutes Minimum Viable Evidence (MVE) for a generic front-end failure banner?",
      answer: "Minimum Viable Evidence requires an uncropped screenshot showing the visual symptom alongside the browser URL and system clock, an exported console log capturing the first unhandled exception, a network HAR containing the failing API exchange, and the specific correlation ID (e.g., x-request-id) extracted from response headers.",
    },
    {
      question: "How does attaching database snapshots expose a Blind Pass defect?",
      answer: "A Blind Pass occurs when front-end logic optimistically displays a success toast despite backend failure[cite: 50]. Attaching a read-only database query result before and after the action verifies whether the transaction actually mutated persistent state, preventing false assumptions of stability based purely on UI feedback.",
    },
    {
      question: "What protocols ensure sensitive security and customer data are protected in log attachments?",
      answer: "Practitioners apply surgical sanitization: authentication bearer tokens, passwords, session identifiers, and customer PII are masked, while the structural schema, JSON keys, HTTP status codes, and error strings remain entirely intact for engineering analysis.",
    },
    {
      question: "How should configuration differences between working and failing environments be documented?",
      answer: "Instead of uploading entire environment files containing raw credentials, export a targeted text diff isolating only the mismatched keys, flags, or base URLs between environments, explicitly documenting the operational impact on the failing service path.",
    },
    {
      question: "How does canonical file naming connect issue attachments back to product Check Cases?",
      answer: "Attaching artifacts using structured syntax that incorporates the application, module, and Check Case step number establishes a direct audit trail[cite: 5, 8]. This enables automation engineers to quickly access the exact payloads and logs needed to build defensive regression checks.",
    },
  ];

  return (
    <>
      {/* 1. Module Anchor Heading */}
      <Heading
        id="attaching-files-heading"
        heading="Attaching Files & Diagnostic Logs: Full-Stack Defect Telemetry"
        headingLevel="h2"
      />

      {/* 2. Core Operational Doctrine */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/SS-Attach.png"
        imageAlt="Files, logs, and artifacts in issues"
        id="attaching-files-to-issues"
        colorClass="lite-blue-r"
      >
        <section aria-labelledby="attaching-files-to-issues">
          <p>
            Surface observations describe what failed visually, but non-visual technical artifacts
            reveal <em>why</em> the failure occurred. While screenshots document client-side symptoms,
            diagnostic files—including network HAR files, console stack traces, serialized API payloads,
            configuration diffs, and database snapshots—deliver the empirical ground truth required
            for deterministic diagnosis.
          </p>
          <p>
            Attaching precise telemetry eliminates speculative debates between engineering disciplines.
            Supplying the exact failing HTTP contract, correlation identifier, and persisted database
            delta isolates the defect to a specific architectural tier, reducing triage cycles and
            preventing superficial bug fixes.
          </p>
        </section>
      </CourseContent>

      {/* 3. Comprehensive What-to-Attach Matrix */}
      <Table
        id="table-attach-what-when"
        heading="Technical Artifact Matrix: Diagnostic Scope & Applications"
        colorClass="lite-blue"
        headers={whatWhenHeaders}
        accessors={whatWhenAccessors}
        rows={whatWhenRows}
      />

      {/* 4. Golden Rules for Diagnostic Records */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/E-Golden.png"
        imageAlt="Golden rules for capturing evidence"
        colorClass="green-r"
        heading="Foundational Rules for Capturing Logs and Files"
        id="attach-golden-rules"
      >
        <ul>
          <li>
            <strong>Timestamp Precision:</strong> Record execution timestamps down to the exact second,
            including the UTC offset (e.g., <code>14:32:05 UTC-5</code>), to synchronize client events
            with distributed server logs.
          </li>
          <li>
            <strong>Deterministic State Context:</strong> Explicitly record the deployment tier, build git commit hash,
            authenticated role, and seed dataset used during reproduction.
          </li>
          <li>
            <strong>Direct Cross-Referencing:</strong> Reference attached artifacts within the issue steps
            by name and line marker (e.g., <em>&ldquo;Refer to auth_failure.har request 4, returning HTTP 401 at timestamp 14:32:08&rdquo;</em>).
          </li>
          <li>
            <strong>Sanitized Schema Preservation:</strong> Mask session secrets and PII without altering
            JSON structures, field keys, or numeric delimiters needed for replay.
          </li>
          <li>
            <strong>Concise Scope:</strong> Isolate the minimal artifact required to demonstrate the failure rather
            than attaching multi-hour session dumps filled with operational noise.
          </li>
        </ul>
      </CourseContent>

      {/* 5. Fast Capture Protocols */}
      <Table
        id="table-attach-how-to"
        heading="Telemetry Extraction Protocols & Delivery Standards"
        colorClass="lite-blue"
        headers={captureFastHeaders}
        accessors={captureFastAccessors}
        rows={captureFastRows}
      />

      {/* 6. Minimal Evidence by Symptom Matrix */}
      <Table
        id="table-attach-symptom-map"
        heading="Symptom-to-Telemetry Mapping Standards"
        colorClass="lite-blue-r"
        headers={symptomMapHeaders}
        accessors={symptomMapAccessors}
        rows={symptomMapRows}
      />

      {/* 7. Minimum Viable Evidence (MVE) Doctrine */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/L-Mve.png"
        imageAlt="Minimum Viable Evidence (MVE)"
        heading="The Minimum Viable Evidence (MVE) Standard"
        id="minimum-viable-evidence"
        colorClass="lite-blue"
      >
        <section aria-labelledby="minimum-viable-evidence">
          <p>
            An issue report without technical telemetry represents an incomplete claim. Every technical
            report must meet the <strong>Minimum Viable Evidence (MVE)</strong> threshold before advancing
            into the engineering triage queue:
          </p>
          <ul>
            <li>
              <strong>Browser Console Telemetry:</strong> Unhandled exceptions, stack traces, and script bundle rejections.
            </li>
            <li>
              <strong>Network Payload Exchange:</strong> Complete HTTP status code, request body, and response payload.
            </li>
            <li>
              <strong>Correlation Identifier:</strong> The server-generated <code>x-correlation-id</code> or <code>x-request-id</code> header.
            </li>
            <li>
              <strong>Execution Provenance:</strong> Build SHA, environment tier, active browser version, and localized system timestamp.
            </li>
            <li>
              <strong>State Delta Proof:</strong> Read-only database snapshot or API verification confirming persistence failure.
            </li>
          </ul>
          <Callout type="tip">
            <strong>The Telemetry Standard:</strong> Attaching files is not about volume; it is about
            precision. One clean HAR archive and a correlation ID provide more actionable clarity than twenty
            static screenshots of generic error modals.
          </Callout>
        </section>
      </CourseContent>

      {/* 8. Attachment Quality Checklist */}
      <Table
        id="table-attach-quality"
        heading="Attachment Quality Audit Checklist"
        colorClass="green-r"
        headers={qualityCheckHeaders}
        accessors={qualityCheckAccessors}
        rows={qualityCheckRows}
      />

      {/* 9. Redaction and Security Governance */}
      <CourseContent
        imageSrc="images/lms/issue/fileslogs/E-Redact.png"
        imageAlt="Redaction and safety for attachments"
        heading="Data Privacy & Sanitization Protocols"
        colorClass="lite-blue"
        id="attach-redaction"
      >
        <ul>
          <li>
            <strong>PII Masking:</strong> Redact customer email addresses, physical locations, phone numbers,
            and billing records before artifact upload.
          </li>
          <li>
            <strong>Secret Sanitization:</strong> Scrub API tokens, OAuth Bearer tokens, private keys, and
            database passwords from configs and HAR headers.
          </li>
          <li>
            <strong>Structural Integrity:</strong> Redact the values, never the keys. Retain JSON property
            names (e.g., <code>&quot;token&quot;: &quot;[REDACTED]&quot;</code>) so engineers understand payload structure.
          </li>
          <li>
            <strong>Machine-Readable Formats:</strong> Prefer raw structured exports (CSV/JSON) over screenshots
            of terminal or database rows to ensure verifiable, copy-pasteable data.
          </li>
        </ul>
        <Callout type="danger">
          <strong>Production Data Sanctity:</strong> Real customer records and unmasked authentication credentials
          must never be committed to shared ticketing systems or public repositories.
        </Callout>
      </CourseContent>

      {/* 10. Seeker-to-Expert Dialogue */}
      <PrsnUttar
        heading="Attaching Files & Logs to Issues"
        id="attach-files-qa"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(AttachFiles);