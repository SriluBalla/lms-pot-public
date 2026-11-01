import { memo } from "react";
import Heading from "@/components/Course/Heading";
import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";

function IssueLifeCycle() {
  const lifecycleColumns = [
    {
      title: "Intake & Discovery",
      colorClass: "blue-c",
      content: (
        <ul>
          <li>
            <strong>New:</strong> Initial entry documenting observable failure.
          </li>
          <li>
            <strong>Triaged:</strong> Evaluated for technical severity, priority,
            and duplicate status.
          </li>
          <li>
            <strong>Open:</strong> Accepted into the active backlog for
            remediation.
          </li>
        </ul>
      ),
    },
    {
      title: "Remediation & Build",
      colorClass: "purple-c",
      content: (
        <ul>
          <li>
            <strong>In Progress:</strong> Root cause isolated; code or schema
            changes underway.
          </li>
          <li>
            <strong>Fixed:</strong> Pull request merged and deployed to the
            verification environment.
          </li>
        </ul>
      ),
    },
    {
      title: "Verification & Audit",
      colorClass: "green-c",
      content: (
        <ul>
          <li>
            <strong>ReTest:</strong> Precise execution of original reproduction
            steps against new build.
          </li>
          <li>
            <strong>Verified:</strong> 360° stack check confirms zero regression
            across adjacent modules.
          </li>
          <li>
            <strong>Closed:</strong> Confirmed stable in target release and
            production environments.
          </li>
        </ul>
      ),
    },
    {
      title: "Exception Loop",
      colorClass: "red-c",
      content: (
        <ul>
          <li>
            <strong>Reopened:</strong> Defect persists in target build or new
            evidence contradicts the fix.
          </li>
          <li>
            Returns to triage with fresh telemetry, trace logs, and build
            metadata.
          </li>
        </ul>
      ),
    },
  ];

  const stageTableHeaders = [
    "Stage",
    "Primary Actor",
    "Input Gate",
    "Exit Criteria",
  ];
  const stageTableAccessors = ["stage", "actor", "input", "exit"];
  const stageTableRows = [
    {
      stage: "🆕 New",
      actor: "Reporter / POT",
      input: "Divergence between actual software behavior and expected state.",
      exit: "Address-based title, deterministic steps, environment details, logs.",
    },
    {
      stage: "📝 Triaged",
      actor: "Triage Committee (PO / Dev / QA)",
      input: "Incoming unvetted ticket queue.",
      exit: "Severity, priority, target release milestone, and assignee assigned.",
    },
    {
      stage: "📂 Open",
      actor: "Engineering Lead",
      input: "Prioritized ticket in sprint or team backlog.",
      exit: "Engineer begins active root cause investigation.",
    },
    {
      stage: "⚙️ In Progress",
      actor: "Assigned Developer",
      input: "Developer branches code and reproduces failure locally.",
      exit: "Code or schema fix authored, reviewed, and merged.",
    },
    {
      stage: "🧪 Fixed",
      actor: "CI/CD / Release Engineer",
      input: "Merged pull request containerized in release pipeline.",
      exit: "Target build deployed to dedicated QA or Staging environment.",
    },
    {
      stage: "🔍 ReTest",
      actor: "Testing Practitioner",
      input: "Target build notification confirming bug fix deployment.",
      exit: "Original reproduction steps pass with matching expected results.",
    },
    {
      stage: "✅ Verified",
      actor: "Testing Practitioner",
      input: "Successful re-test completion.",
      exit: "Full-stack regression tests pass across UI, API, and Database.",
    },
    {
      stage: "🚀 Closed",
      actor: "Release Lead / PO",
      input: "Successful verification in release candidate or production.",
      exit: "Ticket archived as permanent historical technical audit record.",
    },
    {
      stage: "♻️ Reopened",
      actor: "Testing Practitioner",
      input: "Failure persists or causes regression during re-test or verification.",
      exit: "Ticket updated with fresh build ID, failure traces, and reassigned.",
    },
  ];

  const intakeForensicHeaders = [
    "Forensic Anchor",
    "Operational Requirement",
    "Structural Purpose",
  ];
  const intakeForensicAccessors = ["anchor", "requirement", "purpose"];
  const intakeForensicRows = [
    {
      anchor: "Address Title",
      requirement: "App: Component: Feature: Specific failure symptom.",
      purpose: "Enables instant search, duplicate isolation, and backlog sorting.",
    },
    {
      anchor: "Deterministic Steps",
      requirement: "Numbered, single-action lines with exact button/field labels.",
      purpose: "Eliminates ambiguity, enabling immediate reproduction by any team member.",
    },
    {
      anchor: "Side-by-Side Results",
      requirement: "Contractual Expected result paired with Verbatim Actual result.",
      purpose: "Defines the exact failure delta across visual UI, API payload, or DB state.",
    },
    {
      anchor: "Environment Metadata",
      requirement: "Base URL, target build number, branch, browser, OS, and viewports.",
      purpose: "Prevents unreproducible tickets caused by mismatched runtime conditions.",
    },
    {
      anchor: "Telemetry Artifacts",
      requirement: "Console errors, HAR files, server stack traces, network payloads.",
      purpose: "Supplies hard empirical proof to accelerate backend root cause diagnosis.",
    },
  ];

  const qaPairs = [
    {
      question:
        "Why should an issue move to Triage before assignment to engineering?",
      answer:
        "Directly assigning every reported discrepancy to feature developers creates backlog thrashing. Triage validates reproduction steps, isolates architectural severity, confirms duplicate status against existing tickets, and aligns priority with current release milestones before code investigation begins.",
    },
    {
      question: "What differentiates ReTest from Verify in the lifecycle?",
      answer:
        "ReTest is the immediate deterministic re-execution of the original reproduction steps against the targeted build fix. Verify confirms that the broader functional surface area remains intact, evaluating adjacent modules and database state to prove no regression was introduced.",
    },
    {
      question:
        "Under what conditions should an issue be reopened rather than logged as a new ticket?",
      answer:
        "An issue is reopened only when the exact original failure scenario fails verification within the same active release candidate cycle. If a regression manifests in a subsequent release or after an issue was formally closed in production, a fresh ticket is logged and cross-linked to preserve historical deployment records.",
    },
    {
      question:
        "Why must the New stage enforce explicit prerequisite data and numbered steps?",
      answer:
        "Vague initial tickets force developers to halt implementation to interrogate the reporter. Logging precise runtime prerequisites, environment configurations, and exact user actions at inception ensures the defect can be triaged and reproduced autonomously.",
    },
    {
      question:
        "Why is marking a ticket Fixed upon pull request merge considered an anti-pattern?",
      answer:
        "A merged pull request is isolated code text, not running software. Marking a defect Fixed before artifact deployment to a stable lower environment triggers premature retesting against stale binaries, generating false failures and wasted cycles.",
    },
    {
      question:
        "What operational threshold must be reached before closing an issue?",
      answer:
        "Closing an issue requires empirical verification in a production-identical staging environment or post-deployment production build. The closed state signifies that the defect was retested, adjacent system paths showed zero regression, and telemetry confirms data integrity.",
    },
    {
      question:
        "How does disciplined stage management prevent premature ticket closure by development?",
      answer:
        "Enforcing strict stage gates separates code authoring from verification authority. An engineer moves a ticket to Fixed, but only the testing practitioner who confirmed the original discrepancy or validated the regression suite possesses the authority to transition the ticket to Verified and Closed.",
    },
    {
      question:
        "Why shouldn't an exploratory defect be logged directly into an active sprint backlog?",
      answer:
        "Bypassing triage and inserting unvetted defects directly into active sprints disrupts committed team velocity and distorts burndown metrics. Incoming discoveries must pass through triage to confirm they represent valid regressions rather than out-of-scope enhancements or user errors.",
    },
    {
      question:
        "What causes the verification ping-pong between In Progress and Reopened?",
      answer:
        "This churn stems from unverified local assumptions: developers fixing symptoms on local environments without matching target database schemas, or testing practitioners retesting against stale deployment builds. Standardizing target build SHA tags and environment seeds eliminates this loop.",
    },
    {
      question:
        "How does converted issue knowledge translate into permanent test assets?",
      answer:
        "Once an issue reaches Verified, the reproduction steps are codified directly into an autonomous Check Case within the permanent Product Map. This ensures verified bugs become living regression safeguards rather than forgotten closed tickets.",
    },
  ];

  return (
    <>
      <Heading heading="Issue Life Cycle" id="issue-life-cycle-title" />

      <CourseContent
        id="issue-life-cycle"
        imageSrc="images/lms/issue/lifecycle/IssueCycle.png"
        imageAlt="Issue life cycle stages"
      >
        <p>
          The issue life cycle provides a structured progression governing
          defects from empirical discovery through architectural remediation
          and closure. Every stage establishes unambiguous operational ownership,
          a verified runtime status, and explicit exit criteria to preserve
          accountability across engineering and product teams.
        </p>

        <p>
          Tracking a defect requires understanding the state transitions that
          bridge discovery, development remediation, quality verification, and
          final release auditing. Moving through these gates prevents premature
          closure and eliminates unverified fixes.
        </p>
      </CourseContent>

      <Columns
        id="lifecycle-phases"
        heading="Lifecycle Phase Groupings"
        colorClass="lite-blue"
        columns={lifecycleColumns}
      />

      <Table
        id="table-stage-transitions"
        heading="Stage Transition Matrix"
        colorClass="lite-blue-r"
        headers={stageTableHeaders}
        accessors={stageTableAccessors}
        rows={stageTableRows}
      />

      <Callout type="tip" title="Lifecycle Cadence">
        <strong>
          🆕 New → 📝 Triage → 📂 Open → ⚙️ In Progress → 🧪 Fixed → 🔍 ReTest
          → ✅ Verified → 🚀 Closed → ♻️ Reopened
        </strong>
      </Callout>

      <CourseContent
        id="issue-stage-new"
        imageSrc="images/lms/issue/lifecycle/IssueNew.png"
        imageAlt="New stage in issue life cycle"
        colorClass="lite-blue"
        heading="New Stage"
      >
        <p>
          The <strong>New</strong> stage marks the initial entry of an
          unverified discrepancy into the tracking registry. Systematic defect
          intake demands precise, observable facts rather than speculation or
          emotional narrative.
        </p>

        <p>
          <strong>Empirical Discovery:</strong> A discrepancy is identified
          whenever observable software runtime behavior diverges from verified
          system requirements, API contracts, or baseline database states.
        </p>

        <p>
          <strong>State Gate:</strong> The ticket remains in the New state until
          triage confirms reproducibility and assigns an architectural priority.
        </p>
      </CourseContent>

      <Table
        id="table-intake-forensics"
        heading="Intake Forensic Anatomy"
        colorClass="lite-blue-r"
        headers={intakeForensicHeaders}
        accessors={intakeForensicAccessors}
        rows={intakeForensicRows}
      />

      <PrsnUttar id="issue-lifecycle-qa" qaPairs={qaPairs} />
    </>
  );
}

export default memo(IssueLifeCycle);