import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function FilesDataCheatSheet() {
  const attachMatrixHeaders = [
    "Investigation Scope",
    "Target Artifact",
    "Collection Mechanism",
    "Diagnostic Value",
  ];
  const attachMatrixAccessors = ["scope", "artifact", "collect", "value"];
  const attachMatrixRows = [
    {
      scope: "Client Error & Logic Failure",
      artifact: "Console Log (.log) + Stack Trace",
      collect: "DevTools > Console > Right-click > Save as .log",
      value: "Exposes uncaught exceptions, TypeError events, and broken client-side validation logic.",
    },
    {
      scope: "Contract & Network Failure",
      artifact: "Network HAR Archive (.har)",
      collect: "DevTools > Network > Save all as HAR with content",
      value: "Captures complete HTTP transactions, payload structures, timing metrics, and headers.",
    },
    {
      scope: "Distributed Trace Correlation",
      artifact: "Correlation ID / Trace Token",
      collect: "Extract x-request-id or x-correlation-id from headers",
      value: "Links client-side failure transactions directly to backend distributed microservice traces.",
    },
    {
      scope: "Replay & CLI Verification",
      artifact: "Sanitized cURL Command",
      collect: "DevTools > Network > Right-click failing call > Copy as cURL",
      value: "Enables instant command-line endpoint replay bypassing browser UI dependencies.",
    },
  ];

  const dbMatrixHeaders = [
    "Persistence Breakdown",
    "Target Verification Query",
    "Observable Finding",
    "Operational Impact",
  ];
  const dbMatrixAccessors = ["breakdown", "query", "finding", "impact"];
  const dbMatrixRows = [
    {
      breakdown: "Silent Write Loss",
      query: "SELECT phone, updated_at FROM users WHERE id = '123';",
      finding: "UI displays success toast, but database record and updated_at remain unchanged",
      impact: "Confirms dropped or uncommitted write transaction despite positive UI feedback.",
    },
    {
      breakdown: "Missing Idempotency",
      query: "SELECT id, created_at FROM orders WHERE user_id = '456' ORDER BY created_at DESC;",
      finding: "Single submission commits two identical rows created milliseconds apart",
      impact: "Exposes missing deduplication constraints, causing billing and inventory errors.",
    },
    {
      breakdown: "Orphaned Child Records",
      query: "SELECT id FROM order_items WHERE order_id NOT IN (SELECT id FROM orders);",
      finding: "Deletion of parent entity leaves active child records intact on disk",
      impact: "Proves broken foreign key cascade constraints and relational data corruption.",
    },
    {
      breakdown: "Calculation Drift",
      query: "SELECT SUM(amount) FROM billing_ledger WHERE account_id = '789';",
      finding: "Sum of persistent line items ($9,850.00) diverges from UI KPI badge ($10,000.00)",
      impact: "Isolates stale cache invalidation or calculation flaws in aggregation views.",
    },
  ];

  const apiMatrixHeaders = [
    "Investigation Seam",
    "Contract Failure Pattern",
    "Expected Protocol",
    "Diagnostic Action",
  ];
  const apiMatrixAccessors = ["seam", "pattern", "expected", "action"];
  const apiMatrixRows = [
    {
      seam: "Field Omission",
      pattern: "HTTP 200 OK returned, but payload JSON omits required address object",
      expected: "Complete entity schema returned per OpenAPI specification",
      action: "Export HAR file proving serialization failure in the backend microservice.",
    },
    {
      seam: "Status Code Inversion",
      pattern: "Duplicate username registration returns HTTP 500 instead of HTTP 409",
      expected: "Deterministic client validation code (HTTP 409 Conflict)",
      action: "Log unhandled SQL constraint collision in server controllers.",
    },
    {
      seam: "Type Serialization Drift",
      pattern: "Numeric values returned as strings (\"24.50\" instead of 24.50)",
      expected: "Typed schema compliance across line items and aggregations",
      action: "Attach raw JSON response showing client-side NaN calculation triggers.",
    },
    {
      seam: "Preflight Failure",
      pattern: "OPTIONS preflight returns HTTP 403 Forbidden without CORS headers",
      expected: "Access-Control-Allow-Origin header returned for authorized origins",
      action: "Pinpoint API gateway proxy whitelist gaps before triaging UI defects.",
    },
  ];

  const crashMatrixHeaders = [
    "Runtime Environment",
    "Target Crash Artifact",
    "Extraction Tooling",
    "Diagnostic Finding",
  ];
  const crashMatrixAccessors = ["env", "artifact", "tooling", "finding"];
  const crashMatrixRows = [
    {
      env: "iOS Native Client",
      artifact: ".crash / ips Symbolicated Log",
      tooling: "Xcode Organizer / Console App",
      finding: "EXC_BAD_ACCESS (SIGSEGV) at memory allocation routines during payload upload.",
    },
    {
      env: "Android Native Client",
      artifact: "Tombstone / Logcat Trace",
      tooling: "Android Studio Logcat / adb bugreport",
      finding: "Application Not Responding (ANR) lock between authentication and session threads.",
    },
    {
      env: "Windows Workstation Client",
      artifact: "Minidump (.dmp)",
      tooling: "Task Manager / WinDbg / ProcDump",
      finding: "Unhandled NullReferenceException inside ReportGenerator.dll during file generation.",
    },
    {
      env: "macOS Desktop Client",
      artifact: ".ips Crash Report",
      tooling: "macOS DiagnosticReports",
      finding: "Progressive heap exhaustion culminating in memory allocation abort in CoreEngine.cpp.",
    },
  ];

  const qaPairs = [
    {
      question: "What comprises the Minimum Viable Evidence bundle for technical defects?",
      answer: "A complete bundle contains an uncropped UI capture with visible URLs and environment banners, the raw machine-readable log or payload (.har, .log, .csv), the server correlation identifier (x-request-id), and a synchronized UTC timestamp.",
    },
    {
      question: "Why does database evidence take precedence over front-end confirmations?",
      answer: "Front-end interfaces merely reflect presentation logic and can display success messages even when persistence transactions fail. Direct read-only database queries confirm whether data was committed, mutated, or silently dropped on disk.",
    },
    {
      question: "Why should API captures include full headers and status codes?",
      answer: "Client-side state machines depend on HTTP status codes to govern application routing. Capturing headers, status codes, and serialized JSON payloads isolates whether an anomaly originates in client logic, server controllers, or API contract drift.",
    },
    {
      question: "How should binary crash dumps be paired with release metadata?",
      answer: "Crash dumps store raw hexadecimal memory pointers. Translating memory addresses into readable source code lines requires pairing the compressed dump with the exact application build number, commit SHA, and release symbol files (dSYMs or PDBs).",
    },
    {
      question: "What redaction requirements apply to diagnostic attachments?",
      answer: "All bearer tokens, passwords, session cookies, and personally identifiable customer records must be replaced with [REDACTED] markers, while structural schema keys, array dimensions, and delimiters remain intact.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#cheat-files-data"
        label="🖨 Print Technical Evidence Cheat Sheet"
      />

      <article className="pcs-content" id="cheat-files-data">
        <CourseContent
          heading="📑 Technical Evidence & Telemetry Cheat Sheet"
          headingLevel="h1"
          id="technical-evidence-cheatsheet"
        >
          <p>
            Screenshots capture surface observations; technical telemetry establishes empirical
            truth. Use this capstone reference to isolate defect seams across network contracts,
            database persistence, and native process crashes.
          </p>
        </CourseContent>

        {/* 1. AttachFiles: Core Artifacts & Network Telemetry */}
        <HeroTable
          heading="📡 Network & Telemetry Artifacts (AttachFiles)"
          id="table-cheat-attach"
          colorClass="course-color"
          headers={attachMatrixHeaders}
          accessors={attachMatrixAccessors}
          rows={attachMatrixRows}
        />
        <Callout
          type="tip"
          title="Telemetric Ground Rules"
          compact
          listItems={[
            "Time alignment: Align client timestamps with server logs down to the second with UTC offset.",
            "Machine-readable formats: Attach .har, .json, and .log files rather than image captures of text.",
            "Sanitized headers: Mask Bearer tokens and session cookies while preserving correlation headers.",
          ]}
        />

        {/* 2. DBSnapshots: Persistence Layer Validation */}
        <HeroTable
          heading="🛢️ Persistence Layer Audits (DBSnapshots)"
          id="table-cheat-db"
          colorClass="course-color"
          headers={dbMatrixHeaders}
          accessors={dbMatrixAccessors}
          rows={dbMatrixRows}
        />
        <Callout
          type="tip"
          title="Database Audit Rules"
          compact
          listItems={[
            "Read-only execution: Execute queries strictly against lower-environment replicas or read-only pools.",
            "Before-and-after snapshots: Capture table rows immediately prior to and following user actions.",
            "Structured exports: Deliver query findings in structured CSV or TXT formats rather than console images.",
          ]}
        />

        {/* 3. APIReqResp: Contract Integrity */}
        <HeroTable
          heading="🧩 API Contracts & Payload Integrity (APIReqResp)"
          id="table-cheat-api"
          colorClass="course-color"
          headers={apiMatrixHeaders}
          accessors={apiMatrixAccessors}
          rows={apiMatrixRows}
        />
        <Callout
          type="tip"
          title="API Verification Standards"
          compact
          listItems={[
            "Contract boundaries: Verify schema types (e.g., numeric integers vs string decimals) in payload bodies.",
            "Semantic status codes: Enforce RFC status codes (HTTP 409 for conflicts, 422 for validation, not generic 500s).",
            "Idempotency tokens: Verify that retried POST requests carry idempotency keys to prevent duplicate records.",
          ]}
        />

        {/* 4. CrashDumps: Low-Level Process Telemetry */}
        <HeroTable
          heading="💥 Low-Level Process & Crash Dumps (CrashDumps)"
          id="table-cheat-crash"
          colorClass="course-color"
          headers={crashMatrixHeaders}
          accessors={crashMatrixAccessors}
          rows={crashMatrixRows}
        />
        <Callout
          type="tip"
          title="Crash Dump Handling"
          compact
          listItems={[
            "Build provenance: Record the exact application version, commit SHA, and architecture (x86/ARM64).",
            "Trace pre-conditions: Document atomic user actions and memory conditions leading up to process termination.",
            "Secure storage: Archive memory dumps in access-controlled repositories to safeguard runtime memory contents.",
          ]}
        />

        {/* 5. Do's & Don'ts */}
        <HeroTable
          heading="✅ Technical Evidence: Do’s & Don’ts"
          id="cheat-evidence-dodonts"
          colorClass="course-color"
          headers={["Operational Do", "Ineffective Don’t"]}
          accessors={["col1", "col2"]}
          rows={[
            {
              col1: "Export raw, machine-readable artifacts (.har, .log, .csv, .dmp).",
              col2: "Don’t screenshot text tables, terminal consoles, or SQL results.",
            },
            {
              col1: "Trace distributed calls using x-request-id and correlation tokens.",
              col2: "Don’t log defects with vague timestamps or missing timezone offsets.",
            },
            {
              col1: "Verify underlying persistence via direct read-only SQL queries.",
              col2: "Don’t assume a green UI banner guarantees committed database state.",
            },
            {
              col1: "Scrub customer PII and tokens while preserving schema structure.",
              col2: "Don’t paste raw production secrets or crop out vital error contexts.",
            },
          ]}
        />

        {/* 6. Capstone Inquiry Dialogue */}
        <PrsnUttar
          heading="Technical Evidence & Telemetry: Practitioner Reference"
          id="cheatsheet-filesdata-qa"
          qaPairs={qaPairs}
        />
      </article>
    </>
  );
}

export default memo(FilesDataCheatSheet);