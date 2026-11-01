import { memo } from "react";
import Heading from "@/components/Course/Heading";
import CourseContent from "@/components/Course/CourseContent";
import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import Table from "@/components/Course/Table";
import PrsnUttar from "@/components/Course/PrsnUttar";

function IssueVerifiedReady() {
  const threePartProcessColumns = [
    {
      title: "1. Confirmation of the Fix",
      colorClass: "green-c",
      content: (
        <ul>
          <li>Re-executes documented reproduction steps against target build.</li>
          <li>Validates that the reported failure symptom no longer reproduces.</li>
          <li>Confirms expected observable results across UI, API, and DB state.</li>
        </ul>
      ),
    },
    {
      title: "2. Full-Stack Non-Regression",
      colorClass: "blue-c",
      content: (
        <ul>
          <li>Evaluates adjacent modules sharing modified schemas or endpoints.</li>
          <li>Audits runtime telemetry and server logs for unhandled errors.</li>
          <li>Ensures bug remediation did not introduce secondary breakage.</li>
        </ul>
      ),
    },
    {
      title: "3. Pipeline Promotion",
      colorClass: "purple-c",
      content: (
        <ul>
          <li>Promotes validated build artifact through environment gates.</li>
          <li>Advances build from development sandbox to Staging or UAT.</li>
          <li>Ensures configuration flags and data seeds exist in target tier.</li>
        </ul>
      ),
    },
  ];

  const lifecycleStatusHeaders = [
    "Lifecycle Status",
    "Environment Tier",
    "Operating Actor",
    "Transition Criteria",
  ];
  const lifecycleStatusAccessors = ["status", "tier", "actor", "criteria"];
  const lifecycleStatusRows = [
    {
      status: "Ready for QA",
      tier: "Development / Test",
      actor: "Assigned Developer",
      criteria: "PR merged, CI pipeline green, artifact deployed to QA environment.",
    },
    {
      status: "Testing in QA",
      tier: "Quality Assurance",
      actor: "Testing Practitioner",
      criteria: "Active deterministic re-test and adjacent workflow regression checks underway.",
    },
    {
      status: "Ready for UAT",
      tier: "Pre-Production / Staging",
      actor: "QA Lead",
      criteria: "QA verification signed off; deployed to user acceptance testing environment.",
    },
    {
      status: "Testing in UAT",
      tier: "UAT / Staging",
      actor: "Product Owner / Stakeholders",
      criteria: "Operational validation against representative customer workflows and business rules.",
    },
    {
      status: "Ready for Production",
      tier: "Release Candidate",
      actor: "Release Committee",
      criteria: "All pre-production gate checks pass; change advisory sign-off completed.",
    },
    {
      status: "In Production / Closed",
      tier: "Production (Live)",
      actor: "Product Lead / QA",
      criteria: "Post-deploy smoke test confirmed; telemetry stable; issue officially closed.",
    },
  ];

  const closeDecisionHeaders = [
    "Scope Boundary",
    "Closure Determination",
    "Operational Rule",
  ];
  const closeDecisionAccessors = ["scope", "determination", "rule"];
  const closeDecisionRows = [
    {
      scope: "Sprint In-Development Defect",
      determination: "Close Immediately Upon QA Pass",
      rule: "If an issue was introduced and detected within the current development branch without ever shipping to production, close once verified in QA.",
    },
    {
      scope: "Customer or Production Escaped Defect",
      determination: "Promote and Verify in Origin Tier",
      rule: "Defects discovered in live tiers must traverse each environment gate and be validated in production before closure.",
    },
    {
      scope: "Configuration & Flag Dependent",
      determination: "Hold in Staging / Hold in Canary",
      rule: "Hold closure until production feature flag rollout reaches 100% and live telemetry confirms stability.",
    },
  ];

  const prodFinalStepsHeaders = [
    "Action Phase",
    "Execution Activity",
    "Verification Artifact",
  ];
  const prodFinalStepsAccessors = ["phase", "activity", "artifact"];
  const prodFinalStepsRows = [
    {
      phase: "Deployment",
      activity: "Release pipeline promotes immutable build container to live production tier.",
      artifact: "Deployment log, container digest, and release commit SHA.",
    },
    {
      phase: "Production Verification",
      activity: "Targeted smoke test executed against live endpoints with non-destructive test accounts.",
      artifact: "Live HTTP 200 payload trace, UI rendering capture, Datadog metric scan.",
    },
    {
      phase: "Formal Closure",
      activity: "Issue ticket updated with production build metadata and transitioned to Closed.",
      artifact: "Closed ticket audit trail, updated release notes, stakeholder notification.",
    },
  ];

  const reopenRootCausesHeaders = [
    "Reopen Category",
    "Failure Mechanism",
    "Defect Prevention Standard",
  ];
  const reopenRootCausesAccessors = ["category", "mechanism", "prevention"];
  const reopenRootCausesRows = [
    {
      category: "Incomplete Fix",
      mechanism: "Developer patched superficial UI symptom without resolving backend root cause.",
      prevention: "Enforce multi-layer verification inspecting database state and API response payloads.",
    },
    {
      category: "Adjacent Regression",
      mechanism: "Fix modified shared service logic, breaking adjacent unverified functional paths.",
      prevention: "Execute end-to-end regression suites and map shared service blast radius during PR review.",
    },
    {
      category: "Environment Disparity",
      mechanism: "Fix succeeded in dev sandbox but failed in staging due to stale configuration or missing seed data.",
      prevention: "Synchronize schema migrations, environment variables, and third-party mock parity across tiers.",
    },
    {
      category: "Insufficient Verification",
      mechanism: "Ticket marked verified after casual happy-path check without testing boundary conditions.",
      prevention: "Mandate testing with exact reporter inputs, dirty data states, and latency simulations.",
    },
  ];

  const qaPairs = [
    {
      question: "Who holds authority for final production verification?",
      answer:
        "The testing practitioner and product owner hold joint sign-off authority. Engineering leads provide technical deployment telemetry, but verification sign-off requires confirming user journey integrity against running software in production.",
    },
    {
      question: "What technical evidence must be attached to an issue prior to closure?",
      answer:
        "The exact production build version, container commit SHA, live smoke test execution timestamps, sanitized telemetry or console traces, and confirmation that monitoring alerts remained baseline.",
    },
    {
      question: "When is closing an issue immediately after deployment acceptable?",
      answer:
        "Closure is permitted only after targeted production smoke tests pass, live server metrics demonstrate baseline error rates, and feature flags are confirmed in their target operational states.",
    },
    {
      question: "What differentiates reopening a ticket from creating a new issue?",
      answer:
        "An issue is reopened if the exact original failure persists or re-emerges in the targeted build before release sign-off. If a new defect surfaces in adjacent code or the original issue resurfaces after formal closure in production, a new ticket is created and cross-linked.",
    },
    {
      question: "How does disciplined lifecycle governance prevent ticket ping-pong?",
      answer:
        "Enforcing strict exit criteria stops premature status transitions. Developers cannot mark tickets Fixed without deployment proof and unit tests, and testers cannot reopen tickets without attaching fresh reproduction steps and console telemetry from the current build.",
    },
    {
      question: "What must accompany a ticket when transitioning to Reopened?",
      answer:
        "A reopen requires the exact build version tested, updated step-by-step reproduction instructions, fresh visual captures with environmental anchors, and DevTools console or network traces demonstrating the unresolved defect.",
    },
    {
      question: "Why shouldn't a defect found during active feature development be promoted to production tracking?",
      answer:
        "Defects identified prior to the Settled Threshold represent normal development iteration. Tracking them through full release governance creates administrative clutter; they are resolved and verified directly within the sprint branch.",
    },
    {
      question: "How does verifying an issue protect long-term product architecture?",
      answer:
        "A verified fix confirms system behavior. Converting that verification into a permanent Check Case within the product map ensures the defect cannot silently return in future releases.",
    },
  ];

  return (
    <>
      <Heading heading="Issue Verification, Closure & Reopen" id="issue-verified-heading" />

      <CourseContent
        id="issue-verified-ready"
        imageSrc="images/lms/issue/lifecycle/ReadyForEnv.png"
        imageAlt="Verified stage ready for promotion to next environment"
        colorClass="lite-blue-r"
      >
        <p>
          The <strong>Verified</strong> stage signifies the successful completion of
          independent re-testing and formal quality sign-off. It serves as an authoritative
          checkpoint confirming that the reported defect is resolved and the build artifact is
          stable for pipeline promotion.
        </p>

        <p>
          Verification transcends checking an isolated button. It requires evaluating the
          remediated system across the full stack: proving that the symptom is gone, verifying
          that adjacent workflows operate without regression, and confirming readiness for
          higher deployment tiers.
        </p>
      </CourseContent>

      <Columns
        id="verified-three-part-process"
        heading="The Three-Part Verification Progression"
        colorClass="lite-blue"
        columns={threePartProcessColumns}
      />

      <Table
        id="table-lifecycle-statuses"
        heading="Recommended Lifecycle Naming Conventions"
        colorClass="lite-blue-r"
        headers={lifecycleStatusHeaders}
        accessors={lifecycleStatusAccessors}
        rows={lifecycleStatusRows}
      />

      <Table
        id="table-close-decisions"
        heading="Deciding When to Close an Issue"
        colorClass="lite-blue"
        headers={closeDecisionHeaders}
        accessors={closeDecisionAccessors}
        rows={closeDecisionRows}
      />

      <Callout type="tip" title="QA Verification Checklist">
        <ul>
          <li>Confirm fix using the reporter’s exact reproduction steps, inputs, and environment.</li>
          <li>Run targeted regression on impacted modules, database records, and adjacent flows.</li>
          <li>Capture full-stack evidence: visual captures with anchors, network payloads, and build SHA.</li>
          <li>Note architectural risk areas and verify operational health post-fix.</li>
          <li>Update ticket with target environment URL, build number, and explicit verification notes.</li>
        </ul>
      </Callout>

      <CourseContent
        id="issue-in-production-closed"
        imageSrc="images/lms/issue/lifecycle/InProd.png"
        imageAlt="Fix validated in production and issue closed"
        colorClass="lite-blue-r"
        heading="In Production and Closed"
      >
        <p>
          The <strong>Closed</strong> status represents the final, definitive stage in the issue
          life cycle. Transitioning a ticket to Closed is a formal declaration that the defect is
          remediated, verified in running software, and successfully released to production.
        </p>

        <p>
          Closure provides operational completeness. It records that engineering and product
          disciplines completed remediation, validated live software binaries, and archived the
          record as an immutable audit point.
        </p>
      </CourseContent>

      <Table
        id="table-prod-final-steps"
        heading="Production Closure Sequence"
        colorClass="lite-blue"
        headers={prodFinalStepsHeaders}
        accessors={prodFinalStepsAccessors}
        rows={prodFinalStepsRows}
      />

      <Callout type="tip" title="Go-Live &amp; Close Checklist">
        <ul>
          <li>Production build version recorded on ticket and linked to deployment commit hash.</li>
          <li>Feature flags and environment configurations confirmed in their target states.</li>
          <li>Targeted smoke test scenarios executed in production and evidence attached.</li>
          <li>Core business user journeys sanity-checked for unexpected regressions.</li>
          <li>Stakeholders notified and release changelog documentation updated.</li>
        </ul>
      </Callout>

      <Callout type="warning" title="Do Not Close Yet If…">
        <ul>
          <li>Production verification has not been performed against live software.</li>
          <li>Monitors or telemetry show elevated error rates or unhandled exceptions post-release.</li>
          <li>Target feature flags remain disabled or canary rollouts are still pending.</li>
          <li>A hotfix, patch, or deployment rollback is actively under consideration.</li>
          <li>Stakeholders have not validated business-critical production flows.</li>
        </ul>
      </Callout>

      <CourseContent
        id="issue-reopened"
        imageSrc="images/lms/issue/lifecycle/ReOpen.png"
        imageAlt="Reopened stage when a previously fixed issue fails and returns to development"
        colorClass="lite-blue-r"
        heading="Reopened Stage"
      >
        <p>
          The <strong>Reopened</strong> stage is a necessary corrective gate indicating that a
          presumed fix failed verification. Reopening an issue is a formal declaration that the
          defect persists in the targeted build or that code modifications introduced fresh
          system contradictions.
        </p>

        <p>
          Reopening an issue requires actionable technical evidence rather than frustration.
          Testing practitioners document the failure against the new build, provide fresh
          telemetry, and return the ticket to active development queues.
        </p>
      </CourseContent>

      <Table
        id="table-reopen-causes"
        heading="Root Causes of Reopened Issues"
        colorClass="lite-blue"
        headers={reopenRootCausesHeaders}
        accessors={reopenRootCausesAccessors}
        rows={reopenRootCausesRows}
      />

      <Callout type="tip" title="Reopen Evidence Checklist">
        <ul>
          <li>Document fresh reproduction steps using the active environment and build version.</li>
          <li>Attach timestamped screenshots or videos preserving environmental anchors.</li>
          <li>State contractual expected versus observed actual results, highlighting behavior changes.</li>
          <li>Note scope boundaries: affected components, user roles, data states, and active flags.</li>
          <li>Link to prior PRs, related tickets, or production incident records.</li>
        </ul>
      </Callout>

      <Callout type="warning" title="Avoid Verification Ping-Pong">
        <ul>
          <li>Never reopen an issue without attaching fresh empirical evidence from the current build.</li>
          <li>Preserve ticket context: append new observations rather than overwriting historical notes.</li>
          <li>Ensure explicit ownership and next actions are assigned before leaving the ticket.</li>
          <li>Include an objective root-cause hypothesis if observed failure symptoms shifted.</li>
        </ul>
      </Callout>

      <PrsnUttar id="issue-verified-closed-qa" qaPairs={qaPairs} />
    </>
  );
}

export default memo(IssueVerifiedReady);