import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function IssueTriageStage() {
  return (
    <>
      <CourseContent
        id="issue-stage-triage"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/lifecycle/IssueTriage.png`}
        imageAlt="Triage stage in the issue life cycle"
        data-testid="issue-stage-triage"
        heading="📝 Triage"
        headingLevel="h1"
      >
        <section
          aria-labelledby="issue-stage-triage"
          data-testid="issue-stage-triage-section"
        >
          <p>
            Triage is the crucial process of evaluating and prioritizing issues
            after they have been reported. It is the gatekeeper that determines
            the fate of every issue, ensuring that development teams focus on
            the most important and impactful problems first. Instead of a linear
            process, triage is a dynamic meeting or workflow where key
            stakeholders analyze an issue and make a collective decision on how
            to handle it. This process is essential for effective resource
            management and maintaining a healthy product backlog.
          </p>

          <p>
            <strong>The Triage Meeting</strong>
            <br />
            The triage meeting is a regular, often weekly, gathering of key
            personnel who are responsible for the product's quality and
            direction. The attendees are carefully selected to represent all
            relevant perspectives.
          </p>

          <p>
            <strong>👥 Who is Available:</strong>
          </p>
          <ul>
            <li>
              The Project or Product Manager is typically the facilitator. They
              have the most comprehensive view of the product roadmap and
              priorities.
            </li>
            <li>
              Lead Developers (or representatives from each development team)
              provide technical insights. They can quickly assess the complexity
              of fixing an issue and the potential risks involved.
            </li>
            <li>
              QA/Testing Leads provide the most detailed context on the issue,
              including their ability to reproduce it and its impact on the user
              experience.
            </li>
            <li>
              Customer Support Representatives may also be present to provide
              context on how frequently an issue is reported by customers and
              its level of frustration.
            </li>
          </ul>

          <p>
            <strong>⌛ The Process:</strong>
          </p>
          <ul>
            <li>
              Issues are typically pre-filtered by the QA team to remove obvious
              duplicates or invalid reports before the meeting.
            </li>
            <li>
              Each issue is reviewed one by one, with the team lead or QA lead
              presenting the details.
            </li>
            <li>
              A quick group discussion determines the severity (how bad is it?)
              and priority (how soon do we need to fix it?).
            </li>
            <li>
              A final decision is made and the issue's status is updated
              accordingly.
            </li>
          </ul>

          <p>
            <strong>🔃 Reproducing the Issue</strong>
            <br />
            The ability to reproduce an issue is fundamental to the triage
            process. Before any decision can be made, the team must confirm that
            the issue is real and not a one-off anomaly.
          </p>

          <p>
            <strong>🚨 Why It's Critical:</strong> When an issue cannot be
            reproduced, it cannot be fixed. The steps provided by the reporter
            are tested to ensure the same outcome occurs consistently. If a bug
            is intermittent or hard to reproduce, it may be a lower priority or
            require a longer investigation.
          </p>

          <p>
            <strong>💼 Case-by-Case Basis:</strong> The reproducibility of a bug
            can be a decisive factor. A bug that crashes the entire application
            but only happens once a year for a single user might be deferred,
            while a minor visual bug that happens every time for all users might
            be assigned for a quick fix.
          </p>

          <p>
            <strong>📶 Decision Making Per Issue</strong>
            <br />
            The triage team decides the fate of each issue on a case-by-case
            basis, guided by the following criteria.
          </p>

          <p>
            <strong>⚖️ Severity vs. Priority:</strong>
          </p>
          <ul>
            <li>
              Severity is the technical impact of the issue. A critical bug that
              crashes the system has a high severity.
            </li>
            <li>
              Priority is the business impact and urgency of the fix. A
              high-priority issue must be fixed immediately because it affects
              key business functionality or a major client.
            </li>
            <li>
              A high-severity bug might be low-priority when it's very rare.
              Conversely, a low-severity bug (like a typo) can be a high
              priority when it's on the homepage of a major marketing campaign.
            </li>
          </ul>
        </section>
        <Callout
          type="tip"
          title="Triage Process"
          data-testid="triage-process-recap"
        >
          <p aria-label="Triage process visual recap">
            🔎 Pre-filter → 🗂️ Review → ⚖️ Severity & Priority → ✅ Decision &
            Update
          </p>
        </Callout>
      </CourseContent>

      <CourseContent
        id="issue-triage-outcomes"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/lifecycle/TOutcomes.png`}
        imageAlt="Triage stage in the issue life cycle"
        data-testid="issue-triage-outcomes"
        heading="📝 Triage Outcomes"
      >
        <section
          aria-labelledby="issue-triage-outcomes"
          data-testid="issue-stage-triage-outcomes"
        >
          <p>
            <strong>✅ Specific Decisions Explained</strong>
            <br />
            Each status is decided based on a unique set of factors.
          </p>

          <ul>
            <li>
              <strong>❌ Rejected:</strong> An issue is rejected when it's
              determined not to be a valid defect. This could be because:
              <ul>
                <li>It's a "Won't Fix" issue (see below).</li>
                <li>
                  It's user error. The user was not following the correct steps
                  or misunderstood the functionality.
                </li>
                <li>
                  It's a duplicate of a valid ticket already in the system.
                </li>
                <li>
                  It's a feature, not a bug. The reported behavior is the
                  intended functionality of the software.
                </li>
              </ul>
            </li>
            <li>
              <strong>🚫 Won't Fix:</strong> This is a more nuanced decision. An
              issue is a confirmed bug, but the team decides against fixing it.
              This might happen because:
              <ul>
                <li>
                  The issue is too insignificant to justify the development
                  effort (e.g., a minor cosmetic issue on a rarely-used page).
                </li>
                <li>
                  The fix is too complex or risky and could introduce more
                  serious bugs.
                </li>
                <li>
                  The issue will be made obsolete by a planned feature redesign.
                </li>
                <li>The cost of fixing the issue outweighs the benefit.</li>
              </ul>
            </li>
            <li>
              <strong>📑 Duplicate:</strong> The team finds that an identical or
              very similar issue has already been reported. The new report is a
              duplicate. The team links the new issue to the existing one and
              closes the new report to avoid redundant work. This ensures all
              relevant information is consolidated into a single ticket for the
              team.
            </li>
            <li>
              <strong>⏸️ Deferred:</strong> An issue is deferred when it's
              confirmed to be a bug but is not a priority for the current sprint
              or release. This is a common practice for:
              <ul>
                <li>Issues with low severity and low priority.</li>
                <li>
                  Known issues that the team has decided can wait until a later
                  release.
                </li>
                <li>
                  Issues that require external resources that are not currently
                  available.
                </li>
                <li>
                  Minor issues that are overshadowed by more critical tasks.
                </li>
              </ul>
            </li>
            <li>
              <strong>📂 Assign (Open / Ready for Dev):</strong> When an issue
              is confirmed to be a valid, high-priority defect that needs to be
              fixed, it is assigned to a developer. This is the goal of the
              triage process for most issues, as it signals that the issue is
              ready to enter the development pipeline. The issue is assigned a
              new status, such as "Ready for Development" or "In Progress".
            </li>
          </ul>
        </section>

        <Callout
          type="tip"
          title="Traige Ourcomes"
          data-testid="triage-outcomes-recap"
        >
          <p aria-label="Triage outcomes visual recap">
            ❌ Rejected → 🚫 Won’t Fix → 📑 Duplicate → ⏸️ Deferred → 🧑‍💻
            Assigned
          </p>
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Issue Triage – Q&A"
        headingLevel="h2"
        id="issue-triage-qa"
        qaPairs={[
          {
            question: "What is triage and why does it matter?",
            answer:
              "Triage is the focused evaluation and prioritization of reported issues so teams work on the most impactful problems first. It preserves team capacity, keeps the backlog healthy, and improves time-to-fix for high-value issues.",
          },
          {
            question: "Who should attend triage?",
            answer:
              "Project/Product Manager (facilitates and aligns to roadmap), Lead Developers (complexity, risk, dependencies), QA/Testing Leads (reproducibility and impact), and Customer Support (volume, sentiment, SLA/client commitments).",
          },
          {
            question: "How often should we run triage?",
            answer:
              "At least weekly for regular cadence; increase to daily or ad-hoc when intake is high, during releases, or after major incidents.",
          },
          {
            question: "What inputs are needed before triage?",
            answer:
              "A complete ticket with clear title, problem statement, steps to reproduce, expected vs actual result, environment, data used, evidence (screenshots/video/logs), and affected versions.",
          },
          {
            question: "What does reproducible mean in triage?",
            answer:
              "Following the provided steps, using the same data and environment, consistently yields the reported behavior. If it cannot be reproduced, the issue cannot be reliably fixed.",
          },
          {
            question: "How do we handle non-reproducible issues?",
            answer:
              "Request missing details, gather logs/telemetry, try alternate environments or timing, add diagnostics, or park as Deferred/Needs-More-Info with specific data requests and a recheck date.",
          },
          {
            question: "What is the difference between severity and priority?",
            answer:
              "Severity is technical impact (e.g., crash vs cosmetic). Priority is business urgency (e.g., key workflow, major client, campaign). High severity can be low priority if rare; low severity can be high priority if highly visible.",
          },
          {
            question: "What are the standard triage outcomes?",
            answer:
              "Rejected, Won’t Fix, Duplicate, Deferred, Assigned (Open/Ready for Dev). These reflect the decision and next action for the issue.",
          },
          {
            question: "When is an issue Rejected?",
            answer:
              "When it is not a valid defect: user error, intended behavior, a duplicate of a valid ticket, or otherwise out of scope.",
          },
          {
            question: "When do we mark an issue as Won’t Fix?",
            answer:
              "When it is a confirmed bug but the benefit of fixing is outweighed by risk, complexity, cost, or imminent redesign that will remove the issue.",
          },
          {
            question: "How do we manage Duplicates?",
            answer:
              "Link the new report to the primary ticket, migrate any unique details to the primary, and close the duplicate to consolidate knowledge and avoid split effort.",
          },
          {
            question: "What qualifies an issue as Deferred?",
            answer:
              "Confirmed but not prioritized for the current sprint/release (low impact, external dependency, or overshadowed by higher-value work). Include rationale and a revisit target.",
          },
          {
            question: "What must be true to Assign (Open/Ready for Dev)?",
            answer:
              "Reproducible, scoped enough to start, severity/priority set, environment known, and a clear owner. Add acceptance criteria and any constraints before handoff.",
          },
          {
            question: "What is the expected triage flow inside the meeting?",
            answer:
              "QA pre-filters obvious invalids/duplicates → each issue gets a 30–60s summary (what, where, how often, who’s affected, evidence) → agree on severity and priority → set outcome, owner, and update the ticket immediately.",
          },
          {
            question: "Which fields should be updated after triage?",
            answer:
              "Status/outcome, owner, severity, priority, environment(s), affected version(s), labels/module tags, due/recheck date, and a short decision note for auditability.",
          },
          {
            question: "How are intermittent issues treated?",
            answer:
              "They often receive lower priority unless impact is severe. Add logging/telemetry, capture more evidence, and schedule a follow-up review with new data.",
          },
          {
            question:
              "How should time-critical or client-visible issues be handled?",
            answer:
              "Escalate priority, set explicit SLAs, notify stakeholders, and fast-track assignment. Document the communication and deadlines on the ticket.",
          },
          {
            question: "What are common triage anti-patterns to avoid?",
            answer:
              "Debating solutions instead of deciding next steps, vague outcomes, missing owners, skipping evidence checks, and letting duplicates fragment information.",
          },
          {
            question: "What metrics indicate healthy triage?",
            answer:
              "Time-to-triage, percent reproducible at intake, duplicate rate, ratio of outcomes, and rework rate (issues bouncing back due to unclear decisions).",
          },
          {
            question: "How do we communicate triage results?",
            answer:
              "Update the ticket with the decision, rationale, owner, and next action. For high-impact items, send a brief summary to relevant channels or stakeholders.",
          },
        ]}
      />
    </>
  );
}

export default memo(IssueTriageStage);
