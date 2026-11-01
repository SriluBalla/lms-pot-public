import PrintButton from "@/components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function RetestCheatSheet() {
  const summaryColumns = [
    {
      title: "Core Verification Principles",
      colorClass: "green-c",
      content: (
        <ul>
          <li>
            <strong>Empirical Ground Truth:</strong> Running binaries dictate
            reality; ticket descriptions and PR comments are unverified hypotheses.
          </li>
          <li>
            <strong>The 360° Evidence Standard:</strong> Sign-offs require
            telemetry across presentation, network payloads, and SQL persistence.
          </li>
          <li>
            <strong>Second-Signature Accountability:</strong> Non-reporter
            verifications carry complete ownership; verification creates an
            immutable audit trail.
          </li>
          <li>
            <strong>Zero Unilateral Drift:</strong> Behavioral deviations belong
            to Product Ownership; testers never approve UI/UX mutations in isolation.
          </li>
        </ul>
      ),
    },
    {
      title: "Practitioner Traps to Avoid",
      colorClass: "red-c",
      content: (
        <ul>
          <li>
            <strong>The Blind Pass:</strong> Certifying a green UI toast while
            underlying database mutations drop or roll back silently.
          </li>
          <li>
            <strong>Transient Memory Reliance:</strong> Skipping baseline pre-fix
            reproduction and relying on fading mental recall.
          </li>
          <li>
            <strong>Vague Status Annotations:</strong> Entering bare comments like
            “works now” without commit hashes, logs, or test data.
          </li>
          <li>
            <strong>Premature Status Advancement:</strong> Marking tickets Fixed
            while adjacent regressions, latency spikes, or Staging mismatches
            remain active.
          </li>
        </ul>
      ),
    },
  ];

  const goldenRulesRows = [
    {
      rule: "Evidence First",
      explanation:
        "Every status update requires fresh, timestamped runtime telemetry (screenshots, network HARs, database snapshots, server logs). Prior run artifacts do not validate current deployment builds.",
    },
    {
      rule: "Never Decide Alone",
      explanation:
        "Escalate behavioral mutations, layout alterations, or specification ambiguities directly to the Product Owner (POT) for authoritative sign-off.",
    },
    {
      rule: "Retain Open on Doubt",
      explanation:
        "Leaving a ticket Open signals systemic instability, halts false release confidence, and maintains engineering focus until parity is established.",
    },
    {
      rule: "Isolate Linked Defects",
      explanation:
        "Create dedicated, cross-linked defect records for regressions or peripheral side effects to maintain independent root-cause traceability.",
    },
    {
      rule: "Declare Environment Parity",
      explanation:
        "Explicitly record environment tiers, image tags, commit hashes, and database migration levels for all passing and failing runs.",
    },
    {
      rule: "Fix ≠ Product Stability",
      explanation:
        "Eliminating the isolated failure symptom does not confirm subsystem stability. Audit the blast radius across upstream and downstream seams.",
    },
    {
      rule: "Side Effects Are First-Class Defects",
      explanation:
        "Performance latency, N+1 query storms, logging floods, and accessibility regressions must be logged as independent defects rather than buried in comments.",
    },
    {
      rule: "Timestamp Build Boundaries",
      explanation:
        "Record the exact deployment version, database migration timestamp, and feature toggle state to accelerate developer root-cause isolation.",
    },
    {
      rule: "Shared Accountability",
      explanation:
        "Verification engineers surface verifiable facts; product management and systems architecture decide release risk and remediation priority.",
    },
    {
      rule: "Integrity Over Delivery Dates",
      explanation:
        "Never transition a ticket to Fixed to satisfy arbitrary sprint deadlines. Production stability and auditable proof outrank velocity metrics.",
    },
  ];

  const executionLifecycleRows = [
    {
      step: "1. Revisit the Ticket",
      actions: (
        <ul>
          <li>Audit description, stack traces, and attached payload dumps.</li>
          <li>Review PR discussions, commit diffs, and developer comments.</li>
          <li>Identify baseline failure conditions and required seed entities.</li>
          <li>
            Determine operational impact: revenue, relational integrity, or
            compliance.
          </li>
        </ul>
      ),
    },
    {
      step: "2. Confirm Remediation Scope",
      actions: (
        <ul>
          <li>Inspect Git diffs for modified controllers, services, and queries.</li>
          <li>Define deterministic in-scope versus out-of-scope boundaries.</li>
          <li>Identify schema migrations, seed scripts, and configuration flags.</li>
          <li>Establish exact boundary invariants (what must remain unchanged).</li>
        </ul>
      ),
    },
    {
      step: "3. Refresh Memory via Reproduction",
      actions: (
        <ul>
          <li>
            Recreate the baseline defect on an unpatched branch or sibling tier.
          </li>
          <li>Capture pre-fix failure telemetry to establish empirical contrast.</li>
          <li>
            Inspect transport layers: WebSockets, polling loops, background jobs.
          </li>
        </ul>
      ),
    },
    {
      step: "4. Verify Target Environment",
      actions: (
        <ul>
          <li>Audit commit SHAs, image tags, and target deployment tiers.</li>
          <li>Validate active feature toggles, environment variables, and endpoints.</li>
          <li>Verify CDN cache invalidation and reverse proxy routing.</li>
        </ul>
      ),
    },
    {
      step: "5. Seed Deterministic Data",
      actions: (
        <ul>
          <li>Seed valid entities matching exact original failure parameters.</li>
          <li>
            Record test keys: account IDs, transaction UUIDs, and voucher codes.
          </li>
          <li>Audit relational rows, role permissions, and balance constraints.</li>
        </ul>
      ),
    },
    {
      step: "6. Execute Retest & Capture 360° Proof",
      actions: (
        <ul>
          <li>Replay baseline steps against the running deployment binary.</li>
          <li>Pair observable Expected versus Actual results deterministically.</li>
          <li>
            Capture 360° proof: full-window UI, network HARs, and SQL snapshots.
          </li>
          <li>Redact customer secrets and PII while retaining schema codes.</li>
        </ul>
      ),
    },
    {
      step: "7. Audit Blast Radius & Dependencies",
      actions: (
        <ul>
          <li>Inspect upstream caller services and downstream event consumers.</li>
          <li>
            Execute boundary invariants and negative constraints (what must not
            occur).
          </li>
          <li>Run targeted regression Check Cases across adjacent workflows.</li>
        </ul>
      ),
    },
    {
      step: "8. Evaluate Non-Functional Metrics",
      actions: (
        <ul>
          <li>Performance: page load latency, TTFB, and database query costs.</li>
          <li>Accessibility: keyboard trapping, ARIA roles, and contrast.</li>
          <li>Security/Privacy: zero token or credential leakage in server logs.</li>
          <li>Monitoring: confirm absence of unhandled exceptions or error spikes.</li>
        </ul>
      ),
    },
    {
      step: "9. Document Telemetry Meticulously",
      actions: (
        <ul>
          <li>
            Record precise execution steps, environment identifiers, and seed IDs.</li>
          <li>Attach artifacts concurrently during execution—never retroactively.</li>
          <li>Structure notes for technical auditability months after release.</li>
        </ul>
      ),
    },
    {
      step: "10. Transition Ticket & Notify Stakeholders",
      actions: (
        <ul>
          <li>Assign deterministic ticket status backed by complete evidence.</li>
          <li>Establish bidirectional links between defect cards and pull requests.</li>
          <li>Alert development leads and product owners to status transitions.</li>
        </ul>
      ),
    },
  ];

  const fullStackTelemetryRows = [
    {
      seam: "Visual Presentation (UI)",
      trap: "Attaching cropped button captures lacking URL bars or timestamps.",
      artifact:
        "Full-window screenshot displaying viewport URL, build tag, and system clock.",
      function:
        "Proves visual layout settlement, component mounting, and environment origin.",
    },
    {
      seam: "Dynamic Motion / State",
      trap: "Assuming asynchronous loaders, modals, or page transitions settled.",
      artifact:
        "Focused 30–60 fps recording (<30s) capturing initial state, trigger, and settlement.",
      function:
        "Exposes modal freezing, visual flutter, and client-side race conditions.",
    },
    {
      seam: "Network Seam (API)",
      trap: "Relying on client-side success toasts while API payloads fail in background.",
      artifact:
        "Network DevTools HAR / cURL export with HTTP response headers and JSON body.",
      function:
        "Validates API contract adherence, schema serialization, and status codes.",
    },
    {
      seam: "Persistence Seam (DB)",
      trap: "Assuming UI submission confirms record insertion to database storage.",
      artifact:
        "Executed SQL SELECT output showing row values, status flags, and timestamps.",
      function:
        "Reveals silent database rollbacks, broken mutations, and null foreign keys.",
    },
    {
      seam: "Application Logs",
      trap: "Ignoring background console errors that do not block visual rendering.",
      artifact:
        "Clean browser console export and container stdout/stderr log snippets.",
      function:
        "Confirms zero unhandled promise rejections or backend worker crashes.",
    },
  ];

  const nonReporterEssentialsRows = [
    {
      area: "Strategic Purpose",
      actions: (
        <ul>
          <li>Independent evaluation eliminates author confirmation bias.</li>
          <li>Preserves release velocity during reporter absence or rotation.</li>
          <li>Provides an objective audit trail meeting compliance standards.</li>
          <li>Prevents flawed closures originating from vague initial tickets.</li>
        </ul>
      ),
    },
    {
      area: "Core Execution Path",
      actions: (
        <ul>
          <li>
            Revisit ticket: description, stack traces, and linked pull requests.
          </li>
          <li>Reproduce baseline failure on unpatched tier to verify symptoms.</li>
          <li>Retest against verified remediated build using fresh seed data.</li>
          <li>Audit sibling features and regression blast radius.</li>
          <li>Capture 360° telemetry: full UI, network payloads, and SQL rows.</li>
          <li>Update ticket status with explicit ownership notes.</li>
        </ul>
      ),
    },
    {
      area: "Enhanced Responsibilities",
      actions: (
        <ul>
          <li>
            <strong>Re-Document Steps:</strong> Restructure unclear reproduction
            steps into deterministic, atomic movements.
          </li>
          <li>
            <strong>Handle Ownership Explicitly:</strong> Tag original reporter if
            active; declare independent ownership if absent.
          </li>
          <li>
            <strong>Assume Signature Liability:</strong> Mark Fixed only upon
            personal verification; the validator's signature carries total release liability.
          </li>
        </ul>
      ),
    },
  ];

  const reporterScenariosRows = [
    {
      scenario: "Reporter Available",
      protocol: (
        <ul>
          <li>Tag reporter prior to execution declaring verification intent.</li>
          <li>Request context on edge cases; record confirmation on the ticket.</li>
          <li>Declare operational ownership upon status transition to Fixed.</li>
        </ul>
      ),
      risks: (
        <ul>
          <li>Omitting tags leads to conflicting evaluations and triage drag.</li>
          <li>Passive agreement without fresh runtime verification.</li>
        </ul>
      ),
    },
    {
      scenario: "Reporter Unavailable / Departed",
      protocol: (
        <ul>
          <li>Record reporter unavailability formally in ticket history.</li>
          <li>
            Reconstruct steps and data requirements from code commits and schema diffs.
          </li>
          <li>
            Attach exhaustive telemetry proving remediation across all tiers.
          </li>
        </ul>
      ),
      risks: (
        <ul>
          <li>Relying on obsolete ticket text without validating database state.</li>
          <li>Weak verification that fails downstream regression audits.</li>
        </ul>
      ),
    },
    {
      scenario: "Reporter is Customer / External Client",
      protocol: (
        <ul>
          <li>Treat internal verification as the definitive certification.</li>
          <li>
            Structure summary notes in clear, non-technical business language.
          </li>
          <li>
            Retain detailed technical telemetry (SQL, HARs, logs) in internal tabs.
          </li>
        </ul>
      ),
      risks: (
        <ul>
          <li>Exposing raw internal stack traces or database names externally.</li>
          <li>Omitting deterministic seed data, leading to customer re-disputes.</li>
        </ul>
      ),
    },
  ];

  const segregatedTeamsWorkflowRows = [
    {
      step: "1. Inspect Engineering Documentation",
      protocol: (
        <ul>
          <li>
            Audit PR summaries, modified files, unit tests, commit logs, and
            deployment notes.
          </li>
          <li>
            Identify feature toggles, database migration files, and service routing.
          </li>
        </ul>
      ),
      rationale:
        "Developer notes provide technical clues rather than final conclusions. Translate code diffs into user journeys.",
    },
    {
      step: "2. Reconstruct Blast Radius",
      protocol: (
        <ul>
          <li>Define precise expected runtime behavior.</li>
          <li>
            Map boundary blast radius: upstream callers, downstream services,
            shared schemas.
          </li>
          <li>Document invariant system constraints (what must not change).</li>
        </ul>
      ),
      rationale:
        "Prevents superficial verification while avoiding over-testing unrelated subsystems.",
    },
    {
      step: "3. Validate Execution Access",
      protocol: (
        <ul>
          <li>
            Confirm exact entry routes, role permissions, and feature flags.
          </li>
          <li>
            Clarify routing or seed data ambiguities early with tech leads.
          </li>
        </ul>
      ),
    },
    {
      step: "4. Ground the Operational Driver",
      protocol: (
        <ul>
          <li>
            Classify root driver: unhandled crash, schema corruption, security,
            or UI.
          </li>
          <li>
            Align testing depth with risk (e.g., database fixes require schema
            and export auditing).
          </li>
        </ul>
      ),
      rationale:
        "Directs deep forensic investigation toward high-risk architectural failure points.",
    },
    {
      step: "5. Retest with Multi-Tier Telemetry",
      protocol: (
        <ul>
          <li>Replay baseline steps; contrast Expected versus Actual results.</li>
          <li>
            Capture 360° proof: full UI captures, network payloads, SQL records,
            and logs.
          </li>
          <li>
            Probe adjacent modules even when developer comments claim isolation.
          </li>
        </ul>
      ),
      rationale:
        "Running binaries dictate system truth; immutable telemetry enables rigorous compliance audits.",
    },
    {
      step: "6. Close the Feedback Loop",
      protocol: (
        <ul>
          <li>
            Reference corresponding Git commit hashes and pull requests in
            retest notes.
          </li>
          <li>Attach forensic telemetry directly at the validation point.</li>
          <li>
            Document matching invariants and unexpected behavioral deviations
            clearly.
          </li>
        </ul>
      ),
      rationale:
        "Constructs an immutable engineering record across distributed release cycles.",
    },
  ];

  const translationGuideRows = [
    {
      dev: "PR summary & commits",
      tester:
        "What changed and why → Which functional user flows and business rules must reflect this change?",
    },
    {
      dev: "Files touched",
      tester:
        "System surface area → UI components, API routes, and DB tables requiring blast-radius verification.",
    },
    {
      dev: "Tests added / modified",
      tester:
        "Developer critical assumptions → Identify missing edge conditions, null boundaries, and integration gaps.",
    },
    {
      dev: "PR review comments",
      tester:
        "Architectural risk discussions → Target probes directly at disputed edge cases and performance boundaries.",
    },
    {
      dev: "Deployment / release notes",
      tester:
        "Flags, configs, migrations, rollouts → Exact runtime infrastructure to configure before initiating execution.",
    },
  ];

  const statusMatrixRows = [
    {
      scenario: "Closed in Lower Environment",
      status: "Closed",
      actions: (
        <ul>
          <li>
            Confirm defect was introduced, identified, and resolved strictly
            within isolated branch or tier.
          </li>
          <li>
            Verify zero exposure in higher tiers (Staging, UAT, Production).
          </li>
          <li>
            Attach verification telemetry and document formal rationale for
            halting upstream promotion.
          </li>
          <li>
            Tag ticket metadata (e.g., <code>env:QA</code>,{" "}
            <code>scope:feature-branch</code>, <code>no-prod-impact</code>).
          </li>
        </ul>
      ),
    },
    {
      scenario: "Issue Not Resolved",
      status: "Re-Open / Not Fixed",
      actions: (
        <ul>
          <li>
            Attach fresh, timestamped runtime telemetry proving failure
            persistence.
          </li>
          <li>Record exact deployment build hash, environment tier, and seed data.</li>
          <li>Tag owning developer directly to restore remediation focus.</li>
        </ul>
      ),
    },
    {
      scenario: "Behavior Changed After Fix",
      status: "In Testing",
      actions: (
        <ul>
          <li>
            Escalate immediately to Developer and Product Owner (POT) for
            review.
          </li>
          <li>
            Provide side-by-side comparative evidence of Baseline versus New
            behavior.
          </li>
          <li>
            Hold status in In Testing until product leadership confirms
            architectural acceptance.
          </li>
        </ul>
      ),
    },
    {
      scenario: "Issue Resolved",
      status: "Fixed",
      actions: (
        <ul>
          <li>
            Verify primary defect and integrated boundaries pass without
            regressions.
          </li>
          <li>
            Attach 360° proof: full-window UI captures, network payloads, and DB
            snapshots.
          </li>
          <li>
            Promote ticket to upstream deployment pipelines with verified confidence.
          </li>
        </ul>
      ),
    },
    {
      scenario: "Issue Resolved with Regressions",
      status: "Open / In Testing",
      actions: (
        <ul>
          <li>
            Log distinct defect tickets for regressions and cross-link to the
            parent ticket.
          </li>
          <li>
            Keep parent defect Open until holistic subsystem stability is
            proven.
          </li>
          <li>Attach isolated reproduction traces to each linked record.</li>
        </ul>
      ),
    },
    {
      scenario: "Environment Drift Failure",
      status: "Open",
      actions: (
        <ul>
          <li>
            Reassign to Development; alert DevOps if deployment drift is
            isolated.
          </li>
          <li>
            Attach side-by-side comparative telemetry (QA pass vs Stage failure).
          </li>
          <li>
            Document environmental deltas: DB migrations, feature flags, and
            network routes.
          </li>
        </ul>
      ),
    },
    {
      scenario: "Performance Degradation After Fix",
      status: "In Testing / Needs Review",
      actions: (
        <ul>
          <li>
            Escalate observed latency breaches to product and release
            stakeholders.
          </li>
          <li>Log an autonomous linked performance regression defect.</li>
          <li>
            Attach comparative metrics: waterfall traces, TTFB, query timings.
          </li>
        </ul>
      ),
    },
    {
      scenario: "UI Resolved, Backend Broken",
      status: "Open",
      actions: (
        <ul>
          <li>
            Keep UI ticket Open; create and cross-link a backend-specific defect.
          </li>
          <li>
            Attach server logs, database mutations, and failed API response
            payloads.
          </li>
          <li>
            Mandate end-to-end integration pass before permitting closure.
          </li>
        </ul>
      ),
    },
    {
      scenario: "Multi-Party Validation",
      status: "In Testing",
      actions: (
        <ul>
          <li>
            Mandate dual sign-off (Reporter and Non-Reporter / POT and Lead
            Developer).
          </li>
          <li>
            Attach independent verification artifacts across varied test accounts.
          </li>
          <li>
            Transition to Fixed only after all required sign-offs are formally logged.
          </li>
        </ul>
      ),
    },
  ];

  const qaPairs = [
    {
      question:
        "What core mindset distinguishes the POT verification standard from conventional QA checking?",
      answer:
        "Conventional checking relies on shallow UI toasts and assumes ticket text is complete. The POT operates as an empirical investigator: inspecting code diffs, recreating baseline failure states on unpatched builds, and collecting immutable 360° telemetry across UI, API, and SQL tiers before signing off.",
    },
    {
      question:
        "Why is closing a defect in a lower environment without upstream promotion valid?",
      answer:
        "When an issue was introduced, identified, and remediated strictly within an isolated feature branch or lower test tier, and never existed in staging or production binaries, promoting the fix creates unnecessary build churn and release risk.",
    },
    {
      question:
        "What constitutes a 'Blind Pass' during retest execution?",
      answer:
        "A Blind Pass occurs when client-side UI renders a green success toast or clean redirect while underlying network requests time out, backend exceptions drop, or database mutations fail to commit to disk storage.",
    },
    {
      question:
        "How is behavioral drift handled when a bug fix changes existing workflows?",
      answer:
        "Hold the ticket in In Testing status, attach side-by-side comparative evidence contrasting baseline and modified behavior, and escalate to the Product Owner. Testers never decide business acceptance unilaterally.",
    },
    {
      question:
        "Why must a non-reporter re-document steps and assume full signature liability?",
      answer:
        "When marking Fixed, the validator assumes complete accountability for release safety. Re-documenting vague steps and attaching fresh runtime artifacts guarantees the verification record stands up during future audits.",
    },
    {
      question:
        "What operational response is required when a fix passes in QA but fails in Staging?",
      answer:
        "Revert ticket status to Open under Development ownership and alert DevOps. Interrogate the environment diff matrix: compare Git commit SHAs, database migration versions, dynamic feature toggles, and API routing.",
    },
    {
      question:
        "When an issue fix introduces secondary regressions, why must the original defect remain Open?",
      answer:
        "Marking Fixed signals release readiness. If the code remediation broke integrated paths, the delivery increment is unstable. Keeping the original ticket open prevents false confidence during release planning.",
    },
    {
      question:
        "What happens to verified issue reproduction paths once remediation deploys to production?",
      answer:
        "The verified steps are codified into a living Check Case committed to the product regression suite, ensuring the resolved edge case is permanently defended against silent future regressions.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#cheat-retest"
        label="🖨 Print Retest & Regression Reference"
      />

      <article
        className="pcs-content"
        id="cheat-retest"
        data-testid="retest-cheatsheet-root"
      >
        <Heading
          heading="Retest & Regression Executive Reference"
          id="cheat-retest-title"
        />

        <Callout type="tip" compact>
          <strong>Practitioner Reference:</strong> Comprehensive operational
          field manual governing ticket re-execution, forensic telemetry
          standards, non-reporter signature liabilities, and deterministic
          state transitions under the POT™ framework.
        </Callout>

        <Columns
          heading="Core Standards & Antipatterns"
          id="retest-standards-columns"
          colorClass="lite-blue"
          columns={summaryColumns}
        />

        <Table
          heading="Golden Rules for Regression Handling"
          id="regression-golden-rules-table"
          colorClass="lite-blue-r"
          headers={["Operational Rule", "Empirical Standard"]}
          accessors={["rule", "explanation"]}
          rows={goldenRulesRows}
        />

        <Table
          heading="Retesting Execution Lifecycle"
          id="retest-checklist-table"
          colorClass="lite-blue"
          headers={["Lifecycle Phase", "Mandatory Engineering Protocols"]}
          accessors={["step", "actions"]}
          rows={executionLifecycleRows}
        />

        <Table
          heading="Full-Stack 360° Telemetry Matrix"
          id="full-stack-telemetry-matrix"
          colorClass="lite-blue-r"
          headers={[
            "Architecture Seam",
            "Checking Habit Trap",
            "Mandatory POT Artifact",
            "Audit Function",
          ]}
          accessors={["seam", "trap", "artifact", "function"]}
          rows={fullStackTelemetryRows}
        />

        <Table
          heading="Non-Reporter Retesting Essentials"
          id="non-reporter-essentials"
          colorClass="lite-blue"
          headers={["Core Dimension", "Operational Protocols"]}
          accessors={["area", "actions"]}
          rows={nonReporterEssentialsRows}
        />

        <Table
          heading="Handling Reporter Scenarios"
          id="non-reporter-scenarios"
          colorClass="lite-blue-r"
          headers={[
            "Reporter Scenario",
            "Verification Protocol",
            "Downstream Risks",
          ]}
          accessors={["scenario", "protocol", "risks"]}
          rows={reporterScenariosRows}
        />

        <Callout type="tip" title="The Second-Signature Mindset" compact>
          Non-reporter validation operates as a neutral, independent
          second-signature audit. Verifying a fix binds personal liability to
          the ticket sign-off; accountability rests entirely on attached
          telemetry rather than past comment threads.
        </Callout>

        <Table
          heading="Segregated Teams Workflow"
          id="segregated-teams-steps"
          colorClass="lite-blue"
          headers={["Workflow Phase", "Operational Protocol", "Systemic Value"]}
          accessors={["step", "protocol", "rationale"]}
          rows={segregatedTeamsWorkflowRows}
        />

        <Table
          heading="Translation Guide: Dev Artifacts to Tester Probes"
          id="segregated-translation-guide"
          colorClass="lite-blue-r"
          headers={["Developer Artifact", "Forensic Tester Translation"]}
          accessors={["dev", "tester"]}
          rows={translationGuideRows}
        />

        <Table
          heading="Retest Status State Matrix"
          id="status-outcomes-retest"
          colorClass="lite-blue"
          headers={[
            "Evaluation Scenario",
            "Assigned Status",
            "Mandatory Verification Actions",
          ]}
          accessors={["scenario", "status", "actions"]}
          rows={statusMatrixRows}
        />

        <Callout type="warning" title="Ticket Status Governance" compact>
          Ticket status communicates systemic stability and deployment
          clearance—it is an operational contract, not an administrative label.
          Every status transition mandates fresh, reproducible runtime telemetry
          tied to immutable build identifiers.
        </Callout>

        <PrsnUttar
          heading="Retest & Regression Executive Reference"
          id="retest-cheatsheet-qa"
          qaPairs={qaPairs}
        />
      </article>
    </>
  );
}

export default memo(RetestCheatSheet);