import { memo } from "react";
import Heading from "@/components/Course/Heading";
import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";

function FinalPriority() {
  const priorityActionColumns = [
    {
      title: "Low Priority",
      colorClass: "lite-blue-c",
      content: (
        <ul>
          <li><strong>Cadence:</strong> Next release cycle or routine maintenance window (7–30 days).</li>
          <li><strong>Impact:</strong> Aesthetic inconsistencies, minor non-blocking UI/UX padding flaws.</li>
          <li><strong>Execution Rule:</strong> Batched into scheduled frontend sweeps to prevent sprint distraction.</li>
        </ul>
      ),
    },
    {
      title: "Medium Priority",
      colorClass: "purple-c",
      content: (
        <ul>
          <li><strong>Cadence:</strong> Active sprint iteration (3–7 days).</li>
          <li><strong>Impact:</strong> User journey friction, confusing validation banners, manual workarounds.</li>
          <li><strong>Execution Rule:</strong> Reserved capacity allocated within the committed engineering sprint.</li>
        </ul>
      ),
    },
    {
      title: "High Priority",
      colorClass: "red-c",
      content: (
        <ul>
          <li><strong>Cadence:</strong> Immediate remediation (under 24 hours to 3 days).</li>
          <li><strong>Impact:</strong> Production outages, data corruption, broken revenue transactions, legal breaches.</li>
          <li><strong>Execution Rule:</strong> Pauses non-critical feature work; triggers immediate engineering assignment.</li>
        </ul>
      ),
    },
  ];

  const derivationStepsHeaders = [
    "Step",
    "Derivation Phase",
    "Triage Evaluation Rule",
    "Observable Output",
  ];
  const derivationStepsAccessors = ["step", "phase", "rule", "output"];
  const derivationStepsRows = [
    {
      step: "01",
      phase: "Locate Scope Layer",
      rule: "Identify the lowest compromised architectural layer (UI, UX, Data, Function, System).",
      output: "Select matrix row coordinate.",
    },
    {
      step: "02",
      phase: "Evaluate Severity",
      rule: "Determine technical disruption depth and workaround viability (Minor to Blocker).",
      output: "Select matrix column coordinate.",
    },
    {
      step: "03",
      phase: "Check Probability",
      rule: "Assess whether failure is deterministic (100%), intermittent, or rare edge case.",
      output: "Confirm or modulate baseline cell priority.",
    },
    {
      step: "04",
      phase: "Apply Context Label",
      rule: "Check for legal compliance, security risks, or production deployment blockers.",
      output: "Trumps or confirms final operational SLA window.",
    },
  ];

  const workedExamplesHeaders = [
    "Scenario",
    "Scope × Severity",
    "Probability",
    "Context Label",
    "Final Resolution SLA",
  ];
  const workedExamplesAccessors = ["scenario", "coordinates", "probability", "label", "sla"];
  const workedExamplesRows = [
    {
      scenario: "Typo in deep settings modal description",
      coordinates: "UI × Minor",
      probability: "High (Deterministic)",
      label: "None (Routine)",
      sla: "Low Priority (7–30 Days / Scheduled Sweep)",
    },
    {
      scenario: "Silent decimal rounding drift in ledger invoice generation",
      coordinates: "Data × Major",
      probability: "Medium (Intermittent / Specific Totals)",
      label: "compliance, data-integrity",
      sla: "High Priority (< 24 Hours / Immediate Hotfix)",
    },
    {
      scenario: "Checkout form resets input values on card validation error",
      coordinates: "UX × Average",
      probability: "High (Deterministic)",
      label: "ux-friction",
      sla: "Medium Priority (3–7 Days / Current Sprint)",
    },
    {
      scenario: "Database connection pool exhausted under 500 concurrent users",
      coordinates: "System × Blocker",
      probability: "High (Deterministic under Load)",
      label: "scalability, stability",
      sla: "High Priority (Immediate Blocker Response)",
    },
  ];

  const priorityActionTableHeaders = [
    "Priority Tier",
    "Target SLA Window",
    "Operational Impact Boundary",
    "Engineering Allocation Rule",
  ];
  const priorityActionTableAccessors = ["tier", "sla", "impact", "allocation"];
  const priorityActionTableRows = [
    {
      tier: "Low",
      sla: "7–30 Days (Next Sprint / Maintenance)",
      impact: "Surface presentation anomalies, minor typographical errors, non-blocking cosmetic defects.",
      allocation: "Consolidate into scheduled polish releases without interrupting feature velocity.",
    },
    {
      tier: "Medium",
      sla: "3–7 Days (Active Sprint Cycle)",
      impact: "User interaction friction, awkward multi-step workarounds, non-critical calculation drift.",
      allocation: "Absorb within dedicated maintenance buffer points of the active sprint backlog.",
    },
    {
      tier: "High",
      sla: "Immediate (< 24 Hours – 3 Days)",
      impact: "Production downtime, broken payment transactions, database corruption, compliance exposure.",
      allocation: "Halt planned story delivery; assign dedicated engineering pods to deploy hotfix patches.",
    },
  ];

  const labelsTableHeaders = ["Dimension Name", "Label Token", "Systemic Operational Purpose"];
  const labelsTableAccessors = ["name", "label", "purpose"];
  const labelsTableRows = [
    {
      name: "Compliance Breach",
      label: "compliance",
      purpose:
        "Violates regulatory, legal, or accessibility mandates (ADA 508, GDPR, HIPAA). Exposes the enterprise to legal action even if workflows technically complete.",
    },
    {
      name: "Reputational Issue",
      label: "reputation",
      purpose:
        "Erodes enterprise brand trust or investor confidence. Includes unhandled error banners on public landing interfaces and broken marketing dashboards.",
    },
    {
      name: "Performance Degradation",
      label: "performance",
      purpose:
        "Workflow completes but exhibits unacceptable latency, container memory leaks, or database pool contention, driving user churn and SLA breaches.",
    },
    {
      name: "Data Integrity Risk",
      label: "data-integrity",
      purpose:
        "Silent schema corruption, dropping database foreign keys, or unhandled rounding drift in financial ledgers that undermine system trust.",
    },
    {
      name: "Environment-Specific Showstopper",
      label: "env-blocker",
      purpose:
        "Halts deployment pipelines, breaks automated smoke checks, or corrupts seed databases in staging tiers, blocking engineering throughput.",
    },
    {
      name: "Regression / Stability Risk",
      label: "regression",
      purpose:
        "Recent pull request introduces failure into previously settled functionality, signaling architectural instability across shared dependencies.",
    },
    {
      name: "Hidden Latent Risk",
      label: "latent-risk",
      purpose:
        "Unchecked null references, date rollover anomalies, or expiring API certificates that threaten catastrophic runtime failure if left unaddressed.",
    },
    {
      name: "Business Process Blocker",
      label: "business-process",
      purpose:
        "Interface transactions complete successfully, but downstream asynchronous jobs fail (e.g., invoices generated but undeliverable to payment processors).",
    },
    {
      name: "Security Vulnerability",
      label: "security",
      purpose:
        "Unauthenticated endpoints, plaintext credential logs, or SQL injection vectors requiring expedited patching regardless of current traffic volume.",
    },
    {
      name: "Usability Friction",
      label: "ux-friction",
      purpose:
        "Cumulative interaction deadlocks and form state resets that frustrate operators and elevate abandon rates across checkout funnels.",
    },
    {
      name: "Scalability Bottleneck",
      label: "scalability",
      purpose:
        "Synchronous batch operations or unindexed queries that function under single-user tests but threaten failure under peak production traffic.",
    },
    {
      name: "Third-Party Dependency Failure",
      label: "third-party",
      purpose:
        "Breakages originating in upstream external services, external carrier APIs, or software library deprecations requiring integration adjustments.",
    },
    {
      name: "Localization / Internationalization",
      label: "i18n-l10n",
      purpose:
        "Incorrect date serialization, currency formatting mismatches, or layout breaks in right-to-left locales affecting multi-regional operations.",
    },
    {
      name: "Accessibility Barrier",
      label: "accessibility",
      purpose:
        "Assistive technology barriers beyond formal compliance, such as keyboard tab loops and screen reader focus traps on interactive dialogs.",
    },
    {
      name: "Configuration Drift",
      label: "config-drift",
      purpose:
        "Discrepancies in environment variables, database flags, or container parameters causing software to pass locally while failing in staging.",
    },
    {
      name: "Observability Gap",
      label: "observability",
      purpose:
        "Omission of distributed correlation IDs, missing telemetry counters, or swallowed backend exceptions that prevent effective incident triage.",
    },
    {
      name: "Customer Experience Risk",
      label: "cx-risk",
      purpose:
        "Recurring system warnings or intrusive retry prompts that diminish customer sentiment, even when technical failure boundaries remain isolated.",
    },
    {
      name: "Upgrade / Migration Risk",
      label: "migration-risk",
      purpose:
        "Schema migration locks, breaking dependency upgrades, or container runtime updates that threaten backward compatibility with existing databases.",
    },
    {
      name: "Licensing / IP Violation",
      label: "licensing",
      purpose:
        "Unapproved open-source copyleft licenses or expired commercial SaaS credentials that create operational disruptions and legal liability.",
    },
  ];

  const qaPairs = [
    {
      question: "How does Final Priority differ from Technical Severity?",
      answer:
        "Technical Severity quantifies physical failure depth and system damage (e.g., unhandled crash, memory leak, or cosmetic misalignment). Final Priority governs business scheduling and resource allocation, determining how quickly engineering must deploy a fix based on user blast radius and commercial commitments.",
    },
    {
      question: "Why are triage labels applied alongside calculated Priority ratings?",
      answer:
        "Labels provide critical contextual taxonomy that raw numbers cannot convey. Flagging a defect as compliance, security, or data-integrity alerts specialized leads immediately, ensuring cross-functional visibility even when initial UI symptoms appear minor.",
    },
    {
      question: "What differentiates a Low Priority defect from technical debt?",
      answer:
        "A Low Priority defect represents an empirical contradiction between running software and verified specifications that carries negligible operational risk (such as a misaligned label). Technical debt represents suboptimal architectural patterns, missing unit checks, or outdated libraries that function correctly today but increase long-term maintenance costs.",
    },
    {
      question: "Why must Data Integrity defects receive expedited remediation regardless of user visibility?",
      answer:
        "Data persistence compromises compound silently over time. While a user interface glitch is immediately visible, a silent rounding error or dropped foreign key record cascades across financial ledgers, backups, and downstream analytics, corrupting the foundational integrity of the database.",
    },
    {
      question: "How should teams manage sprint velocity when high-priority defects emerge mid-sprint?",
      answer:
        "High Priority defects demand immediate engineering assignment, pausing non-critical feature work. Teams maintain operational predictability by reserving a dedicated percentage of sprint capacity for defect remediation and swapping out lower-priority stories when blockers arise.",
    },
    {
      question: "Why should Environment-Specific Showstoppers be prioritized if production is unaffected?",
      answer:
        "Lower-environment blockers stall deployment pipelines and paralyze automated regression suites. Leaving lower environments broken blinds engineering to subsequent regressions, creating a false sense of security that eventually compromises production releases.",
    },
    {
      question: "What operational criteria warrant pausing a production rollout?",
      answer:
        "A rollout must be paused when live telemetry demonstrates unhandled server exceptions, database connection pool exhaustion, elevated payment failure rates, or critical security bypasses.",
    },
    {
      question: "How does codifying a verified defect into a Check Case preserve priority investment?",
      answer:
        "Remediating a defect expends valuable engineering capital. Codifying the verified resolution into a permanent Check Case within the living Product Map guarantees that the fixed contradiction remains guarded against regressions in all subsequent releases.",
    },
  ];

  return (
    <>
      <Heading heading="Final Priority & Categorization" id="final-priority-heading" />

      <CourseContent
        id="final-priority-overview"
        colorClass="lite-blue-r"
        heading="Determining Operational Priority"
      >
        <p>
          Final priority dictates the urgency and timing of remediation within the
          engineering lifecycle. Cross-referencing <strong>Issue Scope</strong> (the system
          architecture layer affected) with <strong>Issue Severity</strong> (the technical
          disruption of the failure) produces an objective, repeatable determination.
        </p>

        <p>
          Establishing priority removes subjective friction between product owners and
          engineering teams. Instead of negotiating based on emotional frustration,
          issues are scheduled according to empirical runtime impact, user blast radius,
          and operational commitments.
        </p>
      </CourseContent>

      <Table
        id="table-derivation-steps"
        heading="The Priority Derivation Sequence"
        colorClass="lite-blue"
        headers={derivationStepsHeaders}
        accessors={derivationStepsAccessors}
        rows={derivationStepsRows}
      />

      <Table
        id="table-worked-examples"
        heading="Concrete Derivation Walkthroughs"
        colorClass="lite-blue-r"
        headers={workedExamplesHeaders}
        accessors={workedExamplesAccessors}
        rows={workedExamplesRows}
      />

      <Columns
        id="priority-action-columns"
        heading="Priority Tiers & Execution Windows"
        colorClass="lite-blue"
        columns={priorityActionColumns}
      />

      <Table
        id="table-priority-sla"
        heading="Priority SLA & Resource Allocation Matrix"
        colorClass="lite-blue-r"
        headers={priorityActionTableHeaders}
        accessors={priorityActionTableAccessors}
        rows={priorityActionTableRows}
      />

      <Callout type="tip" title="Priority Evaluation Standard">
        <p>
          Assign priority based on verifiable system facts: assess user journey disruption,
          potential data loss, and contractual business impact rather than cosmetic visibility alone.
        </p>
      </Callout>

      <Callout type="info" title="Contextual Taxonomy & Risk Labels">
        <p>
          Standard priority ratings alone cannot capture specialized operational risks.
          Applying standardized contextual labels provides engineering and release committees
          with immediate visibility into regulatory exposure, infrastructure drift, and
          hidden architectural liabilities.
        </p>
      </Callout>

      <Table
        id="table-issue-labels"
        heading="Software Issue Labels & Systemic Purposes"
        colorClass="lite-blue-r"
        headers={labelsTableHeaders}
        accessors={labelsTableAccessors}
        rows={labelsTableRows}
      />

      <Callout type="warning" title="Anti-Pattern: Subjective Inflation">
        <ul>
          <li>Never elevate an issue to High priority based purely on executive visibility without technical justification.</li>
          <li>Avoid downgrading silent data integrity risks simply because the user interface displays a successful state.</li>
          <li>Ensure label assignments reflect the root architectural seam rather than surface presentation symptoms.</li>
        </ul>
      </Callout>

      <PrsnUttar id="final-priority-qa" qaPairs={qaPairs} />
    </>
  );
}

export default memo(FinalPriority);