import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Table from "@/components/Course/Table";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SetTicketStatus() {
  return (
    <>
      <CourseContent
        imageSrc="images/lms/issue/retest/RegIssue.png"
        imageAlt="Regression identified following bug fix"
        heading="Issue Resolved with Regressions"
        colorClass="lite-blue-r"
        id="issue-regression-found"
      >
        <p>
          Remediating an isolated defect frequently destabilizes surrounding
          components, shared service contracts, or dependent workflows.
          Even when the code diff does not intentionally alter adjacent
          boundaries, systemic tightly coupled dependencies trigger side
          effects that degrade the broader product experience.
        </p>

        <IssueExample
          heading="Isolated Fix Destabilizes Sibling Flow"
          status="Open / In Testing"
          assignedTo="Product Owner"
          symptom="Primary voucher logic executes, but adjacent wallet deduction fails at checkout."
          evidence="Screen recording and application logs capturing unhandled null reference exception when invoking the balance service."
          impact="Transaction processing halts when mixed payment methods are selected."
          why="Remediated discount logic bypassed downstream wallet state initialization."
          attach={["Wallet_Deduction_Crash.mp4", "balance-service-trace.log"]}
          expectedActual={{
            expected:
              "Discount applies and remaining balance deducts from the digital wallet.",
            actual:
              "Discount applies; clicking Pay with Wallet triggers a silent crash (HTTP 500).",
          }}
        />

        <Callout type="tip" title="Traceability Through Linked Records">
          Log <strong>distinct, independent tickets</strong> for regressions
          and link them to the original remediation issue. Discrete records
          preserve release planning clarity, isolate distinct root causes, and
          prevent regressions from being dismissed as incidental testing noise.
        </Callout>

        <Callout type="danger" title="Premature Ticket Closures">
          Do not transition the primary issue to <strong>Fixed</strong> while
          active regressions persist. Maintaining an open or hold status
          confirms overall feature delivery remains incomplete and halts false
          confidence during deployment gates.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Issue Resolved with Regressions"
        id="issue-regression-found-qa"
        qaPairs={[
          {
            question: "How are regressions handled after a primary fix verifies?",
            answer:
              "Log separate tickets for each newly discovered failure, establish issue links to the original ticket, and keep the parent issue in an active state until the entire subsystem settles.",
          },
          {
            question: "Why should regressions be split into distinct tickets?",
            answer:
              "Independent tickets preserve accurate release tracking, assign distinct engineering ownership, and ensure secondary bugs are prioritized rather than buried in historical comment threads.",
          },
          {
            question: "Can an original issue reach Fixed status if adjacent flows break?",
            answer:
              "No. Transitioning to Fixed signals downstream release readiness. If the code remediation broke integrated paths, the delivery increment is unstable.",
          },
          {
            question: "Who receives escalation when regressions emerge?",
            answer:
              "Both the implementing developer and the Product Owner must be alerted immediately to assess regression severity, deployment targets, and sprint priorities.",
          },
        ]}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/EnvFail.png"
        imageAlt="Verification passes in QA but fails in Staging due to configuration drift"
        heading="Environment Drift Failure"
        colorClass="lite-blue"
        id="retest-env-drift"
      >
        <p>
          A verification passing in QA but failing in Staging indicates
          environment drift, incomplete deployment steps, or diverged
          infrastructure state. The ticket reverts to <strong>Open</strong> and
          returns to the <strong>Developer</strong>, with{" "}
          <strong>DevOps or Platform Engineering</strong> alerted for
          investigation. Empirical verification isolates whether root failure
          stems from build tags, database schema versions, runtime flags, or
          network topology.
        </p>

        <IssueExample
          heading="Cross-Environment Parity Failure: QA Pass, Stage Fail"
          status="Open"
          assignedTo="Developer"
          symptom="Order completion succeeds in QA but throws HTTP 500 in Staging during coupon application."
          evidence="Comparative execution captures: QA processes transaction successfully; Staging captures unhandled database column exception via network trace."
          impact="Staging pipeline promotion is blocked, preventing release candidate validation."
          why="Database migration script applied in QA was not executed on the Staging database cluster."
          attach={[
            "QA_Pass_Checkout.mp4",
            "Stage_Fail_Checkout.mp4",
            "BuildLabels_QA_vs_Stage.png",
            "Stage_Network.har",
            "ConfigDiff_Notes.md",
          ]}
          expectedActual={{
            expected:
              "Remediation executes deterministically across both QA and Staging tiers.",
            actual:
              "QA confirms successful order placement; Staging fails with HTTP 500 on voucher apply.",
          }}
        />

        <Callout type="warning" title="Triage: Deployment Fault vs Code Defect">
          Verify whether Staging runs the identical <strong>build hash</strong>{" "}
          and <strong>schema migrations</strong> present in QA. If
          discrepancies exist, log a linked <em>Infrastructure / Deployment</em>{" "}
          ticket to DevOps. If configurations match, evaluate as an{" "}
          <em>environment-specific defect</em> under engineering ownership.
        </Callout>

        <Callout type="tip" title="Dual-Environment Forensics">
          <ul>
            <li>
              <strong>Build &amp; Commit Anchors:</strong> Validate image tags,
              release labels, and commit hashes.
            </li>
            <li>
              <strong>Schema Migrations:</strong> Query database migration
              tables to confirm identical schema versions.
            </li>
            <li>
              <strong>Configuration &amp; Flags:</strong> Compare dynamic
              feature flags, environment variables, and endpoint routes.
            </li>
            <li>
              <strong>Seed Data Parity:</strong> Interrogate entity states,
              test accounts, and role permissions across environments.
            </li>
            <li>
              <strong>Telemetry Artifacts:</strong> Attach HAR traces, console
              outputs, and server exception logs.
            </li>
            <li>
              <strong>Cache Invalidation:</strong> Check CDN asset versions,
              reverse proxy caching rules, and stale front-end bundles.
            </li>
          </ul>
        </Callout>
      </CourseContent>

      <Table
        heading="Environment Diff Matrix"
        id="env-diff-matrix"
        headers={["Inspection Target", "QA State", "Stage State", "Diagnosis"]}
        accessors={["check", "qa", "stage", "notes"]}
        rows={[
          {
            check: "Build / Commit",
            qa: "2025.09.07-114 / a1b2c3",
            stage: "2025.09.07-114 / a1b2c3",
            notes: "Identical binaries confirm failure is data or config related.",
          },
          {
            check: "DB Migration",
            qa: "v83 applied",
            stage: "v82 (missing v83)",
            notes: "Schema drift triggers runtime 5xx SQL exceptions.",
          },
          {
            check: "Feature Flags",
            qa: "coupon_refactor=ON",
            stage: "coupon_refactor=OFF",
            notes: "Toggle mismatch diverts execution into legacy code paths.",
          },
          {
            check: "API Endpoints",
            qa: "svc-coupon.qa.internal",
            stage: "svc-coupon.stage.internal",
            notes: "Targeting distinct backend microservice versions.",
          },
        ]}
      />

      <CourseContent colorClass="lite-blue" id="env-drift-routing">
        <Callout type="danger" title="Environmental Verification Pitfalls">
          <ul>
            <li>
              Revert ticket status directly to Open and assign to Development.
            </li>
            <li>
              Involve DevOps immediately when infrastructure divergence or
              migration failures are confirmed.
            </li>
            <li>
              Attach comparative telemetry from both environments showing
              identical inputs yielding diverged results.
            </li>
            <li>
              Never assume passing verification in QA implies deployment safety
              in higher environments.
            </li>
          </ul>
        </Callout>

        <Callout type="info" title="Cross-Team Ticket Linking">
          When an infrastructure mismatch is verified, log a linked DevOps
          operations task (e.g., <em>“Staging missing DB migration v83”</em>).
          Hold the functional defect ticket in <strong>Open</strong> until
          Staging parity is restored and verified.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Environment Drift Failure"
        id="retest-env-drift-qa"
        qaPairs={[
          {
            question: "Why does a verified fix in QA fail in Staging?",
            answer:
              "Environmental drift: unapplied database migrations, diverged feature toggle configurations, mismatched API gateway routing, or stale container images.",
          },
          {
            question: "Who retains ownership of an environment-specific failure?",
            answer:
              "The ticket returns to Development, with DevOps tagged if telemetry isolates missing deployment steps or infrastructure drift.",
          },
          {
            question: "What artifacts confirm an environment-specific discrepancy?",
            answer:
              "Side-by-side verification logs: exact build tags, schema migration statuses, feature flag dumps, and redacted server error logs from both environments.",
          },
          {
            question: "Why must tickets remain open if QA passed cleanly?",
            answer:
              "Staging failure blocks pipeline release. A ticket represents deliverable software value, not localized unit success; closing it introduces unverified risk to production.",
          },
          {
            question: "How do linked operational tasks prevent lost tickets?",
            answer:
              "A linked DevOps ticket isolates infrastructure remediation while keeping the core defect card visible as a deployment blocker until end-to-end parity is proven.",
          },
        ]}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/PerfImpact.png"
        imageAlt="Remediation succeeds functionally but introduces performance latency"
        heading="Performance Degradation After Fix"
        colorClass="lite-blue-r"
        id="retest-performance-impacted"
      >
        <p>
          Remediations that resolve functional discrepancies can introduce
          severe latency or operational overhead. When execution times or
          compute consumption degrade noticeably, the ticket transitions to{" "}
          <strong>In Testing</strong> or <strong>Needs Review</strong> while
          trade-offs are reviewed. If functional resolution must be accepted
          independently, the card advances to <strong>Fixed</strong> only when a
          dedicated, linked performance regression ticket is logged.
        </p>

        <p>
          Escalations require engineering, product ownership, and release
          stakeholders to evaluate SLA impacts. Where severe degradation breaks
          operational thresholds, deployment gates must block promotion. All
          decisions require documented telemetry to preserve release
          traceability.
        </p>

        <IssueExample
          heading="Functional Resolution with Latency Degradation"
          status="In Testing / Needs Review"
          assignedTo="Product Owner"
          symptom="Notification rendering resolves, but baseline page response degrades from 3 seconds to 45 seconds."
          evidence="Network waterfall trace identifying unindexed N+1 database queries during payload serialization."
          impact="Functional requirement passes, but transaction latency breaches system SLA."
          why="Remediation query loops across unindexed foreign keys on every rendered row."
          attach={[
            "Notification_Latency_Trace.json",
            "HAR_PageLoad_Waterfall.har",
            "DB_Query_Profiling.png",
          ]}
          expectedActual={{
            expected:
              "Notification renders with total page execution settling within 3 seconds.",
            actual:
              "Notification displays correctly, but TTFB and render latency degrade to 45 seconds.",
          }}
        />

        <Callout type="tip" title="Defending Operational Traceability">
          <ul>
            <li>
              Escalate observed latency breaches immediately to engineering and
              product ownership.
            </li>
            <li>
              Log an autonomous <strong>linked performance ticket</strong>{" "}
              capturing exact latency deltas.
            </li>
            <li>
              Attach comparative telemetry: TTFB, DOM complete timings, HAR
              waterfalls, and database query profiles.
            </li>
            <li>
              Document the release trade-off decision directly in the ticket
              history for future compliance review.
            </li>
          </ul>
        </Callout>

        <Callout type="danger" title="Performance Verification Traps">
          <ul>
            <li>
              Never mark an issue Fixed without noting measurable latency or
              resource regressions.
            </li>
            <li>
              Never assume performance dips are unrelated network anomalies
              without inspecting backend traces.
            </li>
            <li>
              Never conceal performance findings inside unstructured comments;
              log formal linked defects.
            </li>
            <li>
              Never make solitary production release decisions when runtime SLAs
              are breached.
            </li>
          </ul>
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Performance Degradation After Fix"
        id="retest-performance-impacted-qa"
        qaPairs={[
          {
            question: "How is status handled when a bug fix degrades runtime performance?",
            answer:
              "Keep the ticket in In Testing or Needs Review. If functional behavior is approved for release, transition to Fixed only after opening and linking a dedicated performance defect.",
          },
          {
            question: "What telemetry best substantiates performance regressions?",
            answer:
              "Comparative before-and-after metrics: HAR network waterfalls, server-side Time to First Byte (TTFB), CPU/memory profiles, and query profiling logs.",
          },
          {
            question: "Who retains authority for release trade-offs under latency spikes?",
            answer:
              "Product and release leadership, informed by engineering and verification findings. Operational risk determines whether to block, defer, or promote.",
          },
          {
            question: "What audit trail is required for performance compromises?",
            answer:
              "A ticket note documenting baseline vs current timings, attached profiling telemetry, the formal acceptance decision from product leadership, and the linked tracking defect.",
          },
        ]}
      />
    </>
  );
}

export default memo(SetTicketStatus);