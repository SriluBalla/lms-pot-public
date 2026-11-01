import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function RefreshMemory() {
  const reproductionColumns = [
    {
      title: "Passive Memory Reliance (Anti-Pattern)",
      colorClass: "red-c",
      itemsAs: "ul",
      marker: "dash",
      items: [
        "Relies on fading mental recall of edge conditions and payload quirks.",
        "Executes verification solely on lower environments where the patch is already deployed.",
        "Assumes ticket descriptions and acceptance criteria list all failure preconditions.",
        "Validates standard happy-path clicks while skipping asynchronous background states.",
        "Triggers 'The Blind Pass' by certifying fixes against unverified baseline behaviors.",
      ],
    },
    {
      title: "POT Active Reproduction Standard",
      colorClass: "green-c",
      itemsAs: "ul",
      marker: "check",
      items: [
        "Recreates the exact baseline defect on pre-fix branches or sibling environments.",
        "Captures 360° forensic proof (telemetry, network HARs, database rows) before testing the fix.",
        "Isolates environment configuration drift between local sandbox, QA, and staging.",
        "Stress-tests secondary transport layers, including active webhooks and WebSocket channels.",
        "Ensures post-fix validation contrasts directly against confirmed broken system state.",
      ],
    },
  ];

  const environmentMatrixHeaders = [
    "Deployment Stage",
    "Target Environment",
    "Reproduction Action",
    "Telemetry Artifacts Needed",
  ];

  const environmentMatrixAccessors = [
    "stage",
    "environment",
    "action",
    "artifacts",
  ];

  const environmentMatrixRows = [
    {
      stage: "Patch Deployed to QA",
      environment: "Staging / Pre-Prod Mirror",
      action: "Execute original failure steps to confirm the bug remains live in unpatched code.",
      artifacts: "HTTP 5xx responses, failed network payloads, uncommitted DB records.",
    },
    {
      stage: "Patch Deployed to All Lower Envs",
      environment: "Local Docker / Dev Branch",
      action: "Checkout the parent commit prior to the remediation pull request merge.",
      artifacts: "Stack traces, console error logs, local database foreign key blocks.",
    },
    {
      stage: "Intermittent / State-Heavy Bug",
      environment: "Isolated Sandbox",
      action: "Seed identical relational preconditions, tenant flags, and session attributes.",
      artifacts: "Database seed snapshots, session cache dumps, worker queue states.",
    },
    {
      stage: "Real-Time / Connection Bug",
      environment: "Staging Cluster",
      action: "Open concurrent sockets, background tabs, and parallel client instances.",
      artifacts: "WebSocket connection frames, pub/sub heartbeat drops, network waterfalls.",
    },
  ];

  const qaPairs = [
    {
      question: "Why reproduce the bug before validating the remediation?",
      answer:
        "Reproduction establishes an empirical baseline. Memory decays rapidly once an issue leaves active triage. Recreating the failure in its unpatched state guarantees the practitioner understands the exact data preconditions, network payloads, and failure symptoms before certifying the fix.",
    },
    {
      question: "Which environment should be selected for baseline reproduction?",
      answer:
        "Prefer the tier where the failure was first captured. If the remediation patch is already merged into QA, run the reproduction steps on Staging, Demo, or a local developer branch containing the pre-fix commit hash.",
    },
    {
      question: "What evidence must be gathered during pre-fix reproduction?",
      answer:
        "Network HAR files, HTTP response payloads, unhandled server exceptions, database state queries, and screen recordings showing exact interaction timestamps to pair directly against post-fix results.",
    },
    {
      question: "What systemic failure occurs when pre-fix reproduction is skipped?",
      answer:
        "Confirmation bias leads to verifying the wrong workflow. Practitioners frequently test a standard functional path rather than the nuanced edge state that triggered the defect, resulting in false sign-offs on broken production code.",
    },
    {
      question: "How do environment differences distort reproduction attempts?",
      answer:
        "Configuration drift, differing feature flags, missing database indexes, and mocked third-party services can conceal or falsely trigger failures. Documenting infrastructure parity ensures test results reflect software truth.",
    },
    {
      question: "How should a defect be handled if it cannot be reproduced in unpatched environments?",
      answer:
        "Testing halts. The practitioner cross-references the original execution parameters, data records, and deployment version. If the unpatched environment fails to show the bug, the discrepancy is triaged to isolate unrecorded prerequisites.",
    },
    {
      question: "Why is re-reading the ticket description insufficient for complex issues?",
      answer:
        "Ticket descriptions frequently document visible surface symptoms rather than full-stack reality. Running the code exposes hidden database constraints, secondary API calls, and timing dependencies omitted from the written card.",
    },
    {
      question: "How does pre-fix reproduction protect asynchronous event paths?",
      answer:
        "Replaying the failure ensures long-polling requests, WebSocket connections, and background message queues are observed under stress, exposing edge-condition failures that static ticket text fails to describe.",
    },
    {
      question: "What role does branch and commit inspection play in refreshing context?",
      answer:
        "Reviewing the git log and pull request diff highlights the exact files and methods modified. This reveals the developer's architectural assumptions and identifies adjacent endpoints that require regression checks.",
    },
    {
      question: "How does baseline reproduction prevent 'The Blind Pass'?",
      answer:
        "The Blind Pass happens when a green UI confirmation masks a dropped database mutation or broken network call. Proving the pre-fix system failed at the data layer ensures the verifier checks that exact database persistence after the patch.",
    },
  ];

  return (
    <>
      <Heading
        heading="Reproduce to Refresh Memory"
        id="refresh-memory-root"
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/RefreshMemory.png"
        imageAlt="Reproducing the issue to refresh memory before retesting"
        colorClass="lite-blue-r"
        id="retest-refresh-memory"
      >
        <p>
          Memory decays rapidly across sprint cycles. Details of error states,
          edge boundaries, and specialized dataset configurations disappear once
          an issue transitions from active triage to code remediation.
          Reproducing the failure in its original unpatched form grounds
          verification in working system state, re-establishing the observable
          baseline the code fix must resolve.
        </p>

        <p>
          When a patch is already deployed to lower test environments, testing
          against unverified assumptions introduces risk. Pre-fix behavior must
          be recreated in staging, preview tiers, or checkout branches where the
          defect remains active. Replicating the bug establishes tangible
          evidence, confirming the remediation addresses a living operational
          defect rather than a theoretical specification.
        </p>

        <h4>Core Verification Protocols:</h4>
        <ul>
          <li>
            <strong>Re-establish Baseline:</strong> Recreate the original defect
            in unpatched staging or developer environments before evaluating
            remediation builds.
          </li>
          <li>
            <strong>Capture Forensic Evidence:</strong> Record network payloads,
            server exception traces, and database states to pair directly with
            post-fix validation.
          </li>
          <li>
            <strong>Audit Environment Drift:</strong> Account for configuration
            differences across local containers, QA clusters, and staging tiers
            to eliminate false positives.
          </li>
          <li>
            <strong>Isolate Preconditions:</strong> Document exact seed rows,
            session tokens, and background worker queues required to force the
            failure.
          </li>
        </ul>

        <Callout type="warning" title="Confirmation Bias Guard">
          A fresh operational run through the failing path prevents confirmation
          bias, ensuring post-fix evaluation targets the root discrepancy rather
          than an incomplete memory.
        </Callout>
      </CourseContent>

      <Columns
        heading="Reproduction Mindsets"
        id="reproduction-mindsets-breakdown"
        colorClass="lite-blue"
        columns={reproductionColumns}
      />

      <Table
        heading="Environment Reproduction Strategy"
        id="environment-reproduction-matrix"
        colorClass="lite-blue-r"
        headers={environmentMatrixHeaders}
        accessors={environmentMatrixAccessors}
        rows={environmentMatrixRows}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/SRefreshMemory.png"
        imageAlt="Story about missing the original failure during retest"
        heading="Story: The Overlooked Edge State"
        colorClass="story-course"
        id="the-overlooked-edge-state"
      >
        <p>
          A defect reported that session timeouts failed to log users out after
          thirty minutes of inactivity. During retesting, the verifier skipped
          pre-fix reproduction, logged into the patched QA tier, observed a
          standard session expire after timeout, and marked the ticket{" "}
          <strong>Fixed</strong>.
        </p>
        <p>
          In production, client telemetry reported that browser instances with
          active WebSocket connections maintained authentication indefinitely.
          This critical nuance was part of the original system failure, but went
          unnoticed because the verifier never replayed the defect in a pre-fix
          environment to inspect live network transport layers.
        </p>

        <Callout type="warning" title="Transport Layer Blindspots">
          Superficial retesting validates primary flows while overlooking
          active network sockets, long-polling processes, and background worker
          threads.
        </Callout>

        <Callout type="info" title="Root Operational Takeaway">
          Reproducing the failure state first guarantees that all architectural
          layers—including socket connections and data caches—are validated
          during post-fix verification.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Reproduce to Refresh Memory"
        id="refresh-memory-inquiry"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(RefreshMemory);