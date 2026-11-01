import { memo } from "react";
import PrintButton from "@components/Button/PrintButton";
import Heading from "@/components/Course/Heading";
import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";

function IssueLifeCycleCheatSheet() {
  const lifecyclePhasesColumns = [
    {
      title: "Intake & Discovery",
      colorClass: "blue-c",
      content: (
        <ul>
          <li><strong>New:</strong> Empirical discrepancy logged with full environment provenance.</li>
          <li><strong>Triaged:</strong> Evaluated for technical severity, business priority, and duplication.</li>
          <li><strong>Open to Dev:</strong> Assigned to an accountable engineer based on domain and bandwidth.</li>
        </ul>
      ),
    },
    {
      title: "Remediation & Build",
      colorClass: "purple-c",
      content: (
        <ul>
          <li><strong>In Progress:</strong> Root cause isolated; code refactored; unit tests committed.</li>
          <li><strong>Fixed / Ready for Retest:</strong> Build container deployed to an integrated test tier.</li>
        </ul>
      ),
    },
    {
      title: "Verification & Audit",
      colorClass: "green-c",
      content: (
        <ul>
          <li><strong>ReTest:</strong> Precise re-execution of documented steps against target build.</li>
          <li><strong>Verified / Ready for Env:</strong> 360° stack check confirms zero regression across UI, API, and DB.</li>
          <li><strong>Closed:</strong> Post-deployment smoke check passes in production; permanent Check Case codified.</li>
        </ul>
      ),
    },
    {
      title: "Exception Gate",
      colorClass: "red-c",
      content: (
        <ul>
          <li><strong>Reopened:</strong> Defect persists in target build or introduced fresh contradictions.</li>
          <li>Returns to triage with fresh telemetry, console logs, and target build SHA.</li>
        </ul>
      ),
    },
  ];

  const coreStagesHeaders = [
    "Lifecycle Stage",
    "Primary Actor",
    "Operational Meaning",
    "Mandatory Action Items",
  ];
  const coreStagesAccessors = ["stage", "actor", "meaning", "actions"];
  const coreStagesRows = [
    {
      stage: "🆕 New",
      actor: "Reporter / Verifier",
      meaning: "Initial discovery documenting observable failure.",
      actions:
        "Provide address title, environment tier, numbered steps, expected vs. actual results, and console/network artifacts.",
    },
    {
      stage: "📝 Triaged",
      actor: "Triage Committee",
      meaning: "Formal evaluation of defect validity, impact, and scheduling.",
      actions:
        "Confirm reproducibility, determine severity vs. priority, select disposition, and assign accountable owner.",
    },
    {
      stage: "📂 Open to Dev",
      actor: "Engineering Lead",
      meaning: "Transition from general backlog to an assigned development queue.",
      actions:
        "Evaluate technical skillset, active sprint workload, and domain depth before assigning explicit ownership.",
    },
    {
      stage: "👩‍💻 In Progress",
      actor: "Assigned Developer",
      meaning: "Active code-level investigation and root-cause remediation.",
      actions:
        "Reproduce locally, isolate root cause, refactor logic, author unit tests, and verify against seed data.",
    },
    {
      stage: "✅ Fixed / Ready",
      actor: "Assigned Developer",
      meaning: "Remediation committed and deployed to lower verification tier.",
      actions:
        "Merge PR, confirm CI pipeline pass, record build commit SHA and target URL, and document blast radius notes.",
    },
    {
      stage: "🔍 ReTest",
      actor: "Testing Practitioner",
      meaning: "Deterministic verification of original failure path on deployed build.",
      actions:
        "Re-execute exact reporter steps with matching data; capture side-by-side evidence; audit console logs.",
    },
    {
      stage: "✅ Verified",
      actor: "Testing Practitioner",
      meaning: "Full-stack non-regression confirmation across adjacent services.",
      actions:
        "Verify persistence in database, inspect network status codes, approve environment promotion, or codify Check Case.",
    },
    {
      stage: "🚀 Closed",
      actor: "Product Lead / QA",
      meaning: "Final verification in production terminating the ticket cycle.",
      actions:
        "Perform live smoke test, verify telemetry monitors, notify stakeholders, and archive ticket record.",
    },
  ];

  const triageOutcomesHeaders = [
    "Triage Disposition",
    "Assignment Criteria",
    "Required Action",
    "Audit Standard",
  ];
  const triageOutcomesAccessors = ["disposition", "criteria", "action", "audit"];
  const triageOutcomesRows = [
    {
      disposition: "❌ Rejected",
      criteria: "Operator input error, intended functionality, or out of scope.",
      action: "Close ticket immediately.",
      audit: "Cite verified requirement, user documentation, or architectural spec.",
    },
    {
      disposition: "🚫 Won't Fix",
      criteria: "Confirmed defect, but remediation cost, risk, or deprecation overrides value.",
      action: "Retire ticket from backlog.",
      audit: "Record commercial and architectural rationale signed off by leads.",
    },
    {
      disposition: "📑 Duplicate",
      criteria: "Identical failure mechanism or symptom already logged in existing issue.",
      action: "Migrate unique logs/steps to original ticket; close duplicate.",
      audit: "Cross-link ticket IDs to consolidate technical context and prevent split effort.",
    },
    {
      disposition: "⏸️ Deferred",
      criteria: "Confirmed valid defect postponed due to sprint capacity or external blockers.",
      action: "Park ticket for future milestone review.",
      audit: "Assign target revisit milestone and state prerequisite dependencies.",
    },
  ];

  const evidenceExitHeaders = [
    "Stage",
    "Mandatory Evidence Artifact",
    "State Exit Criteria",
  ];
  const evidenceExitAccessors = ["stage", "evidence", "exit"];
  const evidenceExitRows = [
    {
      stage: "New",
      evidence: "Uncropped visual capture with breadcrumbs, network status codes, environment tier.",
      exit: "Ticket contains sufficient forensic data to attempt reproduction autonomously.",
    },
    {
      stage: "Triaged",
      evidence: "Reproduction attempt notes, severity rating, and business priority rationale.",
      exit: "Disposition assigned; accountable owner set; milestone scheduled.",
    },
    {
      stage: "Open to Dev",
      evidence: "Documented acceptance criteria, target branch, and prerequisite seed data.",
      exit: "Developer claims ticket and pulls repository branch.",
    },
    {
      stage: "In Progress",
      evidence: "Root-cause architectural explanation, PR link, green unit test logs.",
      exit: "Developer self-retest passes using reporter seed data.",
    },
    {
      stage: "Fixed / Ready",
      evidence: "Deployed commit SHA, environment URL, feature flag states, verification notes.",
      exit: "Container artifact deployed to stable test tier at Settled Threshold.",
    },
    {
      stage: "ReTest",
      evidence: "Before-and-after visual evidence, network payloads, database query outputs.",
      exit: "Passes deterministic check → Verified; Fails → Reopened.",
    },
    {
      stage: "Verified",
      evidence: "Full-stack regression suite results, database persistence logs, promotion sign-off.",
      exit: "Artifact promoted to next deployment tier or closed if scope is localized.",
    },
    {
      stage: "Closed",
      evidence: "Live production build version, smoke check execution proof, baseline telemetry scans.",
      exit: "Ticket archived as permanent historical technical audit record.",
    },
    {
      stage: "Reopened",
      evidence: "Fresh telemetry and failure traces captured against the newly deployed build.",
      exit: "Reopen justification recorded; owner reassigned; ticket returns to In Progress.",
    },
  ];

  const metadataFieldHeaders = [
    "Ticket Attribute",
    "Required Update Standard",
    "Systemic Purpose",
  ];
  const metadataFieldAccessors = ["field", "standard", "purpose"];
  const metadataFieldRows = [
    {
      field: "Status & Owner",
      standard: "Reflect current stage and explicit individual assignee.",
      purpose: "Maintains clear accountability and prevents ticket abandonment.",
    },
    {
      field: "Severity & Priority",
      standard: "Re-evaluate if investigation reveals broader technical impact.",
      purpose: "Ensures backlog priority accurately matches observable system blast radius.",
    },
    {
      field: "Environment & Build SHA",
      standard: "Update with exact base URL, container digest, and commit hash.",
      purpose: "Guarantees verification occurs against the correct binary revision.",
    },
    {
      field: "Component & Module Tags",
      standard: "Assign precise architectural domain coordinates.",
      purpose: "Supports cross-team metrics, failure root-cause analysis, and release auditing.",
    },
    {
      field: "Decision Log Note",
      standard: "Concise 1–2 sentence operational statement detailing transition rationale.",
      purpose: "Preserves an immutable audit trail for retrospectives and incident reviews.",
    },
    {
      field: "Forensic Evidence Links",
      standard: "Append timestamped screenshots, network HAR files, and SQL logs.",
      purpose: "Grounds system state in empirical truth rather than subjective opinion.",
    },
  ];

  const qaPairs = [
    {
      question: "Why does the issue life cycle enforce strict stage transitions instead of ad-hoc chat updates?",
      answer:
        "Informal Slack discussions leave zero auditable history and lead to premature closures. Formal stages enforce accountability: each transition requires specific entry gates, measurable evidence, and clear exit criteria to confirm that software runs correctly.",
    },
    {
      question: "What is the concrete failure mechanism of closing an issue directly upon pull request merge?",
      answer:
        "A merged pull request is isolated code text, not running software. Closing a ticket before the artifact builds, deploys, and settles in an integrated test environment risks shipping unverified changes, masking deployment failures, and concealing database migration breaks.",
    },
    {
      question: "How does converting a verified defect into a permanent Check Case protect product health?",
      answer:
        "Defects expose architectural blind spots and unhandled boundary conditions. Transforming verified fixes into living Check Cases ensures that future refactoring, dependency upgrades, or CI/CD test runs continuously guard that specific code path against regression.",
    },
    {
      question: "What differentiates a valid Reopen from logging a fresh defect ticket?",
      answer:
        "Reopen a ticket when the exact original failure scenario reproduces against the target deployment build prior to production release. Log a fresh ticket when the issue surfaces after formal production closure or manifests as an adjacent side effect in an unassociated module.",
    },
    {
      question: "Why must severity and priority be evaluated as independent dimensions during triage?",
      answer:
        "Severity measures intrinsic architectural and operational impact (such as a database deadlock or process crash). Priority measures business scheduling urgency. Conflating them leads to misallocated resources, like treating cosmetic typos as critical crashes or ignoring high-severity background data corruption.",
    },
  ];

  return (
    <>
      <PrintButton
        target="#issue-lifecycle-cheatsheet"
        label="🖨 Print Issue Life Cycle Cheat Sheet"
      />

      <article
        className="pcs-content"
        id="issue-lifecycle-cheatsheet"
        data-testid="issue-lifecycle-cheatsheet-root"
      >
        <Heading
          heading="Issue Life Cycle Cheat Sheet"
          id="ilc-cheatsheet-title"
        />

        <CourseContent
          id="issue-lifecycle-cheatsheet-intro"
          data-testid="issue-lifecycle-cheatsheet-intro"
        >
          <p>
            The issue life cycle provides a standardized architectural framework
            governing defects from initial discovery to production closure. Moving
            an issue through explicit stages establishes clear operational
            ownership, verified runtime states, and unambiguous exit criteria.
          </p>

          <p>
            Testing investigates running software at the Settled Threshold,
            treating defects as natural telemetry of real-world boundary
            conditions. Standardized stages ensure that fixes are verified across
            the full stack and converted into permanent safeguards within the
            living product map.
          </p>
        </CourseContent>

        <Columns
          id="ilc-phase-groupings"
          heading="Lifecycle Phase Architecture"
          colorClass="lite-blue-r"
          columns={lifecyclePhasesColumns}
        />

        <Callout type="tip" title="Lifecycle Cadence">
          <p>
            🆕 New → 📝 Triaged → 📂 Open to Dev → 👩‍💻 In Progress → ✅ Fixed /
            Ready for Retest → 🔍 ReTest → ✅ Verified / Ready for Environment →
            🚀 Closed (In Production) → 🔄 Reopened
          </p>
        </Callout>

        <Table
          heading="Core Life Cycle Stages &amp; Execution Gates"
          id="ilc-core-stages"
          colorClass="lite-blue"
          headers={coreStagesHeaders}
          accessors={coreStagesAccessors}
          rows={coreStagesRows}
        />

        <Table
          heading="Triage Disposition Matrix"
          id="ilc-triage-dispositions"
          colorClass="lite-blue-r"
          headers={triageOutcomesHeaders}
          accessors={triageOutcomesAccessors}
          rows={triageOutcomesRows}
        />

        <Table
          heading="Evidence Requirements &amp; Exit Criteria by Stage"
          id="ilc-evidence-exit"
          colorClass="lite-blue"
          headers={evidenceExitHeaders}
          accessors={evidenceExitAccessors}
          rows={evidenceExitRows}
        />

        <Table
          heading="Mandatory Fields to Update on Every Status Transition"
          id="ilc-fields-update"
          colorClass="lite-blue-r"
          headers={metadataFieldHeaders}
          accessors={metadataFieldAccessors}
          rows={metadataFieldRows}
        />

        <Callout type="warning" title="Anti-Pattern: Verification Ping-Pong">
          <ul>
            <li>Never transition a ticket to Reopened without attaching fresh console, network, or visual evidence from the target build.</li>
            <li>Preserve historical context: append new empirical observations rather than overwriting previous investigation notes.</li>
            <li>Do not leave a ticket in an unassigned state; establish clear individual ownership and an explicit next step on every transition.</li>
            <li>Include a concise root-cause hypothesis if observed failure behavior changed from previous test cycles.</li>
          </ul>
        </Callout>

        <Callout type="tip" title="Environment-Aware Status Conventions">
          <p>
            Maintain clear stage naming across deployment tiers:{" "}
            <strong>
              Ready for QA → Testing in QA → Ready for UAT → Testing in UAT →
              Ready for Production → In Production → Closed
            </strong>
            . Explicit labels prevent premature testing against stale artifacts and eliminate release confusion.
          </p>
        </Callout>

        <PrsnUttar
          id="ilc-cheatsheet-qa"
          heading="Issue Life Cycle Cheat Sheet"
          qaPairs={qaPairs}
        />
      </article>
    </>
  );
}

export default memo(IssueLifeCycleCheatSheet);