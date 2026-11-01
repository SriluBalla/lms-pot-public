import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function RevisitTicket() {
  const forensicReviewColumns = [
    {
      title: "Surface-Level Checkbox Habit",
      colorClass: "red-c",
      itemsAs: "ul",
      marker: "dash",
      items: [
        "Glances only at Jira status and acceptance criteria bullet points.",
        "Assumes staging environment state matches whatever test data exists.",
        "Tests standard happy-path inputs without verifying target edge prerequisites.",
        "Logs verification pass based purely on frontend UI notifications or redirects.",
        "Creates false sign-offs that collapse under production workloads.",
      ],
    },
    {
      title: "POT Forensic Review Standard",
      colorClass: "green-c",
      itemsAs: "ul",
      marker: "check",
      items: [
        "Inspects git commit diffs, PR discussions, and backend schema migrations.",
        "Audits historical comment threads for developer assumptions and edge debates.",
        "Pre-seeds deterministic database states matching original failure conditions.",
        "Audits the full 360° stack: UI presentation, network payloads, and database records.",
        "Establishes strict in-scope versus out-of-scope verification boundaries.",
      ],
    },
  ];

  const artifactAuditHeaders = [
    "Ticket Artifact",
    "Surface Review Trap",
    "POT Forensic Audit Action",
    "Observable Verification Target",
  ];

  const artifactAuditAccessors = [
    "artifact",
    "trap",
    "action",
    "target",
  ];

  const artifactAuditRows = [
    {
      artifact: "Summary & Description",
      trap: "Accepting generic user stories as full architectural behavior.",
      action: "Deconstruct business intent into concrete data requirements and technical boundaries.",
      target: "Specific business rule logic and failure threshold metrics.",
    },
    {
      artifact: "Reproduction Steps",
      trap: "Blindly clicking numbered steps without evaluating runtime preconditions.",
      action: "Verify exact seed data, account credentials, and backend state configuration.",
      target: "Matching database rows, session variables, and environment flags.",
    },
    {
      artifact: "Attachments & Logs",
      trap: "Glancing at screenshots without reading network payloads or stack traces.",
      action: "Extract HTTP response headers, trace GUIDs, and SQL constraint violations.",
      target: "Exact API status codes, error schemas, and server exception classes.",
    },
    {
      artifact: "Developer Comments",
      trap: "Assuming 'Works in DEV' implies operational stability across staging.",
      action: "Identify touched services, modified database schemas, and external dependency changes.",
      target: "Pull request commits, touched API endpoints, and migration scripts.",
    },
    {
      artifact: "Environment Context",
      trap: "Verifying in any available lower environment without confirming parity.",
      action: "Audit build hashes, feature flags, configuration values, and mock toggles.",
      target: "Identical software version and verified database schema levels.",
    },
  ];

  const qaPairs = [
    {
      question: "What must be reviewed before initiating a retest?",
      answer:
        "The original description, attached network payloads, database snapshots, developer comments, and linked pull request diffs. This context anchors the retest in the exact failure state rather than generic happy-path behavior.",
    },
    {
      question: "Why is historical ticket analysis critical?",
      answer:
        "Historical review eliminates mechanical checkbox checking. Understanding the root operational risk—revenue loss, database deadlocks, or compliance breaches—ensures validation stresses the original point of failure.",
    },
    {
      question: "What specific preconditions must be established?",
      answer:
        "The exact initial dataset, targeted environment configuration, user permission levels, and specific execution sequences that triggered the original failure. These parameters establish the baseline for reproducible verification.",
    },
    {
      question: "How are scope boundaries defined for a retest?",
      answer:
        "Document the exact code branch, target endpoints, and touched database tables under verification. Isolating in-scope paths from out-of-scope adjacent workflows prevents requirement creep and keeps the verification defensible.",
    },
    {
      question: "What primary inquiry keeps retesting rigorous?",
      answer:
        "Evaluating how the original defect compromised the product ecosystem—whether through data mutation, contract violation, or workflow deadlocks—and confirming the binary permanently enforces correct behavior.",
    },
    {
      question: "Why is examining the pull request diff necessary when revisiting a ticket?",
      answer:
        "A PR diff reveals the exact mechanism of the fix. Inspecting modified controllers, database queries, and validation schemas shows which edge paths were remediated and which adjacent routes were left untouched.",
    },
    {
      question: "What happens when verification is performed using generic data rather than the failure payload?",
      answer:
        "Generic data masks the original failure mode. Defect triggers frequently stem from specific character encodings, boundary lengths, null database columns, or expired timestamps that standard test fixtures fail to replicate.",
    },
    {
      question: "How does the POT distinguish between an incomplete fix and a newly introduced regression?",
      answer:
        "An incomplete fix fails to satisfy the original failure conditions or leaves the baseline payload unresolved. A regression manifests when the original defect passes, but adjacent database records, dependent API endpoints, or secondary workflows break.",
    },
    {
      question: "Why should ticket comment threads be audited prior to running test steps?",
      answer:
        "Comment threads reveal technical compromises, partial implementations, environment quirks, and temporary workarounds communicated between developers and triage leads that are omitted from the main description.",
    },
    {
      question: "What immediate action is taken if the original failure conditions are missing from the ticket?",
      answer:
        "Retest execution halts immediately. The verification transitions to diagnostic investigation: querying historical logs, checking past build commits, and establishing the exact reproducible preconditions before touching running binaries.",
    },
  ];

  return (
    <>
      <Heading heading="Revisit the Ticket" id="revisit-the-ticket" />

      <CourseContent
        imageSrc="images/lms/issue/retest/RevisitTicket.png"
        imageAlt="Reviewing ticket details and history"
        colorClass="lite-blue-r"
        id="revisiting-ticket-context"
      >
        <p>
          Before retesting begins, the original ticket requires full review.
          Disciplined evaluation demands examining the symptom description,
          inspecting attached evidence payloads, and scanning conversation
          threads, reproduction logs, and commit remarks. The objective is to{" "}
          <strong>refresh the operational context</strong>: the core reason the
          issue broke product stability. Grounding the retest in the original
          business impact prevents mechanical verification and keeps the
          investigation aligned with system reality.
        </p>
        <p>
          Bypassing this review leads directly to superficial checkbox checking,
          where isolated symptoms receive a pass while structural risks—revenue
          leakage, silent database corruption, compliance breaches, or user
          friction—remain active in runtime binaries. Re-establishing context
          ensures the retest carries the exact technical rigor required when the
          discrepancy was first isolated.
        </p>

        <h4>Core Actions:</h4>
        <ul>
          <li>
            <strong>Inspect</strong> the issue description, stack traces, and
            payload captures.
          </li>
          <li>
            <strong>Review</strong> pull request threads, developer commentary,
            and prior reproduction attempts.
          </li>
          <li>
            <strong>Isolate</strong> the baseline failure conditions and data
            prerequisites.
          </li>
          <li>
            <strong>Evaluate Impact:</strong> Determine the exact point of
            system compromise—financial calculations, relational integrity,
            security boundaries, or user trust.
          </li>
        </ul>

        <Callout type="tip" title="Scope Boundaries">
          Define clear <strong>in-scope</strong> and{" "}
          <strong>out-of-scope</strong> boundaries prior to execution. Explicit
          boundaries eliminate requirement drift and provide a defensible audit
          trail for the retest record.
        </Callout>
      </CourseContent>

      <Columns
        heading="Ticket Review Approaches"
        id="ticket-review-approaches"
        colorClass="lite-blue"
        columns={forensicReviewColumns}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/Story_WrongThing.png"
        imageAlt="Cautionary tale about verifying the wrong thing"
        heading="Story: Verification Failure"
        colorClass="story-course"
        id="verification-failure"
      >
        <p>
          A defect reported that accounts with{" "}
          <strong>expired credentials</strong> failed to trigger the password
          reset sequence. The engineering team patched the reset handler and
          moved the card to <strong>Ready for Retest</strong>.
        </p>
        <p>
          The assigned verifier accessed the staging environment, executed a
          standard login using valid, active credentials, and observed an
          unimpeded redirect to the dashboard. The ticket was marked{" "}
          <strong>Fixed</strong>.
        </p>
        <p>
          Two weeks later, customer telemetry reported that expired credentials
          remained completely blocked at the password reset endpoint. The ticket
          required emergency reopening, an off-cycle patch deployment, and an
          architectural post-mortem explaining why a closed ticket never
          verified the underlying failure state.
        </p>

        <Callout type="warning" title="Context Reload">
          Bypassing ticket history leads to certifying unrelated execution
          paths. Always reload the original failure preconditions before
          evaluating remediated software.
        </Callout>

        <Callout type="info" title="Systemic Consequence">
          The verifier evaluated a general login flow instead of seeding an
          expired credential state. Verifying a related but non-target sequence
          created a false sign-off, eroded engineering trust, and required
          preventable production hotfixes.
        </Callout>
      </CourseContent>

      <Table
        heading="Forensic Audit Target Breakdown"
        id="ticket-forensic-audit-breakdown"
        colorClass="lite-blue"
        headers={artifactAuditHeaders}
        accessors={artifactAuditAccessors}
        rows={artifactAuditRows}
      />

      <PrsnUttar
        heading="Revisit the Ticket"
        id="revisit-ticket-inquiry"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(RevisitTicket);