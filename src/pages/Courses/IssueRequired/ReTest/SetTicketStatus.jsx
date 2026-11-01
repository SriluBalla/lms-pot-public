import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import Heading from "@/components/Course/Heading";
import IssueExample from "@/components/Course/IssueExample";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

function SetTicketStatus() {
  return (
    <>
      <Heading heading="Set Ticket Status" id="set-ticket-head" />

      <CourseContent
        imageSrc="images/lms/issue/retest/FixStatus.png"
        imageAlt="Fix Status for Retested Tickets"
        colorClass="lite-blue-r"
        id="set-ticket-status"
      >
        <p>
          Assigning ticket status during retest execution is an operational
          certification of runtime health, deployment integrity, and release
          readiness. Regression workflows demand deterministic state
          transitions: returning tickets to active development, maintaining an
          investigative hold, or confirming permanent resolution.
          Evidence-backed status updates eliminate triage debate, bypass team
          friction, and align engineering and product leadership on empirical
          software state.
        </p>
      </CourseContent>

      <CourseContent
        heading="Closed in Lower Environment"
        colorClass="lite-blue"
        id="final-closure-lower-env"
        imageSrc="images/lms/issue/retest/CloseLower.png"
        imageAlt="Closing an issue after verification in a lower environment"
      >
        <p>
          Terminating an issue cycle within an isolated lower environment without
          pipeline promotion is an established procedure when defect blast
          radius is strictly bounded. This protocol eliminates unnecessary build
          churn and redundant verification cycles in environments where the
          defect never manifested.
        </p>

        <h4>Operational Rationale</h4>
        <p>
          Closure boundaries depend on origin and architectural scope. When a
          defect is isolated and remediated within a feature branch or sandbox
          environment and never contaminated staging or production binaries,
          promotion up the release pipeline is redundant.
        </p>

        <p>
          <strong>Field Scenario:</strong> An in-flight development cycle
          introduces a regression caught within a transient QA sandbox. The
          production release candidate contains no trace of the faulty branch.
          Once remediated and verified within that sandbox, the ticket reaches
          closure immediately. Promoting the commit independently adds pipeline
          overhead without addressing real deployment risk.
        </p>

        <h4>Evaluation Criteria</h4>
        <ul>
          <li>
            <strong>Origin Point:</strong> Discrepancies logged against isolated
            development branches qualify for immediate local closure once
            remediated.
          </li>
          <li>
            <strong>Impact Radius:</strong> Confirmation that higher
            environments (Staging, UAT, Production) contain zero exposure to the
            defective logic.
          </li>
          <li>
            <strong>Deployment Risk:</strong> Eliminating extraneous hotfix
            promotions protects settled release branches from unintended code
            churn.
          </li>
        </ul>

        <Callout type="tip" title="Lower Environment Closure Checklist">
          <ul>
            <li>
              Remediation confirmed in the exact environment where the failure
              was identified.
            </li>
            <li>
              Immutable telemetry attached: execution path, seed data,
              timestamped payloads, and build hash.
            </li>
            <li>
              Ticket notes document origin boundaries and formal rationale for
              halting promotion.
            </li>
            <li>
              Metadata tags updated (e.g., <code>env:QA</code>,{" "}
              <code>scope:feature-branch</code>, <code>no-prod-impact</code>).
            </li>
          </ul>
        </Callout>

        <Callout type="danger" title="Halt Local Closure If">
          <ul>
            <li>
              The defect reproduced in UAT, Staging, or Production at any point.
            </li>
            <li>
              Remediated logic modifies shared libraries, database schemas, or
              microservice API contracts.
            </li>
            <li>
              Pending branch merges could reintroduce the failure pattern upstream.
            </li>
            <li>
              Verification telemetry is incomplete or unrepeatable by an
              independent engineer.
            </li>
          </ul>
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Closed in Lower Environment"
        id="final-closure-lower-env-qa"
        qaPairs={[
          {
            question:
              "When is closing an issue in a lower environment without promotion valid?",
            answer:
              "When the failure was introduced, identified, and remediated strictly within an isolated lower tier, never existed in release candidates or production, and carries complete verification telemetry.",
          },
          {
            question:
              "What metadata must accompany a lower environment closure?",
            answer:
              "Origin environment, exact commit or build hash, execution steps, runtime logs, explicit non-promotion rationale, and tags confirming zero upstream impact.",
          },
          {
            question: "What risks stem from promoting localized fixes?",
            answer:
              "Redundant CI/CD builds, pipeline noise, merge overhead, and the risk of introducing unintended regressions into settled branches.",
          },
          {
            question:
              "How is an unexpected resurfacing in higher tiers addressed?",
            answer:
              "A fresh ticket is logged with reproduction telemetry from the affected environment and cross-linked to the historical ticket to track branch divergence.",
          },
          {
            question:
              "How is long-term auditability preserved for early closures?",
            answer:
              "Maintain immutable timestamps, exact build identifiers, linked pull requests, and explicit sign-off rationale in the ticket history.",
          },
        ]}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/NoFix.png"
        imageAlt="Issue reproducing as originally described"
        heading="Issue Not Resolved"
        colorClass="lite-blue-r"
        id="retest-not-fixed"
      >
        <p>
          When a card enters <strong>Ready for Retest</strong> without functional
          remediation, the ticket transitions immediately to{" "}
          <strong>Re-Open / Not Fixed</strong> supported by fresh empirical
          telemetry proving the persistence of the failure. Even when runtime
          symptoms appear identical to the initial report, verification mandates
          recording targeted build hashes, test payloads, and updated stack
          traces. Tagging the assigned developer ensures immediate triage and
          halts sprint drift.
        </p>

        <IssueExample
          heading="Symptom Persistence: Open to DEV"
          status="Not Fixed / Open to DEV"
          assignedTo="Non-Reporter Tester"
          symptom="Checkout fails when applying discount voucher."
          evidence="Network waterfall and application log displaying HTTP 500 on discount submission with current timestamp."
          impact="Transaction flow terminates abruptly on valid coupon entry."
          why="Validation service logic was not updated in the deployed backend build."
          attach={["Discount_Error_500.mp4", "server-log-snippet.txt"]}
          expectedActual={{
            expected: "Discount applies and order total recalculates.",
            actual: "System returns HTTP 500 Internal Server Error modal.",
          }}
        />

        <Callout type="tip" title="Verification Protocol">
          <ul>
            <li>
              Re-execute the baseline failure path and capture current
              telemetry artifacts.
            </li>
            <li>
              Transition state to Re-Open / Not Fixed with complete execution
              context.
            </li>
            <li>
              Directly mention the owning engineer to restore implementation
              focus.
            </li>
          </ul>
        </Callout>

        <Callout type="danger" title="Unsubstantiated Rejections">
          <p>
            Vague assertions such as <strong>“Still broken”</strong> or{" "}
            <strong>“Not fixed”</strong> lack engineering validity. Without fresh
            runtime artifacts, verification cannot be defended. Telemetry,
            network traces, and application logs establish an auditable record
            confirming the target build was evaluated.
          </p>
          <ul>
            <li>Never rely on historical logs to reject a current build.</li>
            <li>
              Never transition ticket status without attaching updated evidence.
            </li>
          </ul>
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Issue Not Resolved"
        id="retest-not-fixed-qa"
        qaPairs={[
          {
            question: "Under what conditions is a ticket marked Re-Open / Not Fixed?",
            answer:
              "When the failure path reproduces on the targeted deployment build, or when code investigation reveals the remediation pull request was omitted from the release.",
          },
          {
            question: "What artifacts are mandatory to substantiate Not Fixed?",
            answer:
              "Fresh runtime telemetry captured during execution: console stack traces, network payloads with status codes, database state snapshots, environment build hashes, and execution timestamps.",
          },
          {
            question: "What information must the retest entry contain?",
            answer:
              "Executed sequence, test account IDs, targeted environment, build hash, side-by-side Expected vs Actual outcomes, and links to relevant commits.",
          },
          {
            question: "Why are original report artifacts insufficient?",
            answer:
              "Original artifacts document past failures. Fresh captures confirm the current build was interrogated and prove the defect survived code remediation.",
          },
          {
            question: "Who receives notification when a ticket reopens?",
            answer:
              "The implementing developer or primary engineering channel, ensuring immediate visibility into the failed verification and preventing lost sprint cycles.",
          },
          {
            question: "What common documentation errors degrade retest tickets?",
            answer:
              "Omitting build identifiers, posting comments without payload evidence, and failing to record the exact seed data used during re-execution.",
          },
          {
            question: "How is an immutable audit trail established?",
            answer:
              "Through dated and timestamped artifacts, explicit environment configurations, recorded feature toggle flags, and definitive failure traces.",
          },
        ]}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/FixChanged.png"
        imageAlt="Feature works but behavior is different than before"
        heading="Behavior Changed After Fix"
        colorClass="lite-blue"
        id="retest-behavior-changed"
      >
        <p>
          When an engineering fix resolves the reported failure but alters
          adjacent user workflows, system interactions, or layout behavior, the
          ticket transitions to <strong>In Testing</strong>. The mutation is
          escalated immediately to the developer and the Product Owner (or POT)
          for formal architectural review. Determining whether altered behavior
          constitutes an acceptable enhancement or an unapproved regression
          belongs to product authority, not the individual tester.
        </p>

        <IssueExample
          heading="Workflow Deviation Under Evaluation"
          status="In Testing"
          assignedTo="Product Owner"
          symptom="Feedback notification renders as a full-width header banner instead of the baseline snackbar alert."
          evidence="Side-by-side comparative UI captures displaying legacy snackbar alongside modified banner layout."
          impact="Alters UI hierarchy and diverges from established platform component patterns."
          why="Notification service component was refactored during bug remediation."
          attach={["SnackBar_Before.png", "NotificationBar_After.png"]}
          expectedActual={{
            expected:
              "Transient snackbar displays at viewport base as specified.",
            actual:
              "Persistent notification banner displays across top viewport boundary.",
          }}
        />

        <Callout type="tip" title="Side-by-Side Verification">
          Always capture side-by-side comparative evidence contrasting{" "}
          <strong>Baseline Behavior vs New Behavior</strong>. Clear visual and
          telemetry comparisons allow stakeholders to make informed product
          decisions quickly.
        </Callout>

        <Callout type="danger" title="Unilateral Acceptance Traps">
          <ul>
            <li>
              Notify both the implementing engineer and Product Owner for
              formal review.
            </li>
            <li>Attach side-by-side comparative captures of both states.</li>
            <li>
              Hold ticket in In Testing status until formal product acceptance is
              recorded.
            </li>
            <li>
              Never assume behavioral deviations are acceptable without product
              sign-off.
            </li>
            <li>
              Never mark tickets Fixed while behavioral drift remains unresolved.
            </li>
          </ul>
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Behavior Changed After Fix"
        id="retest-behavior-changed-qa"
        qaPairs={[
          {
            question:
              "What action is taken when system behavior alters following a fix?",
            answer:
              "Set ticket status to In Testing, record comparative evidence of old vs new behavior, and escalate to engineering and product ownership for review.",
          },
          {
            question: "Who holds authority to approve behavioral changes?",
            answer:
              "The Product Owner or designated product leadership team. Testers illuminate discrepancies but do not decide business acceptance unilaterally.",
          },
          {
            question: "What form of evidence accelerates decision-making?",
            answer:
              "Side-by-side comparative artifacts: UI screenshots, payload contracts, or execution recordings highlighting the behavioral shift.",
          },
          {
            question: "What is the primary responsibility of the verifier here?",
            answer:
              "Document the exact delta between expected and modified behavior, inform the proper stakeholders, and hold status progression pending formal sign-off.",
          },
          {
            question: "What operational mistake must be avoided?",
            answer:
              "Prematurely closing or marking the issue Fixed based on personal assumptions regarding whether the new behavior is 'good enough.'",
          },
        ]}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/IssueFixed.png"
        imageAlt="Fix verified with no regression issues found"
        heading="Issue Resolved"
        colorClass="lite-blue-r"
        id="resolved-no-issues"
      >
        <p>
          When the reported discrepancy no longer reproduces and all integrated
          subsystems behave according to specification, the ticket transitions to{" "}
          <strong>Fixed</strong>. Attaching comprehensive retest telemetry
          proves verified system stability across UI, network, and database
          tiers. With verifiable proof in place, the ticket promotes to upstream
          deployment environments.
        </p>

        <IssueExample
          heading="Remediation Confirmed"
          status="Fixed / Ready for Next ENV Deploy"
          assignedTo="Self"
          symptom="Checkout submission executes without failure."
          evidence="End-to-end execution capture, HTTP 200 order payload, and database transaction record confirming order generation."
          impact="Transaction flow completes cleanly across the 360° stack."
          why="Checkout click handler logic and validation pipeline corrected."
          attach={[
            "Checkout_Success_Video.mp4",
            "Server_Log_Success.txt",
            "Order_Confirmation.png",
          ]}
          expectedActual={{
            expected:
              "Clicking Checkout submits the order and renders confirmation page.",
            actual:
              "Order submits cleanly; confirmation page loads and DB record commits (HTTP 200).",
          }}
        />

        <Callout type="tip" title="Resolution Standards">
          <ul>
            <li>
              Mark status as Fixed only after primary failure and dependent
              workflows pass verification.
            </li>
            <li>
              Attach retest logs, screen recordings, network payloads, or
              database outputs as durable proof.
            </li>
            <li>
              Promote the ticket to downstream deployment stages with confirmed
              telemetry.
            </li>
          </ul>
        </Callout>

        <Callout type="danger" title="Unsubstantiated Closures">
          <ul>
            <li>Never advance a ticket to Fixed without attached artifacts.</li>
            <li>
              Never assume a status transition is self-explanatory without
              runtime evidence.
            </li>
          </ul>
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Issue Resolved"
        id="resolved-no-issues-qa"
        qaPairs={[
          {
            question: "When is it safe to transition an issue to Fixed?",
            answer:
              "Only when the reported failure no longer reproduces on the deployed build, adjacent workflows exhibit zero regression, and telemetry artifacts are attached.",
          },
          {
            question: "What evidence must accompany a Fixed status update?",
            answer:
              "Timestamped screenshots or execution recordings, HTTP status codes and payloads, database commit snapshots, and concise retest notes.",
          },
          {
            question: "Why is empirical evidence required if the fix works?",
            answer:
              "Without artifacts, 'Fixed' is an unsubstantiated assertion. Telemetry provides an auditable, reproducible record that stands up under compliance or regression audits.",
          },
          {
            question:
              "What is the verifier's operational responsibility when signing off?",
            answer:
              "Verify the target build, execute core and boundary paths, attach multi-tier evidence, and confirm upstream readiness.",
          },
          {
            question: "What anti-patterns must be avoided when closing tickets?",
            answer:
              "Writing brief remarks like 'works now,' failing to link build hashes, and omitting verification of adjacent functional areas.",
          },
        ]}
      />
    </>
  );
}

export default memo(SetTicketStatus);