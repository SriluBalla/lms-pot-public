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
        imageSrc="images/lms/issue/retest/OneFunction.png"
        imageAlt="Focus on end-to-end product function across UI and backend"
        heading="UI Resolved, Backend Broken"
        colorClass="lite-blue-r"
        id="retest-ui-backend"
      >
        <p>
          A defect may display clean resolution within the user interface while
          underlying backend transactions continue to fail. A ticket cannot
          transition to <strong>Fixed</strong> based solely on presentation
          layer behavior. An autonomous engineering investigation keeps the
          primary issue open, or logs and links a backend tracking defect, until
          full-stack persistence verifies cleanly. The Product Owner in Test
          (POT) avoids certifying isolated presentation layers when
          end-to-end data integrity remains compromised.
        </p>

        <IssueExample
          heading="Presentation Pass vs Ledger Failure"
          status="Open"
          assignedTo="Product Owner"
          symptom="Checkout modal indicates successful payment, but server logs record duplicate payment transactions."
          evidence="Server execution logs displaying duplicate transaction UUIDs and database ledger records showing double charges."
          impact="Silent financial data corruption and duplicate customer billing."
          why="Frontend patch suppressed unhandled error display, but backend transaction commit boundaries remained unaddressed."
          attach={[
            "UI_Payment_Success.png",
            "Backend_Duplicate_Log.txt",
            "API_Response.json",
          ]}
          expectedActual={{
            expected:
              "Payment processes once; database commits a single transaction record with HTTP 200.",
            actual:
              "UI renders success modal, but backend commits two distinct charges with duplicate payloads.",
          }}
        />

        <Callout type="danger" title="Premature Presentation Sign-Off">
          <ul>
            <li>
              Never mark a defect Fixed based exclusively on client-side
              rendering.
            </li>
            <li>
              Never dismiss unhandled server exceptions, corrupt database
              states, or dropped event queues.
            </li>
            <li>
              Avoid certifying individual components in isolation; observable
              end-to-end data flow must settle cleanly.
            </li>
          </ul>
        </Callout>

        <Callout type="tip" title="Backend Defect Isolation">
          Log backend discrepancies as <strong>distinct defects</strong> linked
          directly to the parent functional issue. Discrete tracking isolates
          service failures, preserves root-cause traceability, and prevents
          accidental early closure before integration retests execute.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="UI Resolved, Backend Broken"
        id="retest-ui-backend-qa"
        qaPairs={[
          {
            question:
              "How is status handled when the UI renders success but backend logs reveal failures?",
            answer:
              "The ticket remains in an active Open state. A linked backend issue is created with server logs, network payloads, and database snapshots, holding release sign-off until end-to-end stability settles.",
          },
          {
            question: "Why is signing off on UI fixes independently rejected?",
            answer:
              "Client-side interfaces are untrusted presentation layers. Certifying a green toast while background transactions crash produces a 'Blind Pass,' trading superficial visual success for systemic data corruption.",
          },
          {
            question: "What evidence confirms backend persistence failure?",
            answer:
              "Direct SQL query results, application exception stack traces, network response payloads, message broker queue dead-letters, and server telemetry logs.",
          },
          {
            question: "Who retains authority to transition tickets to Fixed?",
            answer:
              "The Product Owner in Test (POT) or product leadership, based exclusively on multi-tier validation confirming functional and backend persistence stability.",
          },
        ]}
      />

      <CourseContent
        imageSrc="images/lms/issue/retest/TeamValidation.png"
        imageAlt="Multi-party verification for critical subsystems"
        heading="Multi-Party Validation"
        colorClass="lite-blue"
        id="retest-double-validation"
      >
        <p>
          High-severity defects affecting revenue, authentication, data
          sanctity, or regulatory compliance require multi-party verification.
          Individual confirmation introduces personal cognitive bias and
          operational blind spots. The ticket remains in{" "}
          <strong>In Testing</strong> while independent verification paths
          execute across multiple roles.
        </p>

        <p>
          Critical validations pair the original defect <strong>Reporter</strong>{" "}
          with an independent <strong>Non-Reporter</strong>, software architect,
          or Product Owner. Independent re-executions across varied runtime
          environments, user roles, and data sets eliminate confirmation bias
          and guarantee release safety.
        </p>

        <Callout type="tip" title="High-Risk Verification Protocols">
          <ul>
            <li>
              <strong>Cross-Role Pairing:</strong> Pair with an SDET, developer,
              or product custodian to audit execution boundaries.
            </li>
            <li>
              <strong>Independent Dual Sign-Off:</strong> Require separate
              evaluations from both the primary reporter and a peer validator.
            </li>
            <li>
              <strong>Active Hold Status:</strong> Retain the ticket in In
              Testing until all independent passes confirm system stability.
            </li>
            <li>
              <strong>Empirical Demonstrations:</strong> Walk through the running
              software and database states during architecture reviews.
            </li>
            <li>
              <strong>Dual Artifact Sets:</strong> Attach separate screenshots,
              network traces, and database logs for each evaluation run.
            </li>
          </ul>
        </Callout>

        <Callout type="danger" title="Solitary Sign-Off Risks">
          <ul>
            <li>Never close critical tier-one defects following a single pass.</li>
            <li>
              Never rely on one practitioner's mental cache for high-visibility
              financial or authentication workflows.
            </li>
            <li>
              Never record multi-party sign-offs without attaching independent
              telemetry artifacts from both verification runs.
            </li>
          </ul>
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Multi-Party Validation"
        id="retest-double-validation-qa"
        qaPairs={[
          {
            question: "When is multi-party validation mandatory?",
            answer:
              "Across mission-critical failure domains: payment gateways, identity and access management, security controls, data privacy boundaries, and shared database schemas.",
          },
          {
            question: "Who executes the independent verification runs?",
            answer:
              "The original Reporter paired with a Non-Reporter, or an autonomous POT collaborating directly with a lead systems engineer to assess alternate data configurations.",
          },
          {
            question: "What artifacts must accompany each validation run?",
            answer:
              "Autonomous execution traces, network HAR logs, database snapshots, environment hashes, and documented seed identifiers from each independent validator.",
          },
          {
            question: "Under what conditions does the ticket advance to Fixed?",
            answer:
              "Only after all required independent evaluators attach telemetry, verify adjacent blast radii, and document explicit sign-offs in the ticket history.",
          },
        ]}
      />

      <Table
        heading="Retest Status State Matrix"
        id="status-outcomes-retest"
        headers={["Evaluation Scenario", "Assigned Status", "Mandatory Verification Actions"]}
        accessors={["scenario", "status", "actions"]}
        rows={[
          {
            scenario: "Issue Not Resolved",
            status: "Re-Open / Not Fixed",
            actions: (
              <ul>
                <li>
                  Attach fresh, timestamped runtime telemetry proving failure
                  persistence.
                </li>
                <li>Record exact deployment build hash and test seed data.</li>
                <li>Tag the owning engineer to restore implementation focus.</li>
              </ul>
            ),
          },
          {
            scenario: "Behavior Changed After Fix",
            status: "In Testing",
            actions: (
              <ul>
                <li>
                  Escalate immediately to Developer and Product Owner (POT).
                </li>
                <li>
                  Attach comparative <strong>Baseline vs New</strong> behavior
                  evidence.
                </li>
                <li>
                  Maintain investigative hold until product leadership approves
                  drift.
                </li>
              </ul>
            ),
          },
          {
            scenario: "Issue Resolved",
            status: "Fixed",
            actions: (
              <ul>
                <li>
                  Confirm primary failure and integrated boundaries pass without
                  side effects.
                </li>
                <li>
                  Attach full-stack proof (UI captures, network payloads, DB
                  snapshots).
                </li>
                <li>Promote to upstream deployment pipelines with confidence.</li>
              </ul>
            ),
          },
          {
            scenario: "Issue Resolved with Regressions",
            status: "Open / In Testing",
            actions: (
              <ul>
                <li>
                  Log distinct defect tickets for regressions and cross-link to
                  the original.
                </li>
                <li>
                  Keep parent defect Open until holistic subsystem stability is
                  verified.
                </li>
                <li>Attach isolated reproduction traces to each linked record.</li>
              </ul>
            ),
          },
          {
            scenario: "Environment Drift Failure",
            status: "Open",
            actions: (
              <ul>
                <li>
                  Reassign to Development; alert DevOps if deployment drift is
                  isolated.
                </li>
                <li>
                  Attach side-by-side comparative artifacts (QA pass vs Stage
                  failure).
                </li>
                <li>
                  Document environmental deltas: DB migrations, feature flags,
                  and network routes.
                </li>
              </ul>
            ),
          },
          {
            scenario: "Performance Degradation After Fix",
            status: "In Testing / Needs Review",
            actions: (
              <ul>
                <li>
                  Escalate observed latency breaches to product and release
                  stakeholders.
                </li>
                <li>Log an autonomous linked performance regression defect.</li>
                <li>
                  Attach comparative metrics (waterfall traces, TTFB, query
                  timings).
                </li>
              </ul>
            ),
          },
          {
            scenario: "UI Resolved, Backend Broken",
            status: "Open",
            actions: (
              <ul>
                <li>
                  Keep UI ticket Open; create and cross-link a backend-specific
                  defect.
                </li>
                <li>
                  Attach server logs, database mutations, and failed API response
                  payloads.
                </li>
                <li>
                  Mandate end-to-end integration pass before permitting closure.
                </li>
              </ul>
            ),
          },
          {
            scenario: "Multi-Party Validation",
            status: "In Testing",
            actions: (
              <ul>
                <li>
                  Mandate dual sign-off (Reporter and Non-Reporter / POT and
                  Lead Developer).
                </li>
                <li>
                  Attach independent verification artifacts across varied test
                  accounts.
                </li>
                <li>
                  Transition to Fixed only after all required sign-offs are
                  formally logged.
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