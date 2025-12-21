import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import HeroTable from "@hero/HeroTable";
import IssueExample from "@hero/IssueExample";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function SetTicketStatus() {
  return (
    <>
      <hr />
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/retest/RegIssue.png`}
        imageAlt="Regression found after issue fix"
        heading="Issue Resolved, Regression Issues Found"
        id="issue-regression-found"
        data-testid="issue-regression-found"
      >
        <section aria-labelledby="issue-regression-found">
          <p>
            The original defect may be fixed, but the surrounding product area
            starts showing new breakage. This often happens because the fix-code
            interacts with shared components, dependencies, or workflows. Even
            if the developer’s code is not directly at fault, the user
            experience is still disrupted.
          </p>

          <IssueExample
            heading="Issue Resolved, Regression Issue Found - Open / In Testing"
            status="Open / In Testing"
            assignedTo="Product Owner"
            symptom="Original issue resolved, but related feature is broken."
            evidence="Screenshots or logs showing new breakage in related features."
            impact="Further code changes are required, and related features may continue to be affected."
            why="Even though the original fix worked, the overall problem space is not stable."
            attach="Open a new ticket for the new issue and link it to the current ticket."
          />

          <Callout type="tip" title="Best Practice">
            Always open <strong>separate tickets</strong> for regressions and
            link them to the original issue. This creates traceability, makes
            release decisions clearer, and prevents regressions from being
            treated as one-off glitches.
          </Callout>

          <Callout type="danger" title="Critical Reminder">
            Do not mark the original issue as <strong>Fixed</strong> while
            regressions are still present. Keeping it open signals that the work
            is incomplete and prevents false confidence during release planning.
          </Callout>
        </section>
      </CourseContent>
      <PrsnUttar
        heading="Regression Issues After a Fix"
        headingLevel="h2"
        id="issue-regression-found-qacontent"
        data-testid="issue-regression-found-qa"
        qaPairs={[
          {
            question: "What should be done if regressions appear after a fix?",
            answer:
              "Open separate tickets for each regression, link them to the original issue, and keep the original ticket open until stability is confirmed.",
          },
          {
            question: "Why open separate tickets for regressions?",
            answer:
              "It maintains traceability, ensures regressions are visible in planning, and prevents them from being dismissed as isolated glitches.",
          },
          {
            question:
              "Should the original issue be closed when regressions exist?",
            answer:
              "No. Keeping it open signals that the work is incomplete and prevents false confidence during release planning.",
          },
          {
            question: "Who should be notified when regressions are found?",
            answer:
              "Developers and the Product Owner should be tagged so impact is understood and priorities can be adjusted quickly.",
          },
        ]}
      />
      <hr />

      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/retest/EnvFail.png`}
        imageAlt="Pass in QA, fail in Stage due to environment drift"
        heading="Issue Resolved in One Environment, Failing in Another"
        id="retest-env-drift"
        data-testid="retest-env-drift"
      >
        <section aria-labelledby="retest-env-drift">
          <p>
            A fix that passes in QA but fails in Stage is a clear sign of
            environment drift or incomplete deployment. The ticket must move
            back to
            <strong> Open</strong> and be assigned to the{" "}
            <strong>Developer</strong>, with <strong>DevOps/Release</strong>{" "}
            tagged for investigation. The tester’s role is to prove the
            difference is real and pinpoint whether it comes from build, config,
            data, or infrastructure — not to debate whether QA “should be
            enough.”
          </p>

          <IssueExample
            heading="Environment-Specific Failure — QA Pass, Stage Fail"
            status="Open"
            assignedTo="Developer"
            symptom="Checkout succeeds in QA but returns HTTP 500 in Stage when applying a coupon."
            evidence="Side-by-side retest: QA shows success, Stage shows error; HAR file and server logs captured for Stage."
            impact="Stage cannot be promoted to Prod; release blocked and customer impact likely if shipped."
            why="Suspected environment mismatch (e.g., missing DB migration in Stage or feature flag/config difference)."
            attach={[
              "QA_Pass_Checkout.mp4",
              "Stage_Fail_Checkout.mp4",
              "BuildLabels_QA_vs_Stage.png",
              "Stage_Network.har",
              "ConfigDiff_Notes.md",
            ]}
            expectedActual={{
              expected:
                "Fix behaves consistently across QA and Stage; checkout succeeds in both.",
              actual: "QA passes; Stage fails with HTTP 500 on coupon apply.",
            }}
          />

          <Callout
            type="warning"
            title="Decide Quickly: Deployment Mismatch vs. Code Defect"
          >
            Confirm whether Stage is running the same{" "}
            <strong>build/artifacts</strong>
            and <strong>migrations</strong> as QA. If not, open a linked{" "}
            <em>Deployment Mismatch</em> task to DevOps. If yes, treat it as an
            <em> environment-specific defect</em> and keep ownership with
            Development.
          </Callout>

          <Callout type="tip" title="What to Capture in Both Environments">
            <ul>
              <li>
                <strong>Build &amp; Commit IDs:</strong> build labels, commit
                SHAs, image tags.
              </li>
              <li>
                <strong>Schema/Migrations:</strong> applied migration versions
                or logs.
              </li>
              <li>
                <strong>Config &amp; Flags:</strong> feature toggles, env vars,
                API endpoints.
              </li>
              <li>
                <strong>Data Parity:</strong> same test accounts, seed data,
                roles.
              </li>
              <li>
                <strong>Evidence:</strong> videos, screenshots, HAR/trace,
                server logs (redacted).
              </li>
              <li>
                <strong>Caching/CDN:</strong> asset versions, invalidation
                status, stale bundles risk.
              </li>
            </ul>
          </Callout>

          <HeroTable
            heading="Environment Diff Matrix (QA vs Stage)"
            id="env-diff-matrix"
            data-testid="env-diff-matrix"
            headers={["Check", "QA", "Stage", "Notes"]}
            accessors={["check", "qa", "stage", "notes"]}
            rows={[
              {
                check: "Build / Commit",
                qa: "2025.09.07-114 / a1b2c3",
                stage: "2025.09.07-114 / a1b2c3",
                notes: "If different, suspect wrong deploy or partial rollout.",
              },
              {
                check: "DB Migration",
                qa: "v83 applied",
                stage: "v82 (missing v83)",
                notes: "Mismatch commonly causes 5xx or logic errors.",
              },
              {
                check: "Feature Flags",
                qa: "coupon_refactor=ON",
                stage: "coupon_refactor=OFF",
                notes: "Flag drift changes code paths.",
              },
              {
                check: "API Endpoints",
                qa: "svc-coupon.qa.internal",
                stage: "svc-coupon.stage.internal",
                notes: "Pointing to different versions/backends?",
              },
            ]}
          />

          <Callout type="danger" title="Critical Reminders">
            <ul>
              <li>Move the ticket back to Open and assign to Development.</li>
              <li>Tag DevOps/Release if deployment mismatch is suspected.</li>
              <li>
                Attach pass/fail artifacts from both environments with build,
                schema, and flag details.
              </li>
              <li>Do not assume a QA pass guarantees Stage/Prod stability.</li>
              <li>Do not leave issues “In Testing” while Stage is failing.</li>
            </ul>
          </Callout>

          <Callout type="info" title="Owner Routing & Linking">
            If a deployment mismatch is confirmed,{" "}
            <strong>open a linked DevOps ticket</strong>
            (e.g., “Stage not on build 114” or “Migration v83 not applied”).
            Keep the original defect <strong>Open</strong> until Stage behavior
            matches QA and is verified with evidence.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Environment Drift Failures"
        headingLevel="h2"
        id="retest-env-drift-qacontent"
        data-testid="retest-env-drift-qa"
        qaPairs={[
          {
            question:
              "What does it mean if a fix passes in QA but fails in Stage?",
            answer:
              "It usually indicates environment drift or incomplete deployment, such as missing migrations, config differences, or stale builds.",
          },
          {
            question: "Who should own the ticket when Stage fails?",
            answer:
              "The ticket moves back to Development, with DevOps/Release tagged if a deployment mismatch is suspected.",
          },
          {
            question:
              "What must testers capture when reporting environment drift?",
            answer:
              "Artifacts from both environments: build IDs, migration states, config/flag values, data parity notes, and evidence like logs or HAR traces.",
          },
          {
            question: "Why not close the issue if QA passes?",
            answer:
              "Because failure in Stage means the product cannot progress to Production safely; closing it would create false confidence.",
          },
          {
            question: "What is the role of linked tickets?",
            answer:
              "If the failure is a deployment mismatch, a linked DevOps ticket ensures accountability while the defect ticket remains open until verified.",
          },
        ]}
      />

      <hr />
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/retest/PerfImpact.png`}
        imageAlt="Functional fix works but usability or performance suffers"
        heading="Issue Fixed, But Performance or Usability Impacted"
        id="retest-performance-impacted"
      >
        <section aria-labelledby="retest-performance-impacted">
          <p>
            Not all fixes are clean wins. Sometimes the original defect is
            resolved, yet performance or usability takes a noticeable hit. In
            these cases, keep the ticket <strong>In Testing</strong> or{" "}
            <strong>Needs Review</strong>
            while the team decides next steps. If the functional issue is
            confirmed resolved, it may be set to <strong>Fixed</strong>, but a
            <strong> new performance/usability issue</strong> must be logged and
            linked.
          </p>
          <p>
            Decide collaboratively (scrum or immediate escalation) so
            development, QA, product, and release stakeholders understand
            trade-offs. For severe impact, consider blocking the release.
            Whatever the outcome, document it transparently with evidence so
            future reviewers see both the decision and the rationale.
          </p>

          <IssueExample
            heading="Functionality Fixed, Performance Degraded"
            status="In Testing / Needs Review / Fixed"
            assignedTo="Product Owner / Team"
            symptom="Notification bar appears as expected, but page load time increased from 3 seconds to 3 minutes."
            evidence="HAR file showing request latency, timestamped screen recording of page load."
            impact="Customers see the correct message, but overall experience is degraded, leading to frustration."
            why="Additional database queries introduced by the fix; performance not validated during retest."
            attach={[
              "Notification_Loading_Video.mp4",
              "HAR_PageLoad_Trace.json",
              "PerfMetrics_BeforeAfter.png",
            ]}
            expectedActual={{
              expected:
                "Notification bar appears quickly, with page load in ~3 seconds.",
              actual:
                "Notification bar appears, but page takes ~3 minutes to load.",
            }}
          />

          {/* Merged guidance: keep only unique, non-repetitive callouts */}
          <Callout type="tip" title="Collaborate and Preserve Traceability">
            <ul>
              <li>
                Discuss the impact in scrum or escalate immediately to decision
                makers.
              </li>
              <li>
                Log a <strong>new linked ticket</strong> for
                performance/usability regressions.
              </li>
              <li>
                Attach before/after metrics (timings, HAR, CPU/DB cost) and a
                short screen recording.
              </li>
              <li>
                Record the decision and rationale so it’s auditable later.
              </li>
            </ul>
          </Callout>

          <Callout type="danger" title="Avoid These Pitfalls">
            <ul>
              <li>
                Don’t mark <strong>Fixed</strong> without noting degraded
                performance or usability.
              </li>
              <li>Don’t assume the slowdown is unrelated without evidence.</li>
              <li>
                Don’t bury findings in comments — open a separate, linked issue.
              </li>
              <li>
                Don’t decide in isolation; involve product/release owners.
              </li>
            </ul>
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Performance/Usability Impact After a Fix"
        headingLevel="h2"
        id="retest-performance-impacted-qacontent"
        qaPairs={[
          {
            question:
              "How should status be handled when performance drops after a fix?",
            answer:
              "Keep the ticket In Testing or Needs Review. If the functional defect is resolved, you may set it to Fixed, but open a new linked ticket for the performance/usability issue.",
          },
          {
            question: "What evidence best demonstrates the impact?",
            answer:
              "Before/after timings, HAR/trace files, resource/DB cost snapshots, and a short screen recording that shows the user-perceived delay.",
          },
          {
            question: "Who makes the go/no-go decision?",
            answer:
              "Product and release leadership, informed by QA and engineering. Use scrum or an immediate escalation to reach a decision quickly.",
          },
          {
            question: "How should the decision be documented?",
            answer:
              "Add a concise note summarizing the impact, attached evidence, the decision (block, proceed, or defer), and links to the new regression ticket.",
          },
        ]}
      />
    </>
  );
}

export default memo(SetTicketStatus);
