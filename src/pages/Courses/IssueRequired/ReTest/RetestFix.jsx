import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function RetestFix() {
  const retestColumns = [
    {
      title: "Superficial Ticket Closure (The Weak Habit)",
      colorClass: "red-c",
      itemsAs: "ul",
      marker: "dash",
      items: [
        "Glances at the UI surface to verify the immediate error toast disappeared.",
        "Marks the card 'Fixed' without attaching runtime payloads, network traces, or SQL state.",
        "Relies on transient memory and subjective opinions like 'seems to work fine'.",
        "Omits exact environment identifiers, commit SHAs, or test data parameters.",
        "Triggers 'The Blind Pass' where underlying data corruption remains active in production.",
      ],
    },
    {
      title: "POT Empirical Re-Execution (The 360° Standard)",
      colorClass: "green-c",
      itemsAs: "ul",
      marker: "check",
      items: [
        "Re-executes original atomic reproduction steps against the verified deployed build.",
        "Attaches immutable telemetry across UI, API network seams, and SQL persistence layers.",
        "Pairs expected vs. actual observable results in concrete, deterministic terms.",
        "Redacts sensitive customer tokens and PII while preserving status codes and schemas.",
        "Produces a durable, auditable engineering record that withstands regression audits.",
      ],
    },
  ];

  const evidenceMatrixHeaders = [
    "Evidence Seam",
    "Surface Checking Trap",
    "Required POT Artifact",
    "Audit Function",
  ];

  const evidenceMatrixAccessors = [
    "seam",
    "trap",
    "artifact",
    "function",
  ];

  const evidenceMatrixRows = [
    {
      seam: "Visual Presentation (UI)",
      trap: "Attaching tightly cropped button images without address bar or system clock.",
      artifact: "Full-window screenshot showing active URL, environment tag, and timestamp.",
      function: "Confirms visual rendering, layout integrity, and execution tier parity.",
    },
    {
      seam: "Dynamic Motion / State",
      trap: "Assuming animated transitions or async loaders settled correctly.",
      artifact: "30–60 fps screen clip (under 30s) capturing baseline, trigger, and settlement.",
      function: "Proves absence of UI flutter, race conditions, or unhandled modal freezes.",
    },
    {
      seam: "Network Seam (API)",
      trap: "Relying on frontend success messages while backend services time out.",
      artifact: "Network DevTools HAR / cURL export with HTTP status and JSON response body.",
      function: "Validates API contract adherence, status codes, and payload schema matching.",
    },
    {
      seam: "Persistence Seam (DB)",
      trap: "Believing a green form toast confirms record writes to storage.",
      artifact: "Executed SQL SELECT snapshot showing persisted rows, status flags, and timestamps.",
      function: "Exposes silent database rollbacks, null foreign keys, and broken mutations.",
    },
    {
      seam: "Console & Application Logs",
      trap: "Ignoring background script errors that do not block the active screen.",
      artifact: "Clean browser console capture and container stdout/stderr log snippets.",
      function: "Proves execution finished cleanly with zero unhandled promise rejections.",
    },
  ];

  const qaPairs = [
    {
      question: "What is the core purpose of retesting a defect fix?",
      answer:
        "Retesting executes the original reproduction steps against the remediated build in the target environment to confirm whether the defect still reproduces or has been definitively eliminated across all system tiers.",
    },
    {
      question: "Why is multi-layer evidence mandatory for every defect sign-off?",
      answer:
        "A pass without evidence is merely an unverified opinion. Capturing immutable artifacts creates an auditable record that allows future reviewers, auditors, and release engineers to trust ticket sign-off months later without re-investigation.",
    },
    {
      question: "What specific artifacts must accompany a retest pass?",
      answer:
        "Full-screen uncropped screenshots, focused video clips for dynamic transitions, API request and response JSON payloads, direct SQL query outputs, and container or browser console logs with sensitive data redacted.",
    },
    {
      question: "When should artifacts be captured during the retest cycle?",
      answer:
        "Telemetry must be captured at the exact moment of execution. Gathering screenshots or logs retroactively from memory or different environments invalidates run context and introduces false assumptions.",
    },
    {
      question: "What common documentation pitfalls compromise retest credibility?",
      answer:
        "Failing to record active build SHAs, submitting cropped screenshots lacking URL context, declaring 'works as expected' without comparative actual data, and omitting database checks when mutations occur.",
    },
    {
      question: "How does the POT prevent 'The Blind Pass' during retest execution?",
      answer:
        "The Blind Pass is prevented by inspecting the full 360° stack: validating that the UI rendered the update, confirming the network request resolved with HTTP 200/201, and querying the database directly to verify record persistence.",
    },
    {
      question: "How should sensitive customer data or credentials be handled in attached evidence?",
      answer:
        "Personally Identifiable Information (PII), live credit card numbers, and production authorization tokens must be redacted or masked. Verification relies on synthetic test data seeded in lower tiers rather than handling raw customer secrets.",
    },
    {
      question: "What happens if a fix resolves the primary symptom but triggers a console exception?",
      answer:
        "The ticket is not signed off as fixed. An unhandled exception or failed background worker indicates incomplete remediation, requiring the practitioner to log the stack trace and return the ticket to engineering.",
    },
    {
      question: "Why should expected and actual results be paired explicitly in the retest record?",
      answer:
        "Explicit pairing demonstrates empirical contrast. Comparing what the specification demanded against what the running binary produced proves the evaluation was grounded in observable facts rather than passive assumptions.",
    },
    {
      question: "How does thorough retest documentation protect the engineering team during regressions?",
      answer:
        "When an issue resurfaces months later, auditable retest notes prove whether the defect is a true regression or a fix that never settled properly, directing remediation to the exact code commit responsible.",
    },
  ];

  return (
    <>
      <Heading heading="Retest the Fix" id="retest-the-fix-root" />

      <CourseContent
        imageSrc="images/lms/issue/retest/RetestFix.png"
        imageAlt="Retesting the fix"
        heading="Retest the Fix"
        colorClass="lite-blue-r"
        id="retest-the-fix"
      >
        <p>
          Once code remediation deploys to the designated environment, the
          practitioner must replay the original reproduction steps against the
          running binary. This is the core of retesting: verifying whether the
          failure condition remains live or has been eliminated from the
          runtime environment. The focus extends beyond passive observation to
          capturing immutable evidence proving the system behaves correctly.
        </p>

        <p>
          A verification that claims to pass without attached telemetry is
          merely an unverified opinion. Months later, context fades and team
          members rotate; unrecorded assumptions leave tickets defenseless
          during regression audits. Capturing concrete proof—full-window
          screenshots, focused clips, API payload logs, and database
          snapshots—creates a permanent engineering record. This transforms a
          status transition into an auditable artifact that release managers,
          developers, and auditors can verify independently.
        </p>

        <h4>Core Re-Execution Protocols:</h4>
        <ul>
          <li>
            <strong>Replay Baseline Steps:</strong> Re-run the exact sequential
            reproduction path on the verified target build.
          </li>
          <li>
            <strong>Pair Observed Realities:</strong> Compare actual runtime
            behavior against documented expected criteria in concrete,
            deterministic terms.
          </li>
          <li>
            <strong>Capture 360° Telemetry:</strong> Collect artifacts directly
            from the active session: full UI captures, network payloads, console
            logs, and database records.
          </li>
          <li>
            <strong>Multi-Seam Verification:</strong> Combine complementary
            evidence sources (such as an API payload alongside a database SQL
            result) for state-altering transactions.
          </li>
          <li>
            <strong>Capture Concurrently:</strong> Record telemetry during test
            execution rather than attempting to reconstruct artifacts after the
            session terminates.
          </li>
        </ul>

        <Callout type="danger" title="Evidence Over Opinion">
          A defect marked &quot;Fixed&quot; without attached artifacts is
          merely an opinion. Attaching runtime proof makes sign-offs durable and
          preserves verification integrity across the product lifecycle.
        </Callout>

        <Callout type="warning" title="Context Integrity">
          Cropped screenshots lacking URLs, build headers, or timestamps fail to
          serve as engineering proof. Evidence must remain tied to explicit
          environment parameters to remain reproducible.
        </Callout>
      </CourseContent>

      <Columns
        heading="Retest Execution Paradigms"
        id="retest-execution-paradigms"
        colorClass="lite-blue"
        columns={retestColumns}
      />

      <Table
        heading="Full-Stack Evidence Matrix"
        id="full-stack-evidence-matrix"
        colorClass="lite-blue-r"
        headers={evidenceMatrixHeaders}
        accessors={evidenceMatrixAccessors}
        rows={evidenceMatrixRows}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/SRetestFix.png"
        imageAlt="Story about a vanishing bug with no evidence"
        heading="Story: The Vanishing Bug"
        colorClass="story-course"
        id="story-retest-the-fix"
      >
        <p>
          A defect was reported in a report export service: downloading
          financial statements as CSVs generated corrupted text encoding. The
          developer patched the character conversion module and moved the
          ticket to <strong>Ready for Retest</strong>.
        </p>
        <p>
          The verifier triggered the export in the QA tier, opened the file in a
          local spreadsheet viewer, saw legible characters, and transitioned the
          card to <strong>Fixed</strong> without attaching the generated file,
          the network response payload, or the dataset parameters used.
        </p>
        <p>
          Two release cycles later, an enterprise customer reported corrupted
          exports during monthly close. When triage investigated the historical
          ticket, zero artifacts existed—no environment commit hash, no seed
          identifiers, and no attached CSV samples. The team could not
          distinguish between a new regression and an incomplete original fix,
          forcing developers to rebuild the investigation from scratch and
          halting the release pipeline.
        </p>

        <Callout type="warning" title="The Phantom Fix">
          Certifying a fix without preserving runtime evidence leaves future
          engineering cycles blind when related failures emerge in production.
        </Callout>

        <Callout type="info" title="Operational Takeaway">
          Without telemetry artifacts, retesting remains invisible. Durable
          evidence validates software stability today and defends engineering
          decisions tomorrow.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Retest the Fix"
        id="retest-fix-qacontent"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(RetestFix);