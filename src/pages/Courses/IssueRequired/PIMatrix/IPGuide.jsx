import { memo } from "react";
import Heading from "@/components/Course/Heading";
import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";

function IPGuide() {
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
      scope: <strong>Function (Business Logic)</strong>,
      minor: "Medium",
      average: "Medium",
      major: "High",
      critical: "High",
      blocker: "High",
    },
    {
      scope: <strong>System (Infrastructure)</strong>,
      minor: "Medium",
      average: "High",
      major: "High",
      critical: "High",
      blocker: "High",
    },
  ];

  const scopeColumns = [
    {
      title: "UI (Presentation)",
      colorClass: "blue-c",
      content: (
        <ul>
          <li>Cosmetic or surface-level anomalies affecting visual polish.</li>
          <li>Misaligned containers, typography overflows, or missing icons.</li>
          <li>Does not block task completion or trigger network errors.</li>
        </ul>
      ),
    },
    {
      title: "UX (Interaction)",
      colorClass: "purple-c",
      content: (
        <ul>
          <li>Friction points impeding navigation flow or task efficiency.</li>
          <li>Mobile viewport unresponsiveness or jarring modal layout shifts.</li>
          <li>Unclear validation prompts causing repeated user retry cycles.</li>
        </ul>
      ),
    },
    {
      title: "Data (Integrity)",
      colorClass: "red-c",
      content: (
        <ul>
          <li>Silent data loss, schema corruption, or ledger calculation drift.</li>
          <li>Failed persistence, dropped foreign keys, or stale dirty reads.</li>
          <li>Threatens legal compliance, reporting accuracy, and customer trust.</li>
        </ul>
      ),
    },
    {
      title: "Function (Logic)",
      colorClass: "green-c",
      content: (
        <ul>
          <li>Failures in core workflows that deliver primary product value.</li>
          <li>Broken checkout buttons, payment processing stops, dead routes.</li>
          <li>Prevents users from concluding primary commercial transactions.</li>
        </ul>
      ),
    },
    {
      title: "System (Runtime)",
      colorClass: "lite-blue-c",
      content: (
        <ul>
          <li>Infrastructure outages, database connection pool exhaustion.</li>
          <li>Widespread authentication failures or unhandled container crashes.</li>
          <li>Demands immediate cross-pod engineering intervention.</li>
        </ul>
      ),
    },
  ];

  const scopeTableHeaders = [
    "Scope Layer",
    "Affected Subsystem",
    "Observable Breakdown",
    "Baseline Operational Impact",
  ];
  const scopeTableAccessors = ["layer", "subsystem", "breakdown", "impact"];
  const scopeTableRows = [
    {
      layer: "UI",
      subsystem: "Presentation Canvas",
      breakdown: "Text clipping, favicon 404s, layout spacing collision.",
      impact: "Preserves underlying state; impacts visual polish and brand credibility.",
    },
    {
      layer: "UX",
      subsystem: "Interaction Flow",
      breakdown: "Multi-step wizard reset, ambiguous error banner, sluggish transitions.",
      impact: "Creates user friction; inflates churn, drop-off rates, and support volume.",
    },
    {
      layer: "Data",
      subsystem: "Persistence & Schemas",
      breakdown: "Incorrect invoice rounding, dropped database rows, unmasked records.",
      impact: "Compromises financial ledgers, audit integrity, and regulatory compliance.",
    },
    {
      layer: "Function",
      subsystem: "Core Feature Engines",
      breakdown: "Submit action unhandled exception, export generation produces empty file.",
      impact: "Directly blocks revenue-generating user transactions.",
    },
    {
      layer: "System",
      subsystem: "Runtime Infrastructure",
      breakdown: "Gateway 502/504 errors, API deadlocks, application crash on startup.",
      impact: "Service-wide unavailability across all active client sessions.",
    },
  ];

  const severityLevelsHeaders = [
    "Severity Rating",
    "Technical Impact Definition",
    "Observable Runtime Symptom",
    "Workaround Viability",
  ];
  const severityLevelsAccessors = ["rating", "definition", "symptom", "workaround"];
  const severityLevelsRows = [
    {
      rating: "Minor",
      definition: "Aesthetic flaws or negligible anomalies.",
      symptom: "Sub-pixel misalignment, misplaced tooltip, theme contrast drift.",
      workaround: "Workaround unnecessary; system proceeds normally.",
    },
    {
      rating: "Average",
      definition: "Light functional defect causing minor friction.",
      symptom: "Unsorted list output, extra refresh needed to clear state.",
      workaround: "Simple user action clears state (page reload, re-click).",
    },
    {
      rating: "Major",
      definition: "Non-critical feature broken or data operation failed.",
      symptom: "CSV export generates incomplete rows; receipt emails fail to send.",
      workaround: "Requires complex manual workarounds or external intervention.",
    },
    {
      rating: "Critical",
      definition: "Core transactional capability unavailable.",
      symptom: "Payment gateway stalls; search index returns zero records.",
      workaround: "Zero viable workaround; primary user path blocked.",
    },
    {
      rating: "Blocker",
      definition: "Total runtime failure or security vulnerability.",
      symptom: "System-wide crash on load, database offline, exposed credentials.",
      workaround: "None; immediate hotfix deployment mandatory.",
    },
  ];

  const probabilityHeaders = [
    "Probability Tier",
    "Occurrence Frequency",
    "Observable Reproducibility",
    "Priority Modulation Rule",
  ];
  const probabilityAccessors = ["tier", "frequency", "reproducibility", "modulation"];
  const probabilityRows = [
    {
      tier: "High (Deterministic)",
      frequency: "Always occurs (100% of attempts)",
      reproducibility: "Every execution of the documented steps produces the failure.",
      modulation: "Maintains or elevates baseline matrix rating; immediate backlog priority.",
    },
    {
      tier: "Medium (Intermittent)",
      frequency: "Conditional (10% – 50% under load/timing)",
      reproducibility: "Requires specific concurrency timing, cache states, or browser viewports.",
      modulation: "Maintains matrix priority but requires telemetry tracing before code assignment.",
    },
    {
      tier: "Low (Edge Condition)",
      frequency: "Rare (< 1% of transactions)",
      reproducibility: "Requires deprecated hardware, extreme edge-data seeds, or obsolete OS.",
      modulation: "De-escalates baseline priority by one tier unless Scope is Data or System.",
    },
  ];

  const qaPairs = [
    {
      question: "Why does the matrix decouple Scope from Severity when computing Priority?",
      answer:
        "Conflating where an issue occurs with how destructive it is leads to misallocated engineering effort. A catastrophic crash in an unreleased internal admin page has high severity but isolated scope, whereas a low-severity typo on an active holiday checkout campaign carries extreme business urgency.",
    },
    {
      question: "Why do Data and System issues start at Medium priority even for Minor severity?",
      answer:
        "Data persistence and infrastructure layers govern the foundational trust of the entire software application. Minor inconsistencies in relational databases or microservice boundaries can cascade into database lockups, silent corruption, or reporting non-compliance.",
    },
    {
      question: "How does probability modulate the baseline matrix score?",
      answer:
        "Probability acts as an operational multiplier. A Critical severity defect occurring deterministically on 100% of checkouts demands immediate Blocker intervention. That same failure occurring exclusively under rare clock skew configurations on obsolete browsers de-escalates to an edge investigation without halting release pipelines.",
    },
    {
      question: "How does the Priority Guide prevent subjective arguments during triage?",
      answer:
        "The matrix provides an objective decision grid cross-referencing observable technical failure with system architecture. Instead of debating subjective frustration, the triage team identifies the affected architectural layer, verifiable runtime severity, and reproduction frequency to establish priority.",
    },
    {
      question: "When should Danger (Security) override standard matrix calculation?",
      answer:
        "Security vulnerabilities bypass standard triage priority rules. A plaintext database password printed in a DevTools console may not halt active user journeys, but the systemic risk of data exfiltration demands immediate remediation outside routine scheduling.",
    },
    {
      question: "What differentiates a Blocker from a Critical defect in this matrix?",
      answer:
        "A Critical defect disables a primary advertised feature with zero workaround (e.g., checkout returns 500 errors). A Blocker halts the entire application ecosystem, preventing login, taking down database pools, or introducing exploited remote execution vulnerabilities across all users.",
    },
  ];

  return (
    <>
      <Heading heading="Probability & Impact Prioritization Guide" id="priority-guide-title" />

      <Table
        id="priority-guide-table"
        heading="Scope by Severity Priority Matrix"
        colorClass="lite-blue-r"
        headers={matrixHeaders}
        accessors={matrixAccessors}
        rows={matrixRows}
      />

      <CourseContent
        id="priority-guide-overview"
        imageSrc="images/lms/issue/ipg/Issue-Priority-Guide.png"
        imageAlt="Software Issue Prioritization Guide"
        colorClass="lite-blue"
        heading="Prioritization Framework"
      >
        <p>
          The Software Issue Prioritization Guide establishes a deterministic,
          repeatable framework for defect triage. Triage decisions must rely on
          system architecture realities and observable facts rather than personal
          frustration or subjective opinion.
        </p>

        <p>
          Final priority (<strong>Low, Medium, High</strong>) is derived by
          cross-referencing the <strong>Issue Scope</strong> (the system
          architecture layer affected) against the <strong>Issue Severity</strong>{" "}
          (the technical disruption of the failure) modulated by <strong>Probability</strong>{" "}
          (how frequently the issue manifests).
        </p>
      </CourseContent>

      <Columns
        id="issue-scope-columns"
        heading="System Scope Architecture"
        colorClass="lite-blue-r"
        columns={scopeColumns}
      />

      <Table
        id="table-scope-subsystems"
        heading="Scope Subsystem Specifications"
        colorClass="lite-blue"
        headers={scopeTableHeaders}
        accessors={scopeTableAccessors}
        rows={scopeTableRows}
      />

      <Callout type="note" title="Issue Severity Assessment">
        <p>
          Severity measures technical impact and operational disruption
          independently of business urgency. It quantifies system damage, failure
          depth, and workaround viability across running binaries.
        </p>
      </Callout>

      <Table
        id="table-severity-levels"
        heading="Technical Severity Tiers"
        colorClass="lite-blue"
        headers={severityLevelsHeaders}
        accessors={severityLevelsAccessors}
        rows={severityLevelsRows}
      />

      <Callout type="tip" title="Probability & Reproducibility Frequency">
        <p>
          Probability evaluates failure frequency and consistency. Grounding
          occurrence rates in observable execution prevents over-indexing on rare
          edge cases while ensuring deterministic blockers receive immediate resources.
        </p>
      </Callout>

      <Table
        id="table-probability-tiers"
        heading="Reproducibility & Probability Modifiers"
        colorClass="lite-blue-r"
        headers={probabilityHeaders}
        accessors={probabilityAccessors}
        rows={probabilityRows}
      />

      <Callout type="tip" title="Triage Calculation Formula">
        <p>
          <strong>Scope Layer</strong> (Where it breaks) × <strong>Technical Severity</strong> (How bad it breaks) → <strong>Baseline Priority</strong> modulated by <strong>Probability Frequency</strong>.
        </p>
      </Callout>

      <PrsnUttar id="priority-guide-qa" qaPairs={qaPairs} />
    </>
  );
}

export default memo(IPGuide);