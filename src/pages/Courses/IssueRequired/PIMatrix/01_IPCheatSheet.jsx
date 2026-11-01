import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@/components/Course/Heading";
import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";

function IPCheatSheet() {
  const scopeColumns = [
    {
      title: "UI & UX Surfaces",
      colorClass: "blue-c",
      content: (
        <ul>
          <li><strong>UI (Presentation):</strong> Visual flaws, padding mismatches, broken icons, typography clipping.</li>
          <li><strong>UX (Interaction):</strong> Confusing paths, sluggish responses, ambiguous forms driving abandonment.</li>
        </ul>
      ),
    },
    {
      title: "Functional & Data Layers",
      colorClass: "purple-c",
      content: (
        <ul>
          <li><strong>Function (Logic):</strong> Broken submit handlers, failed exports, faulty calculations.</li>
          <li><strong>Data (Integrity):</strong> Silent write drops, schema corruption, ledger drifts, uncommitted states.</li>
        </ul>
      ),
    },
    {
      title: "System Infrastructure",
      colorClass: "red-c",
      content: (
        <ul>
          <li><strong>System (Runtime):</strong> Gateway 502/504s, deadlocked connection pools, authentication crashes.</li>
          <li><strong>Widespread Impact:</strong> Blocks entire user bases across multiple business workflows.</li>
        </ul>
      ),
    },
  ];

  const matrixHeaders = [
    "Scope Dimension",
    "Minor",
    "Average",
    "Major",
    "Critical",
    "Blocker",
  ];
  const matrixAccessors = [
    "scope",
    "minor",
    "average",
    "major",
    "critical",
    "blocker",
  ];
  const matrixRows = [
    {
      scope: <strong>UI (Presentation)</strong>,
      minor: "Low",
      average: "Low",
      major: "Medium",
      critical: "High",
      blocker: "High",
    },
    {
      scope: <strong>UX (Interaction)</strong>,
      minor: "Low",
      average: "Medium",
      major: "Medium",
      critical: "High",
      blocker: "High",
    },
    {
      scope: <strong>Data (Integrity)</strong>,
      minor: "Medium",
      average: "Medium",
      major: "High",
      critical: "High",
      blocker: "High",
    },
    {
      scope: <strong>Function (Logic)</strong>,
      minor: "Medium",
      average: "Medium",
      major: "High",
      critical: "High",
      blocker: "High",
    },
    {
      scope: <strong>System (Runtime)</strong>,
      minor: "Medium",
      average: "High",
      major: "High",
      critical: "High",
      blocker: "High",
    },
  ];

  const modifierRulesHeaders = [
    "Modifier Type",
    "Trigger Condition",
    "Priority Shift",
    "Operational Justification",
  ];
  const modifierRulesAccessors = ["type", "trigger", "shift", "justification"];
  const modifierRulesRows = [
    {
      type: "Automatic Escalation",
      trigger: "Plaintext credentials, unauthenticated routes, SQL injection.",
      shift: "Overridden to Danger (Security)",
      justification: "Systemic enterprise liability demands instant patching outside sprint queues.",
    },
    {
      type: "Automatic Escalation",
      trigger: "Regulatory breaches (ADA 508, GDPR, HIPAA) or silent data corruption.",
      shift: "Overridden to High Priority",
      justification: "Legal and balance-sheet integrity supersedes UI cosmetic status.",
    },
    {
      type: "De-escalation Modifier",
      trigger: "Deterministic failure has a simple, verified user workaround (e.g., page refresh).",
      shift: "Drops one priority tier (Major → Medium)",
      justification: "Users can complete primary business transactions without severe blockage.",
    },
    {
      type: "De-escalation Modifier",
      trigger: "Failure isolated to legacy component scheduled for deprecation in next sprint.",
      shift: "Drops to Low or Deferred",
      justification: "Avoids allocating engineering capacity to modify code that will be deleted.",
    },
    {
      type: "Boundary Lower Override",
      trigger: "Aesthetic flaws, single typos, minor border styling discrepancies.",
      shift: "Classified as Trivial",
      justification: "Batched into periodic polish sweeps; kept off active sprint boards.",
    },
  ];

  const scopeRows = [
    {
      scope: "🎨 UI (Presentation)",
      subsystem: "Presentation Canvas",
      examples: "Typos, broken icons, container spacing/alignment, missing favicon.",
      impact: "Preserves underlying state; impacts visual polish and brand credibility.",
    },
    {
      scope: "🧭 UX (Interaction)",
      subsystem: "Interaction Flow",
      examples: "Confusing paths, poor responsiveness, layout shifts, ambiguous validation.",
      impact: "Creates user friction; inflates churn, abandonment, and support tickets.",
    },
    {
      scope: "📊 Data (Integrity)",
      subsystem: "Persistence & Schemas",
      examples: "Incorrect calculations, corrupted records, failed database saves or loads.",
      impact: "Compromises financial integrity, reporting accuracy, and legal compliance.",
    },
    {
      scope: "⚙️ Function (Logic)",
      subsystem: "Core Feature Engines",
      examples: "Broken form submissions, failed export generation, broken search filters.",
      impact: "Directly blocks users from completing primary business transactions.",
    },
    {
      scope: "💻 System (Runtime)",
      subsystem: "Runtime Infrastructure",
      examples: "Server crashes, API/DB connection failures, global authentication downtime.",
      impact: "Service-wide unavailability across all active client sessions.",
    },
  ];

  const severityRows = [
    {
      severity: "🟢 Minor",
      definition: "Aesthetic flaws or negligible anomalies. Workarounds are obvious or unnecessary.",
      examples: "Minor typos, slight theme color mismatch, misplaced tooltips.",
    },
    {
      severity: "🟡 Average",
      definition: "Small defects or inconsistencies causing minor friction without blocking progress.",
      examples: "Trailing decimals in totals, list resets requiring an extra click or refresh.",
    },
    {
      severity: "🟠 Major",
      definition: "Significant non-critical failure. Workarounds require non-trivial effort.",
      examples: "Report export omits rows, receipts fail to email, secondary workflows break.",
    },
    {
      severity: "🔴 Critical",
      definition: "Core advertised functionality unavailable with zero viable workaround.",
      examples: "Payment gateway stalls, checkout returns 500 errors, search index fails.",
    },
    {
      severity: "⛔ Blocker",
      definition: "Total runtime collapse, database offline, or security vulnerability actively exploited.",
      examples: "Global crash on load, unauthenticated root access, database deadlocks.",
    },
  ];

  const priorityRows = [
    {
      priority: "🟢 Low",
      target: "Next Sprint / Maintenance Window (7–30 Days)",
      action: "Batch into scheduled polish releases without interrupting feature velocity.",
      profile: "Surface presentation flaws, non-blocking cosmetic items, minor typos.",
    },
    {
      priority: "🟡 Medium",
      target: "Active Sprint Cycle (3–7 Days)",
      action: "Absorb within dedicated maintenance buffer points of the active sprint backlog.",
      profile: "User interaction friction, non-critical calculation drift, simple workarounds.",
    },
    {
      priority: "🔴 High",
      target: "Immediate (< 24 Hours – 3 Days)",
      action: "Halt planned story delivery; assign dedicated engineering pods to deploy hotfix.",
      profile: "Production outages, broken payment checkouts, database corruption, compliance exposure.",
    },
    {
      priority: "✨ Trivial",
      target: "Routine Frontend Sweeps",
      action: "Group with recurring theme cleanup without cluttering sprint boards.",
      profile: "Cosmetic typos, brand logo deprecations, favicon absences.",
    },
    {
      priority: "⚠️ Danger (Security)",
      target: "Expedited Hotfix (< 24 Hours)",
      action: "Overrides sprint priorities immediately due to extreme systemic liability.",
      profile: "Plaintext secrets in logs, unauthenticated endpoints, SQL injection vectors.",
    },
  ];

  const qaPairs = [
    {
      question: "Why should teams rely on an objective matrix rather than subjective opinions for priority?",
      answer:
        "Subjective triage causes friction between product and engineering, often leading to inflated priorities based on client noise. Decoupling Scope from Severity and cross-referencing them ensures priority reflects empirical runtime disruption and commercial blast radius.",
    },
    {
      question: "Why do Data and System defects start at Medium priority even for Minor severity?",
      answer:
        "Data persistence and infrastructure layers are foundational to product integrity. Minor anomalies in relational tables or microservice connections can cascade into silent record corruption, deadlocks, or compliance breaches.",
    },
    {
      question: "When should Danger (Security) override standard matrix calculations?",
      answer:
        "Security vulnerabilities bypass standard sprint scheduling. Plaintext credential leaks, unauthenticated routes, or injection risks demand immediate remediation regardless of active user traffic volume.",
    },
    {
      question: "What differentiates a Critical defect from a Blocker in triage?",
      answer:
        "A Critical defect disables a core feature with no workaround (e.g., checkout fails on submit). A Blocker brings down the entire application runtime or prevents all users from logging in, demanding emergency intervention.",
    },
    {
      question: "How does codifying verified resolutions into Check Cases protect prioritization investment?",
      answer:
        "Remediating a prioritized defect expends valuable engineering capacity. Converting the verified fix into a permanent Check Case within the product map ensures future releases continuously guard that boundary against regression.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#issue-prioritization-cheatsheet"
        label="🖨 Print Issue Prioritization Cheat Sheet"
      />

      <article
        className="pcs-content"
        id="issue-prioritization-cheatsheet"
        data-testid="issue-prioritization-cheatsheet-root"
      >
        <Heading
          heading="Issue Prioritization Cheat Sheet"
          id="ip-cheatsheet-title"
        />

        <Callout type="tip" title="Prioritization Architecture">
          <p>
            An authoritative, objective framework to triage incoming defects by cross-referencing{" "}
            <strong>Scope</strong> (the architectural layer affected) against{" "}
            <strong>Severity</strong> (the technical disruption of the failure) to determine{" "}
            <strong>Final Priority</strong> (resolution SLA). Decisions remain anchored in running software
            truth and observable telemetry.
          </p>
        </Callout>

        <Columns
          id="ip-scope-columns"
          heading="Scope Layer Overview"
          colorClass="lite-blue"
          columns={scopeColumns}
        />

        <Table
          id="table-scope-severity-matrix"
          heading="Scope by Severity Priority Matrix"
          colorClass="lite-blue-r"
          headers={matrixHeaders}
          accessors={matrixAccessors}
          rows={matrixRows}
        />

        <Table
          id="table-modifier-rules"
          heading="Triage Modifiers & Override Protocols"
          colorClass="lite-blue"
          headers={modifierRulesHeaders}
          accessors={modifierRulesAccessors}
          rows={modifierRulesRows}
        />

        <Table
          id="table-scope-reference"
          heading="1. Issue Scope Reference"
          colorClass="lite-blue-r"
          headers={["Scope Layer", "Subsystem", "Observable Breakdown", "Operational Impact"]}
          accessors={["scope", "subsystem", "examples", "impact"]}
          rows={scopeRows}
        />

        <Table
          id="table-severity-reference"
          heading="2. Technical Severity Tiers"
          colorClass="lite-blue"
          headers={["Severity", "Technical Impact Definition", "Observable Examples"]}
          accessors={["severity", "definition", "examples"]}
          rows={severityRows}
        />

        <Table
          id="table-priority-reference"
          heading="3. Final Priority & Action Targets"
          colorClass="lite-blue-r"
          headers={["Priority Tier", "Target SLA Window", "Engineering Allocation Rule", "Target Profile"]}
          accessors={["priority", "target", "action", "profile"]}
          rows={priorityRows}
        />

        <Callout type="warning" title="Security & Compliance Override">
          <p>
            Vulnerabilities classified under <strong>Danger (Security)</strong> or regulatory{" "}
            <strong>Compliance Breaches</strong> override normal sprint queues. Plaintext credentials,
            unauthenticated endpoints, and legal violations demand immediate remediation regardless
            of immediate user transaction volume.
          </p>
        </Callout>

        <PrsnUttar
          id="ip-cheatsheet-qa"
          heading="Issue Prioritization Cheat Sheet"
          qaPairs={qaPairs}
        />
      </article>
    </>
  );
}

export default memo(IPCheatSheet);