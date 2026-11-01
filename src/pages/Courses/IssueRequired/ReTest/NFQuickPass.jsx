import Callout from "@/components/Course/Callout";
import Columns from "@/components/Course/Columns";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import PrsnUttar from "@/components/Course/PrsnUttar";
import Table from "@/components/Course/Table";
import { memo } from "react";

function NonFunctionalQuickPass() {
  const auditColumns = [
    {
      title: "Functional-Only Checkbox (The Blind Pass)",
      colorClass: "red-c",
      itemsAs: "ul",
      marker: "dash",
      items: [
        "Confirms the primary button click triggers the expected UI transition.",
        "Ignores compounding database query latency or secondary API microsecond spikes.",
        "Overlooks focus traps and suppressed outline tokens during keyboard navigation.",
        "Allows duplicate telemetry payloads to inflate operational metrics silently.",
        "Permits unhandled background exceptions to flood telemetry loggers.",
      ],
    },
    {
      title: "POT Non-Functional Quick Pass Standard",
      colorClass: "green-c",
      itemsAs: "ul",
      marker: "check",
      items: [
        "Verifies system latency against performance budgets via DevTools Network timings.",
        "Validates WCAG keyboard traversal, tab focus order, and visible focus rings.",
        "Audits analytics and telemetry payloads to ensure exact single-fire execution.",
        "Sanitizes all transmitted payloads to guarantee zero PII or auth token leakage.",
        "Confirms server and browser console stdout remain clean of exception storms.",
      ],
    },
  ];

  const nonFunctionalMatrixHeaders = [
    "Investigation Vector",
    "Silent Failure Mode",
    "Diagnostic Inspection Seam",
    "Acceptance Baseline",
  ];

  const nonFunctionalMatrixAccessors = [
    "vector",
    "failureMode",
    "seam",
    "baseline",
  ];

  const nonFunctionalMatrixRows = [
    {
      vector: "Performance & Latency",
      failureMode: "Unindexed SQL joins or redundant backend fetches increase response duration.",
      seam: "DevTools Network Timing (TTFB) & Server Transaction Traces.",
      baseline: "API responses resolve within performance budgets; zero perceptible UI latency.",
    },
    {
      vector: "Accessibility (a11y)",
      failureMode: "Modal containers trap keyboard focus or strip active outline rings.",
      seam: "Tab/Shift+Tab traversal, DOM activeElement, and ARIA roles.",
      baseline: "Unbroken keyboard focus loop, visible focus rings, and valid WCAG 2.x AA contrast.",
    },
    {
      vector: "Telemetry & Analytics",
      failureMode: "Event listeners fire multiple times on click, corrupting business intelligence.",
      seam: "Network tracking beacon payloads (POST /collect, /analytics).",
      baseline: "Exactly one event fired per interaction with sanitized schema parameters.",
    },
    {
      vector: "Security & Data Sanctity",
      failureMode: "Remediation exposes unmasked customer PII or auth tokens in logs.",
      seam: "Browser Console, stdout/stderr container logs, and URL query strings.",
      baseline: "Zero plaintext passwords, auth tokens, or PII exposed in application logs.",
    },
    {
      vector: "Log Stability & Alerts",
      failureMode: "Handled exceptions generate continuous warning loops in APM dashboards.",
      seam: "Container error logs, Datadog/Sentry ingest streams.",
      baseline: "Clean execution pass with zero secondary error spikes or telemetry alert floods.",
    },
  ];

  const qaPairs = [
    {
      question: "Why is a functional-only retest pass considered a failure under the POT standard?",
      answer:
        "A fix that satisfies functional acceptance criteria while degrading latency, trapping keyboard users, or leaking sensitive customer data introduces systemic risk. Quality represents full-stack integrity, not just an isolated passing button.",
    },
    {
      question: "How is a performance quick pass executed without heavy load-testing infrastructure?",
      answer:
        "Inspect the DevTools Network panel during execution. Compare Time to First Byte (TTFB), total download duration, and query execution times against the pre-fix baseline to identify regressions caused by unindexed joins or redundant network calls.",
    },
    {
      question: "What basic accessibility checks are mandatory during defect retesting?",
      answer:
        "Navigate the remediated workflow using only Tab, Shift+Tab, Enter, Space, and Escape. Verify that the focus indicator remains visible, focus order remains logical, no keyboard traps occur, and color contrast complies with WCAG standards.",
    },
    {
      question: "How do subtle code fixes corrupt business telemetry?",
      answer:
        "Refactoring event handlers or lifecycle hooks can bind tracking triggers repeatedly, firing multiple analytics payloads per interaction. This inflates conversion metrics, skews product analytics, and misinforms business decisions.",
    },
    {
      question: "What constitutes a security violation during post-fix log review?",
      answer:
        "Logging unmasked customer credit cards, personal identifiers, session JWTs, or API secrets into browser consoles, network URLs, or application stdout streams violates compliance standards like GDPR, PCI-DSS, and HIPAA.",
    },
    {
      question: "Why should container logs and browser consoles be checked if the UI succeeds?",
      answer:
        "Code modifications often introduce handled exceptions that render correctly on screen but flood logging infrastructure behind the scenes, creating alert noise that masks critical production anomalies.",
    },
    {
      question: "How does the POT prevent 'The Blind Pass' across non-functional seams?",
      answer:
        "The Blind Pass is prevented by inspecting network waterfalls, DOM focus indicators, and persistent server logs alongside the UI, verifying that visual success reflects true operational stability across the stack.",
    },
    {
      question: "What immediate action is taken if a fix passes functionally but degrades API latency?",
      answer:
        "The ticket status is suspended. The latency delta, TTFB metrics, and network waterfall captures are documented on the card, and the issue is triaged with engineering to resolve the query or compute inefficiency.",
    },
    {
      question: "Why are non-functional regressions harder to detect than functional breaks?",
      answer:
        "Functional breaks produce visible errors or blocked flows, whereas non-functional regressions—like a two-second latency increase or duplicate analytics events—execute silently until escalated by customers or data teams.",
    },
    {
      question: "How does documenting non-functional checks support compliance audits?",
      answer:
        "Attaching explicit accessibility evaluations, sanitized network payloads, and latency metrics to the retest record provides an auditable history proving the software satisfies regulatory and performance standards.",
    },
  ];

  return (
    <>
      <Heading
        heading="Non-Functional Impacts – Quick Pass"
        id="non-functional-quick-pass-root"
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/NonFunctional.png"
        imageAlt="Quick non-functional validation after a fix"
        colorClass="lite-blue-r"
        id="retest-nonfunctional-quickpass"
      >
        <p>
          A remediation is incomplete if it resolves an isolated functional
          symptom while introducing hidden non-functional debt. A modified form
          may submit correctly but double total response latency; an interface
          modal may render cleanly while trapping keyboard navigation; a state
          patch may persist data while duplicating analytics events or exposing
          sensitive customer tokens in server logs. Non-functional defects
          threaten operational stability, business compliance, and customer
          trust just as severely as functional crashes.
        </p>

        <p>
          Verifying software requires looking past the visual surface. Assuming
          performance budgets, accessibility standards, analytics fidelity, and
          data security will manage themselves invites regressions. A disciplined
          non-functional quick pass guarantees the deployed software is
          performant, accessible, and auditable across all operating dimensions.
        </p>

        <h4>Core Non-Functional Verification Vectors:</h4>
        <ul>
          <li>
            <strong>Performance Budgets:</strong> Audit network latency, Time to
            First Byte (TTFB), and database query load to prevent latency
            degradation.
          </li>
          <li>
            <strong>Accessibility (a11y):</strong> Validate keyboard tab
            sequences, active focus indicators, ARIA attributes, and color
            contrast compliance.
          </li>
          <li>
            <strong>Analytics &amp; Telemetry:</strong> Verify tracking beacons
            dispatch exactly once with clean schema payloads and valid state
            properties.
          </li>
          <li>
            <strong>Security &amp; Data Sanctity:</strong> Confirm authentication
            tokens, passwords, and customer PII remain redacted from logs,
            storage, and query strings.
          </li>
          <li>
            <strong>Log &amp; Alert Health:</strong> Inspect stdout streams and
            browser developer consoles to ensure error rates and alert
            thresholds remain stable.
          </li>
        </ul>

        <Callout type="tip" title="Integrated Non-Functional Auditing">
          Performance benchmarks, accessibility criteria, telemetry accuracy,
          and data privacy form an integral part of the verification scope.
          Attach network waterfall timings, a11y tool telemetry, and sanitized
          log outputs alongside functional verification proof.
        </Callout>

        <Callout type="danger" title="Compliance Parity">
          An application feature that operates functionally while violating
          performance budgets, corrupting analytics metrics, or leaking
          customer data fails verification. Non-functional regressions carry
          the same operational liability as critical functional defects.
        </Callout>
      </CourseContent>

      <Columns
        heading="Verification Depth Breakdown"
        id="nonfunctional-verification-breakdown"
        colorClass="lite-blue"
        columns={auditColumns}
      />

      <Table
        heading="Non-Functional Audit Matrix"
        id="non-functional-audit-matrix"
        colorClass="lite-blue-r"
        headers={nonFunctionalMatrixHeaders}
        accessors={nonFunctionalMatrixAccessors}
        rows={nonFunctionalMatrixRows}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/SNonFunctional.png"
        imageAlt="Story about a silent performance regression"
        heading="Story: The Silent Latency Spike"
        colorClass="story-course"
        id="story-nonfunctional"
      >
        <p>
          A defect was filed when an e-commerce checkout submission button
          intermittently failed to dispatch orders. The engineering team patched
          the button event handler and transitioned the card to{" "}
          <strong>Ready for Retest</strong>.
        </p>
        <p>
          The assigned verifier clicked the button in the staging tier, observed
          the order confirmation modal mount cleanly, captured a UI screenshot,
          and closed the ticket as <strong>Fixed</strong> without inspecting
          the DevTools Network waterfall or server traces.
        </p>
        <p>
          Two weeks post-release, customer analytics escalated catastrophic cart
          abandonment: checkout processing duration had surged from 800
          milliseconds to nearly ten seconds. The code remediation had introduced
          an unindexed relational join that executed across every checkout call.
          While the button operated functionally, the performance regression
          inflicted severe commercial loss and forced an emergency rollback.
        </p>

        <Callout type="warning" title="The Latency Blindspot">
          Evaluating only the visual outcome while ignoring network timing and
          query execution leaves architecture vulnerable to severe latency
          regressions.
        </Callout>

        <Callout type="info" title="Operational Takeaway">
          Non-functional integrity is non-negotiable. Functional sign-off paired
          with unmonitored performance drops or compliance failures remains an
          unacceptable release risk.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Non-Functional Impacts – Quick Pass"
        id="retest-nonfunctional-qacontent"
        qaPairs={qaPairs}
      />
    </>
  );
}

export default memo(NonFunctionalQuickPass);