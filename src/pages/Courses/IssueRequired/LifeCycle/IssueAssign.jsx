import { memo } from "react";
import Heading from "@/components/Course/Heading";
import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";

function IssueAssignStage() {
  const assignmentFactorColumns = [
    {
      title: "Technical Skill & Stack Layer",
      colorClass: "blue-c",
      content: (
        <ul>
          <li>Matches defect domain directly to specialized engineering capabilities.</li>
          <li>Routes backend database deadlocks and API contract failures to core platform engineers.</li>
          <li>Directs CSS specificity conflicts and responsive layout breaks to frontend engineers.</li>
        </ul>
      ),
    },
    {
      title: "Current Sprint Capacity",
      colorClass: "purple-c",
      content: (
        <ul>
          <li>Evaluates active workload commitments to prevent burnout and development bottlenecks.</li>
          <li>Weighs sprint commitments against high-severity blockers requiring immediate context switching.</li>
          <li>Guarantees sufficient engineering runway for root-cause isolation.</li>
        </ul>
      ),
    },
    {
      title: "Subsystem Domain Depth",
      colorClass: "green-c",
      content: (
        <ul>
          <li>Assigns defects to developers familiar with historical subsystem design decisions.</li>
          <li>Reduces initial code navigation time across complex legacy codebases.</li>
          <li>Accelerates identification of hidden architectural dependencies.</li>
        </ul>
      ),
    },
    {
      title: "Active Release Availability",
      colorClass: "lite-blue-c",
      content: (
        <ul>
          <li>Verifies engineering availability within the active sprint or hotfix window.</li>
          <li>Ensures uninterrupted attention from local reproduction through pull request creation.</li>
          <li>Prevents tickets from languishing in assigned states due to competing commitments.</li>
        </ul>
      ),
    },
  ];

  const inProgressPhasesHeaders = [
    "Investigation Phase",
    "Primary Objective",
    "Operational Movement",
    "Empirical Verification Proof",
  ];
  const inProgressPhasesAccessors = ["phase", "objective", "movement", "proof"];
  const inProgressPhasesRows = [
    {
      phase: "01. Local Reproduction",
      objective: "Confirm symptom truth locally",
      movement:
        "Execute documented reproduction steps against local container or sandbox environment.",
      proof:
        "Observed behavior replicates the reported discrepancy with identical inputs and preconditions.",
    },
    {
      phase: "02. Root-Cause Isolation",
      objective: "Pinpoint failure mechanism",
      movement:
        "Trace execution stacks, set IDE breakpoints, and inspect database state mutations.",
      proof:
        "Exact faulty logic, database constraint conflict, or null pointer identified in codebase.",
    },
    {
      phase: "03. Code & Schema Fix",
      objective: "Remediate core contradiction",
      movement:
        "Refactor faulty logic, patch schema constraints, and write defensive unit tests.",
      proof:
        "Automated unit suite passes locally; target failure condition resolves without breaking adjacent tests.",
    },
  ];

  const dodTableHeaders = [
    "Checkpoint Dimension",
    "Required Engineering Standard",
    "Failure Prevention Impact",
  ];
  const dodTableAccessors = ["dimension", "standard", "impact"];
  const dodTableRows = [
    {
      dimension: "Root-Cause Summary",
      standard:
        "Concise 1–3 sentence architectural explanation documented directly on the ticket record.",
      impact:
        "Eliminates ambiguity and provides essential context for future code reviews and retrospectives.",
    },
    {
      dimension: "Test Suite Fortification",
      standard:
        "Unit or integration tests added or updated to cover the failure scenario directly.",
      impact:
        "Prevents regressions from silently returning during subsequent feature development or refactoring.",
    },
    {
      dimension: "Side-Effect Assessment",
      standard:
        "Review database migrations, environment configurations, feature flags, and API payloads.",
      impact:
        "Stops downstream service disruptions and unexpected behavior in adjacent integrated modules.",
    },
    {
      dimension: "Self-Retest Verification",
      standard:
        "Re-run original reporter steps using identical seed data against the local build artifact.",
      impact:
        "Catches incomplete fixes and eliminates back-and-forth ticket bounces between development and QA.",
    },
    {
      dimension: "Telemetry Scrubbing",
      standard:
        "Inspect runtime console logs and server traces for new warnings or unhandled exceptions.",
      impact:
        "Guarantees that fixing the targeted bug does not generate background runtime errors or memory leaks.",
    },
  ];

  const handoffTableHeaders = [
    "Handoff Dimension",
    "Required Artifact / Value",
    "Operational Purpose",
  ];
  const handoffTableAccessors = ["dimension", "artifact", "purpose"];
  const handoffTableRows = [
    {
      dimension: "Environment Target",
      artifact: "Base URL, container tag, and deployed commit SHA.",
      purpose: "Prevents testing against stale builds or misconfigured test instances.",
    },
    {
      dimension: "Configuration & Flags",
      artifact: "Active feature flag keys, environment variables, seed IDs.",
      purpose: "Ensures the runtime verification matches the exact execution state of the fix.",
    },
    {
      dimension: "Verification Scope",
      artifact: "Short verification steps and clear definition of success.",
      purpose: "Directs verification focus to the specific defect without ambiguity.",
    },
    {
      dimension: "Regression Blast Radius",
      artifact: "List of adjacent services, shared schemas, or UI forms.",
      purpose: "Guides exploratory regression testing toward high-risk neighboring workflows.",
    },
    {
      dimension: "Telemetry References",
      artifact: "Direct links to log dashboards, Datadog traces, or SQL tables.",
      purpose: "Enables immediate evidence collection across UI, network, and persistence layers.",
    },
  ];

  const qaPairs = [
    {
      question: "Why is marking a ticket Fixed upon pull request merge considered an anti-pattern?",
      answer:
        "A merged pull request represents static code merged into a repository, not running software in an environment. Marking an issue Fixed before the artifact builds, deploys, and settles in an integrated test environment triggers premature re-testing against stale binaries, resulting in false failures and wasted effort.",
    },
    {
      question: "What primary risk emerges when an issue is assigned without domain consideration?",
      answer:
        "Assigning defects strictly based on open developer capacity without domain context inflates cycle time. Engineers unfamiliar with the underlying architectural patterns or database relationships spend excessive time deciphering intent, increasing the risk of introducing unintended side effects in adjacent modules.",
    },
    {
      question: "Why must a developer document the root cause on the ticket before handoff?",
      answer:
        "Documenting the root cause in plain technical terms bridges code modifications and quality verification. It provides verification teams with the exact technical seam that changed, pinpointing where adjacent functional checks must focus to uncover potential regression ripple effects.",
    },
    {
      question: "What differentiates local unit tests from the QA Retest phase?",
      answer:
        "Unit tests check discrete functions in complete isolation using mocked dependencies. The Retest phase evaluates integrated runtime software against live databases, microservice networks, and third-party gateways to verify that the defect is remediated across the entire full stack.",
    },
    {
      question: "How should an engineer handle a defect that cannot be reproduced locally?",
      answer:
        "When an issue fails to reproduce locally, the developer must not immediately close or reject the ticket. Instead, the developer cross-references environment discrepancies, seed data differences, user permission roles, and browser storage states documented in the original report.",
    },
    {
      question: "What happens if a developer marks an issue Fixed without noting deployment details?",
      answer:
        "Verification teams have no way of confirming whether the environment contains the new build or the previous failing version. This ambiguity leads to invalid re-test results, redundant bug reports, and friction between development and testing disciplines.",
    },
  ];

  return (
    <>
      <Heading heading="Issue Assignment & Development" id="issue-assign-stage-title" />

      <CourseContent
        id="issue-open-to-dev"
        imageSrc="images/lms/issue/lifecycle/IssueOpen.png"
        imageAlt="Open for DEV in the issue life cycle"
        colorClass="lite-blue-r"
        heading="Open to Dev Stage"
      >
        <p>
          The <strong>Open to Dev</strong> stage represents the formal handover of a
          triaged, prioritized defect to engineering for remediation. This transition
          moves an issue from an evaluated backlog item to an accountable task with a
          designated owner.
        </p>

        <p>
          Assignment occurs during or immediately following triage review, guided by
          engineering and product leadership. The process matches defect complexity with
          available technical capabilities to ensure rapid, sustainable resolution.
        </p>

        <p>
          The primary objective is the elimination of organizational ambiguity. With a
          single accountable owner assigned, investigation proceeds without confusion
          regarding engineering responsibility.
        </p>
      </CourseContent>

      <Columns
        id="open-to-dev-decision-factors"
        heading="Assignment Decision Factors"
        colorClass="lite-blue"
        columns={assignmentFactorColumns}
      />

      <Callout type="tip" title="Assignment Process">
        <p>
          👥 Skills &amp; Experience → 📊 Current Workload → 🧠 Domain Knowledge → ⏰ Availability → ✅ Assign Owner
        </p>
      </Callout>

      <CourseContent
        id="issue-in-progress"
        imageSrc="images/lms/issue/lifecycle/InDev.png"
        imageAlt="In Progress stage where a developer is actively resolving an assigned issue"
        colorClass="lite-blue-r"
        heading="In Progress Stage"
      >
        <p>
          The <strong>In Progress</strong> stage represents the core technical remediation
          cycle. Once assigned, the developer claims active ownership and initiates
          forensic investigation within the codebase.
        </p>

        <p>
          Remediation follows a disciplined technical path: replicating the observable
          symptom locally, isolating the responsible architectural line or database constraint,
          and applying a durable fix backed by automated tests.
        </p>
      </CourseContent>

      <Table
        id="table-in-progress-phases"
        heading="Technical Phases of Development Remediation"
        colorClass="lite-blue"
        headers={inProgressPhasesHeaders}
        accessors={inProgressPhasesAccessors}
        rows={inProgressPhasesRows}
      />

      <Callout type="tip" title="Development Remediation Flow">
        <p>
          🧪 Reproduce Locally → 🧭 Trace &amp; Isolate Root Cause → 🛠️ Implement Fix → ✅ Automate Unit Tests → 🔁 Self-Retest → 📦 Commit &amp; Open PR
        </p>
      </Callout>

      <Table
        id="table-dev-dod"
        heading="Definition of Done: Prior to Fixed Status"
        colorClass="lite-blue-r"
        headers={dodTableHeaders}
        accessors={dodTableAccessors}
        rows={dodTableRows}
      />

      <CourseContent
        id="issue-fixed-ready"
        imageSrc="images/lms/issue/lifecycle/IssueReady.png"
        imageAlt="Code marked fixed and deployed to test environment for QA retest"
        colorClass="lite-blue"
        heading="Fixed Stage"
      >
        <p>
          The <strong>Fixed</strong> stage represents the culmination of development
          effort. Code remediation is complete, verified locally, and committed to the
          version control pipeline.
        </p>

        <p>
          <strong>Deployment Isolation:</strong> Merged pull requests must be deployed to
          a dedicated, production-isolated testing environment before verification can
          begin. Marking an issue Fixed signifies that the new software build is running
          and ready for full-stack validation.
        </p>

        <p>
          Completing deployment marks a temporary pause in engineering activity. The ticket
          enters an awaiting state where quality verification independently re-executes
          reproduction criteria.
        </p>
      </CourseContent>

      <Table
        id="table-fixed-handoff"
        heading="Verification Hand-off Specifications"
        colorClass="lite-blue-r"
        headers={handoffTableHeaders}
        accessors={handoffTableAccessors}
        rows={handoffTableRows}
      />

      <Callout type="tip" title="Deployment Hand-off Flow">
        <p>
          🔧 Developer Fix → ✅ CI Pipeline Green → 🚚 Deployed to Verification Environment → 🏷️ Marked Fixed / Ready for Retest → 🔍 Quality Verification
        </p>
      </Callout>

      <CourseContent
        id="retest-report-brief"
        heading="Retest & Verification Transition"
        colorClass="lite-blue"
      >
        <p>
          Following successful deployment, testing practitioners re-execute the original
          reproduction steps using identical data seeds, environment tiers, and user roles.
        </p>

        <p>
          Empirical evidence is captured across UI, API, and database layers. If the failure
          no longer occurs and adjacent flows show zero regression, the ticket advances to{" "}
          <strong>Verified</strong>. If the failure persists or introduces new regressions,
          the ticket is updated with fresh telemetry and reopened.
        </p>
      </CourseContent>

      <PrsnUttar id="issue-assign-qa" qaPairs={qaPairs} />
    </>
  );
}

export default memo(IssueAssignStage);