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
        }images/lms/issue/retest/OneFunction.png`}
        imageAlt="Focus on the Product function, not individual components"
        heading="UI is Fixed, but Backend Still Has Issues"
        id="retest-ui-backend"
      >
        <section aria-labelledby="retest-ui-backend">
          <p>
            Sometimes a defect appears resolved on the <strong>UI</strong> side,
            but the <strong>backend logic</strong> is still failing. In such
            cases, the ticket cannot be marked as <strong>Fixed</strong>. A new
            backend-specific issue should be logged, but the UI issue must also
            remain open. The Product Owner in Test (POT) is under no obligation
            to close individual component tickets until the{" "}
            <em>end-to-end product flow</em> is validated. For example, a
            payment issue may look fixed at the UI level, but logs could still
            show duplicate transactions being created in the backend.
          </p>

          <IssueExample
            heading="UI Fixed, Backend Still Broken - Open"
            status="Open"
            assignedTo="Product Owner"
            symptom="Payment form completes without errors on UI, but backend logs show duplicate transactions."
            evidence="Transaction logs showing duplicate IDs and API response payloads."
            impact="Financial data corruption and double charges to customers."
            why="UI fix bypassed form error handling, but backend logic for transaction commits was not addressed."
            attach={[
              "UI_Payment_Success.png",
              "Backend_Duplicate_Log.txt",
              "API_Response.json",
            ]}
            expectedActual={{
              expected:
                "Payment completes once with a single transaction entry in logs.",
              actual:
                "Payment completes, but backend logs show two duplicate transaction entries.",
            }}
          />

          {/* Merged guidance */}
          <Callout type="danger" title="Do Not Sign Off Prematurely">
            <ul>
              <li>
                Do not promote a ticket to <strong>Fixed</strong> until both UI
                and backend are validated together.
              </li>
              <li>
                Do not ignore backend evidence such as logs, API traces, or data
                corruption.
              </li>
              <li>
                Do not sign off on individual components in isolation —
                end-to-end flows must be proven.
              </li>
            </ul>
          </Callout>

          <Callout type="tip" title="Best Practice">
            Log backend issues or side effects as{" "}
            <strong>separate tickets</strong> and link them to the UI issue.
            This ensures traceability, prevents premature closure, and allows
            all related fixes to be tested in one sitting.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="UI vs Backend Validation"
        headingLevel="h2"
        id="retest-ui-backend-qacontent"
        data-testid="qa-ui-backend"
        qaPairs={[
          {
            question:
              "What should testers do if the UI passes but backend logs show errors?",
            answer:
              "Keep the ticket open, log a backend-specific issue, and link both tickets. End-to-end validation is required.",
          },
          {
            question: "Why can’t UI fixes be signed off independently?",
            answer:
              "Because product quality depends on both UI correctness and backend stability. Closing UI-only ignores systemic risks.",
          },
          {
            question: "What evidence is required to prove backend impact?",
            answer:
              "Logs, API traces, database records, and any artifacts showing failures or data corruption.",
          },
          {
            question: "Who decides when the ticket can be marked Fixed?",
            answer:
              "The Product Owner or POT, based on validation that both UI and backend flows are stable with no harmful side effects.",
          },
        ]}
      />

      <hr />

      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/retest/TeamValidation.png`}
        imageAlt="Critical issue requiring double validation"
        heading="Fix Verified, But Needs Double Validation (Critical Issues)"
        id="retest-double-validation"
        data-testid="retest-double-validation"
      >
        <section aria-labelledby="retest-double-validation">
          <p>
            When an issue is <strong>critical or high-visibility</strong>,
            single-person validation is insufficient. Even if the fix appears to
            work, avoid moving directly to <strong>Fixed</strong>. Keep the
            ticket <strong>In Testing</strong>
            until multiple stakeholders sign off to reduce blind spots and
            increase confidence.
          </p>

          <p>
            Pair with another Product Owner in Test (POT), developer, or product
            owner for co-validation. In high-risk areas (payments,
            authentication, compliance), require independent retests by both the{" "}
            <strong>Reporter</strong> and a<strong> Non-Reporter</strong> to
            gain complementary perspectives.
          </p>

          <Callout type="tip" title="Recommendations for Critical Issues">
            <ul>
              <li>
                <strong>Pair testing:</strong> Validate alongside another
                POT/dev/PO for shared accountability.
              </li>
              <li>
                <strong>Dual sign-off:</strong> Require confirmations from both
                Reporter and Non-Reporter.
              </li>
              <li>
                <strong>Hold status:</strong> Keep <strong>In Testing</strong>{" "}
                until all validations are complete.
              </li>
              <li>
                <strong>Show the work:</strong> Demo in daily scrum or a focused
                review before progressing.
              </li>
              <li>
                <strong>Document both runs:</strong> Attach artifacts from each
                validation and note any differences in approach or environment.
              </li>
            </ul>
          </Callout>

          <Callout type="danger" title="Avoid These Pitfalls">
            <ul>
              <li>Do not close after a single retest on critical fixes.</li>
              <li>
                Do not treat one person’s validation as sufficient for
                high-visibility defects.
              </li>
              <li>
                Do not skip documentation when multiple validators are involved.
              </li>
            </ul>
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Double Validation for Critical Issues"
        headingLevel="h2"
        id="retest-double-validation-qacontent"
        data-testid="retest-double-validation-qa"
        qaPairs={[
          {
            question: "When is double validation required?",
            answer:
              "For high-risk or high-visibility areas such as payments, authentication, security, or compliance features.",
          },
          {
            question: "Who should perform the independent retests?",
            answer:
              "Preferably the original Reporter and a Non-Reporter (or a POT/dev/PO pairing) to cover different viewpoints.",
          },
          {
            question: "What must be captured for each validation run?",
            answer:
              "Separate artifacts (screens, logs, traces), environment/build details, and a brief note on approach so results are comparable.",
          },
          {
            question: "When can the ticket move to Fixed?",
            answer:
              "Only after all required validators have signed off and evidence from both runs is attached.",
          },
        ]}
      />

      <HeroTable
        id="status-outcomes-retest"
        data-testid="status-outcomes-retest"
        headers={["Scenario", "Status", "Key Actions"]}
        accessors={["scenario", "status", "actions"]}
        rows={[
          {
            scenario: "Issue is Not Resolved",
            status: "Re-Open / Not Fixed",
            actions: (
              <ul>
                <li>
                  Attach fresh, time-stamped artifacts proving the failure
                  persists.
                </li>
                <li>Record environment/build and exact test data used.</li>
                <li>Tag the owning developer for immediate visibility.</li>
              </ul>
            ),
          },
          {
            scenario: "Issue Resolved, But Behavior Has Changed",
            status: "In Testing",
            actions: (
              <ul>
                <li>
                  Escalate to Developer + Product Owner (POT) for acceptance.
                </li>
                <li>
                  Provide side-by-side <strong>Old vs New</strong> behavior
                  evidence.
                </li>
                <li>Hold status until product leadership signs off.</li>
              </ul>
            ),
          },
          {
            scenario: "Issue Resolved without Issues",
            status: "Fixed",
            actions: (
              <ul>
                <li>
                  Verify the defect and dependent areas; no regressions
                  observed.
                </li>
                <li>
                  Attach proof (screenshots, logs, video) with retest notes.
                </li>
                <li>Progress to the next environment confidently.</li>
              </ul>
            ),
          },
          {
            scenario: "Issue Resolved, Regression Issues Found",
            status: "Open / In Testing",
            actions: (
              <ul>
                <li>
                  Open separate regression ticket(s) and link to the original.
                </li>
                <li>
                  Keep the original issue Open until stability is confirmed.
                </li>
                <li>
                  Include full context and artifacts for each linked item.
                </li>
              </ul>
            ),
          },
          {
            scenario: "Issue Resolved in One Environment, Failing in Another",
            status: "Open",
            actions: (
              <ul>
                <li>
                  Reassign to Development; tag DevOps/Release if deployment
                  mismatch suspected.
                </li>
                <li>
                  Attach QA-pass vs Stage-fail evidence with build/commit IDs.
                </li>
                <li>
                  Highlight drift (migrations, flags/configs, endpoints,
                  caching).
                </li>
              </ul>
            ),
          },
          {
            scenario: "Issue Fixed, But Performance or Usability Impacted",
            status: "In Testing / Needs Review",
            actions: (
              <ul>
                <li>Discuss in scrum or escalate to product/release owners.</li>
                <li>Open a new linked performance/usability ticket.</li>
                <li>
                  Attach before/after metrics (timings, HAR/trace) and
                  rationale.
                </li>
              </ul>
            ),
          },
          {
            scenario: "UI Fixed, Backend Still Has Issues",
            status: "Open",
            actions: (
              <ul>
                <li>
                  Keep UI ticket Open; log a backend-specific ticket and
                  cross-link.
                </li>
                <li>Attach logs/API traces proving backend impact.</li>
                <li>Require end-to-end validation before any closure.</li>
              </ul>
            ),
          },
          {
            scenario: "Fix Verified, Needs Double Validation (Critical)",
            status: "In Testing",
            actions: (
              <ul>
                <li>
                  Require dual sign-off (Reporter + Non-Reporter / POT/dev
                  pairing).
                </li>
                <li>
                  Attach artifacts from both validation runs with environment
                  details.
                </li>
                <li>
                  Move to Fixed only after all required validators approve.
                </li>
              </ul>
            ),
          },
        ]}
      />
    </>
  );
}

export default memo(SetTicketStatus);
