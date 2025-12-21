import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import IssueExample from "@hero/IssueExample";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function SetTicketStatus() {
  return (
    <>
      <hr />
      <CourseContent
        heading="Set Ticket Status"
        colorClass="head-color"
        headingLevel="h1"
        id="set-ticket-head"
      ></CourseContent>
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/retest/FixStatus.png`}
        imageAlt="Fix Status for Retested Tickets"
        id="set-ticket-status"
      >
        <section aria-labelledby="set-ticket-status">
          <p>
            Setting the right ticket status during retesting is not just an
            administrative step — it’s a signal of product health, team
            accountability, and release readiness. Each scenario in regression
            handling requires a disciplined choice: whether to re-open, keep in
            testing, mark fixed, or leave open for linked regressions. Clear,
            evidence-backed status updates prevent confusion, reduce politics,
            and ensure that everyone from developers to product owners
            understands exactly where an issue stands.
          </p>
        </section>
      </CourseContent>
      <hr />
      <CourseContent
        heading="Closed in a Lower Environment"
        id="final-closure-lower-env"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/retest/CloseLower.png`}
        imageAlt="Closing an issue after verification in a lower (non-production) environment"
        data-testid="final-closure-lower-env"
      >
        <section
          aria-labelledby="final-closure-lower-env"
          data-testid="final-closure-lower-env-section"
        >
          <p>
            Closing an issue in a lower environment without promoting it to the
            next stage is a standard and efficient practice when the scope of
            the issue is limited. This approach saves time and resources by
            avoiding unnecessary deployments and re-verification in environments
            where the fix isn&apos;t needed.
          </p>

          <p>
            <strong>The Rationale</strong>
          </p>
          <p>
            This decision is made based on the origin and scope of the issue.
            The core principle is simple: if a problem was found and fixed in a
            specific, contained environment (like a development or QA server)
            and was never present in higher environments (like staging or
            production), there is no need to push the fix further up the
            pipeline.
          </p>

          <p>
            <strong>Example:</strong> A developer is working on a new feature
            and discovers a minor bug in the QA environment that was introduced
            during their current development cycle. This bug does not exist in
            the live production version of the software. Once the bug is fixed
            and verified by a tester in the QA environment, the ticket can be
            closed immediately. Promoting this fix to staging or production
            would be redundant, as those environments were never impacted by the
            issue.
          </p>

          <p>
            <strong>Decision Factors</strong>
          </p>
          <ul data-testid="final-closure-factors">
            <li>
              <strong>Origin of the Issue:</strong> Where was the bug first
              reported? If it was logged against a lower environment, it&apos;s
              a strong indicator that it can be closed there.
            </li>
            <li>
              <strong>Impact:</strong> Did the issue ever exist in higher,
              customer-facing environments? If the answer is no, it&apos;s a
              candidate for immediate closure.
            </li>
            <li>
              <strong>Risk:</strong> The risk of a failed deployment or
              introducing a new bug is eliminated by not promoting the fix.
            </li>
          </ul>

          <p>
            This process is a streamlined way to manage issues that are part of
            the normal development flow, ensuring that teams focus on resolving
            defects that directly impact the product as it exists in the live
            environment.
          </p>

          <Callout
            type="tip"
            title="Close-in-Lower-Env Checklist"
            data-testid="final-closure-checklist"
          >
            <ul aria-label="Close in lower environment checklist">
              <li>
                Fix verified in the same lower environment where it was found.
              </li>
              <li>
                Evidence attached: steps, data, screenshots/video, logs,
                build/version.
              </li>
              <li>
                Ticket note includes origin/scope and rationale for not
                promoting.
              </li>
              <li>
                Labels/tags updated (e.g., env:QA, scope:feature-branch,
                no-prod-impact).
              </li>
            </ul>
          </Callout>

          <Callout
            type="danger"
            title="Do Not Close Here If…"
            data-testid="final-closure-caution"
          >
            <ul aria-label="Caution conditions for final closure">
              <li>The bug was seen in UAT or Production at any point.</li>
              <li>
                Shared code paths are affected across environments or services.
              </li>
              <li>
                There are pending merges/promotions that could reintroduce the
                issue.
              </li>
              <li>
                Evidence is incomplete or not reproducible by a second tester.
              </li>
            </ul>
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Final Closure in a Lower Environment"
        headingLevel="h2"
        id="final-closure-lower-env-qa"
        data-testid="final-closure-lower-env-qa"
        qaPairs={[
          {
            question:
              "When is it acceptable to close in QA/Dev without promoting?",
            answer:
              "When the defect was introduced and fixed only in a lower environment, never existed in UAT/Production, and has been verified with clear evidence.",
          },
          {
            question:
              "What should be documented on the ticket when closing here?",
            answer:
              "Origin environment, build/version, verification steps and artifacts, rationale for non-promotion, and labels indicating no impact to higher environments.",
          },
          {
            question: "What are the risks of promoting unnecessarily?",
            answer:
              "Wasted deployments, potential regressions, and noise in pipelines. If higher environments were never affected, promotion adds cost without benefit.",
          },
          {
            question: "What if the bug later appears in staging or production?",
            answer:
              "Reopen or create a new ticket linked to the original, promote the fix appropriately, and verify in the environment where the defect was observed.",
          },
          {
            question: "How do we ensure auditability months later?",
            answer:
              "Keep time-stamped evidence, note the exact environment/build, and record the closure rationale and approver in the ticket history.",
          },
        ]}
      />

      <hr />
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/retest/NoFix.png`}
        imageAlt="Issue reproducing as originally described"
        heading="Issue is Not Resolved"
        id="retest-not-fixed"
        data-testid="retest-not-fixed"
      >
        <section aria-labelledby="retest-not-fixed">
          <p>
            Sometimes a ticket is set to <strong>Testing Ready</strong> even
            though no attempt was made to fix the issue. In this case, the
            ticket should be marked <strong>Re-Open / Not Fixed</strong> with
            fresh evidence attached to prove that the failure still occurs. Even
            if the outcome looks identical to the original, retesters must
            document the environment, data used, and updated artifacts so there
            is no ambiguity about what was verified. Tagging the developer
            ensures immediate visibility and avoids wasted cycles.
          </p>

          <IssueExample
            heading="Issue reproducing as originally described - Not Fixed / Open to DEV"
            status="Not Fixed / Open to DEV"
            assignedTo="Non-Reporter Tester"
            symptom="Checkout still fails when applying a discount code."
            evidence="Video and logs showing error 500 on discount apply with current date time stamp."
            impact="Users cannot complete purchases with discount codes."
            why="Underlying validation logic not updated in backend service."
            attach={["Discount_Error_500.mp4", "server-log-snippet.txt"]}
            expectedActual={{
              expected: "Discount applied and checkout succeeds",
              actual: "System returns error 500",
            }}
          />

          <Callout type="tip" title="Good Practice">
            <ul>
              <li>
                Reproduce the original failure and capture fresh artifacts.
              </li>
              <li>Mark status as Re-Open / Not Fixed with full context.</li>
              <li>Tag the developer for visibility.</li>
            </ul>
          </Callout>

          <Callout type="danger" title="What Not to Do">
            <p>
              Never close the loop with vague comments like{" "}
              <strong>“Still failing”</strong>
              or <strong>“Not Fixed”</strong> on their own. Without fresh,
              time-stamped artifacts, there is no proof the retest occurred.
              Always attach updated evidence — screenshots, logs, or videos — so
              the audit trail is clear, reproducible, and defensible months
              later.
            </p>
            <ul>
              <li>Do not assume old evidence is sufficient.</li>
              <li>
                Do not leave vague comments without details or attachments.
              </li>
            </ul>
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Issue is Not Resolved"
        headingLevel="h2"
        id="retest-not-fixed-qacontent"
        data-testid="retest-not-fixed-qa"
        qaPairs={[
          {
            question: "When should a ticket be marked Re-Open / Not Fixed?",
            answer:
              "When the original failure still reproduces on the target build and environment, or when no fix attempt was actually deployed.",
          },
          {
            question: "What must be attached to support Not Fixed?",
            answer:
              "Fresh artifacts captured at verification time: screenshots, short video, logs or DB queries (with sensitive data redacted), plus timestamps and environment/build identifiers.",
          },
          {
            question: "What details should the retest note include?",
            answer:
              "Exact steps executed, precise test data/identifiers used, target environment and build/commit, expected vs actual results, and links to related issues/PRs.",
          },
          {
            question: "Why are old artifacts insufficient?",
            answer:
              "They do not prove today's validation on the current build or configuration. Fresh evidence confirms the retest actually occurred and is reproducible.",
          },
          {
            question: "Who should be notified when reopening?",
            answer:
              "Tag the owning developer or team channel so the status change and evidence are immediately visible and next actions can be planned.",
          },
          {
            question: "What common pitfalls should be avoided?",
            answer:
              "Vague comments like “Still failing,” missing environment/build info, relying on prior evidence, or neglecting to link supporting artifacts.",
          },
          {
            question: "What strengthens the audit trail?",
            answer:
              "Clear, time-stamped artifacts, explicit environment/build and feature toggle states, and concise rationale for the Not Fixed decision.",
          },
        ]}
      />

      <hr />
      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/retest/FixChanged.png`}
        imageAlt="Feature works but behavior is different than before"
        heading="Issue is Resolved, But Behavior Has Changed"
        id="retest-behavior-changed"
        data-testid="retest-behavior-changed"
      >
        <section aria-labelledby="retest-behavior-changed">
          <p>
            Sometimes a defect is fixed, but the resulting behavior is not the
            same as before. The ticket should be marked{" "}
            <strong>In Testing</strong>, and the change escalated to both the
            developer and the Product Owner (or POT) for review. The decision on
            whether the new behavior is acceptable belongs to product leadership
            — not to the individual tester. Product knowledge, organizational
            context, and software practice standards must guide the call.
          </p>

          <IssueExample
            heading="Issue is Resolved, But Behavior Has Changed - In Testing"
            status="In Testing"
            assignedTo="Product Owner"
            symptom="Notifications now appear as a full-width bar instead of the original snack bar."
            evidence="Side-by-side screenshots comparing snack bar vs notification bar after fix."
            impact="The change alters user experience and may disrupt consistency with existing UI guidelines."
            why="Developer replaced snack bar component with a notification bar during refactor."
            attach={["SnackBar_Before.png", "NotificationBar_After.png"]}
            expectedActual={{
              expected:
                "Snack bar appears briefly at the bottom as per original design.",
              actual:
                "Notification bar spans across the top of the screen instead.",
            }}
          />

          <Callout type="tip" title="Good Practice">
            Always capture a side-by-side comparison of{" "}
            <strong>Old Behavior vs New Behavior</strong>. This helps
            decision-makers quickly judge whether the change is acceptable.
          </Callout>

          <Callout type="danger" title="What Not to Do">
            <ul>
              <li>
                Tag both the developer and Product Owner (POT) for review.
              </li>
              <li>Attach side-by-side artifacts of old vs new behavior.</li>
              <li>
                Mark the ticket as In Testing until product acceptance is given.
              </li>
              <li>Do not decide on your own if the change is acceptable.</li>
              <li>
                Do not move the issue to Fixed without Product Owner input.
              </li>
            </ul>
          </Callout>
        </section>
      </CourseContent>
      <PrsnUttar
        heading="Behavior Changed After Fix"
        id="retest-behavior-changed-qacontent"
        data-testid="retest-behavior-changed-qa"
        qaPairs={[
          {
            question: "What should be done if behavior changes after a fix?",
            answer:
              "Mark the ticket as In Testing, capture clear evidence, and escalate to the developer and Product Owner for review.",
          },
          {
            question: "Who decides if the new behavior is acceptable?",
            answer:
              "The Product Owner or product leadership team makes that call, not the individual tester.",
          },
          {
            question: "What evidence is most effective?",
            answer:
              "Side-by-side artifacts showing Old Behavior vs New Behavior, with screenshots, logs, or short videos where possible.",
          },
          {
            question: "What is the tester’s responsibility in this case?",
            answer:
              "To document the difference clearly, tag the right stakeholders, and hold the ticket in In Testing until acceptance is given.",
          },
          {
            question: "What common mistake must be avoided?",
            answer:
              "Moving the issue directly to Fixed without product owner input, or deciding independently whether the change is acceptable.",
          },
        ]}
      />

      <hr />

      <CourseContent
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/retest/IssueFixed.png`}
        imageAlt="Fix verified with no regression issues found"
        heading="Issue Resolved without Issues"
        id="resolved-no-issues"
        data-testid="resolved-no-issues"
      >
        <section aria-labelledby="resolved-no-issues">
          <p>
            When the defect is fixed and all dependent features behave as
            expected, the ticket can be marked <strong>Fixed</strong>. Attach
            all retest notes and evidence to show exactly what was verified.
            With proof in place, the issue is ready to move confidently into the
            next environment.
          </p>

          <IssueExample
            heading="Issue Resolved without Issues - Fixed"
            status="Fixed / Ready for next ENV deploy"
            assignedTo="Self"
            symptom="Checkout button now submits order successfully."
            evidence="Video of checkout flow, logs showing successful transaction, and screenshot of final order confirmation."
            impact="Customers can complete purchases without error."
            why="Developer corrected the checkout button’s click handler logic."
            attach={[
              "Checkout_Success_Video.mp4",
              "Server_Log_Success.txt",
              "Order_Confirmation.png",
            ]}
            expectedActual={{
              expected:
                "Clicking checkout submits the order and generates confirmation.",
              actual:
                "Clicking checkout submits the order and generates confirmation (no errors).",
            }}
          />

          <Callout type="tip" title="Good Practice">
            <ul>
              <li>
                Mark status as Fixed only when the defect and dependent features
                pass.
              </li>
              <li>
                Attach retest notes, screenshots, logs, or videos as supporting
                evidence.
              </li>
              <li>
                Move the ticket forward to the next environment with confidence.
              </li>
            </ul>
          </Callout>

          <Callout type="danger" title="What Not to Do">
            <ul>
              <li>Do not close tickets without attaching artifacts.</li>
              <li>Do not assume “Fixed” is self-explanatory without proof.</li>
            </ul>
          </Callout>
        </section>
      </CourseContent>
      <PrsnUttar
        heading="Issue Resolved without Issues"
        headingLevel="h2"
        id="resolved-no-issues-qacontent"
        data-testid="resolved-no-issues-qa"
        qaPairs={[
          {
            question: "When is it safe to mark an issue Fixed?",
            answer:
              "Only when the defect no longer reproduces and all dependent features behave as expected, with evidence attached.",
          },
          {
            question: "What evidence should always be attached?",
            answer:
              "Screenshots, logs, videos, or queries captured at the moment of verification — paired with clear retest notes.",
          },
          {
            question: "Why is evidence required if the fix works?",
            answer:
              "Because without proof, 'Fixed' is just an opinion. Evidence makes the result reproducible, auditable, and defensible months later.",
          },
          {
            question:
              "What is the tester’s responsibility when closing a Fixed ticket?",
            answer:
              "To document what was tested, attach artifacts, note the environment/build, and ensure dependent features were also validated.",
          },
          {
            question: "What common mistakes should be avoided?",
            answer:
              "Closing without artifacts, vague notes like 'works now,' or assuming 'Fixed' is self-explanatory without proof.",
          },
        ]}
      />

      <hr />
    </>
  );
}

export default memo(SetTicketStatus);
