import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function IssueLifeCycle() {
  return (
    <>
      <CourseContent
        id="issue-life-cycle"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/lifecycle/IssueCycle.png`}
        imageAlt="Issue life cycle stages"
      >
        <section aria-labelledby="issue-life-cycle">
          <p>
            The issue life cycle, also known as the defect life cycle, is a
            structured process that ensures an issue is efficiently managed from
            discovery to resolution. Think of it as a <strong>journey</strong>{" "}
            for a defect: each stage represents a status, an owner, and a
            decision point. This systematic approach preserves{" "}
            <strong>software quality, accountability, and transparency</strong>{" "}
            across the team.
          </p>

          <ul className="bullet-no">
            <li>
              🆕 <strong>New</strong>: A fresh issue is logged. It may be
              assigned directly to a sprint/release/team or enter triage for
              validation.
            </li>

            <li>
              📝 <strong>Triaged</strong>: The issue is reviewed for severity,
              priority, and validity.
            </li>
            <li>
              📂 <strong>Open</strong>: Passed triage and assigned to
              development.
            </li>

            <li>
              ⚙️ <strong>In Progress</strong>: Developer investigates, debugs,
              and implements the fix.
            </li>

            <li>
              🧪 <strong>Fixed </strong>: Developer resolves the issue, marks it
              fixed, and makes it available in the correct environment.
            </li>

            <li>
              🔍 <strong>ReTest</strong>: Tester re-executes steps and validates
              the fix with evidence.
            </li>

            <li>
              ✅ <strong>Verified </strong>: QA confirms the fix, no regressions
              found, and promotes it to staging/UAT/production.
            </li>

            <li>
              🚀 <strong>Closed </strong>: The fix is validated in production
              and the issue is officially closed.
            </li>

            <li>
              ♻️ <strong>Reopened</strong>: If the issue resurfaces or was not
              resolved, it is reopened with justification and re-enters the
              cycle.
            </li>
          </ul>
        </section>
        <Callout type="tip" title="Issue life cycle visual recap">
          <strong aria-label="Issue life cycle visual recap">
            🆕 New → 📝 Triage → 📂 Open → ⚙️ Development → 🧪 Fix
            → 🔍 ReTest → ✅ Verify → 🚀 Close → ♻️ ReOpen
          </strong>
        </Callout>
      </CourseContent>
      <CourseContent
        id="issue-stage-new"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/lifecycle/IssueNew.png`}
        imageAlt="New = the begining in issue life cycle"
        data-testid="issue-stage-new"
        heading="🆕 NEW"
        headingLevel="h1"
      >
        <section
          aria-labelledby="issue-stage-new"
          data-testid="issue-stage-new-section"
        >
          <p>
            The <strong>"New"</strong> stage is the first step in the issue life
            cycle. This is where an issue is discovered and first documented.
            Think of it as the moment a problem is officially reported and
            enters the tracking system.
          </p>

          <p>
            <strong>Discovery:</strong> An issue can be discovered by anyone—a
            software tester, a developer, or even an end-user during a beta
            test. The key is that a discrepancy between expected and actual
            behavior has been found.
          </p>

          <p>
            <strong>Reporting:</strong> The person who finds the issue logs it
            in a bug-tracking tool. This initial report is crucial because it
            provides the foundational information needed for the entire team. A
            good report should include:
          </p>
          <ul data-testid="issue-stage-new-reporting">
            <li>A clear and concise title that summarizes the problem.</li>
            <li>A detailed description of the issue.</li>
            <li>
              Specific, numbered steps to reproduce the issue, so others can see
              it for themselves.
            </li>
            <li>
              The actual result (what happened) and the expected result (what
              should have happened).
            </li>
            <li>Attachments such as screenshots or video recordings.</li>
          </ul>

          <p>
            <strong>Initial Status:</strong> The issue is automatically assigned
            the "New" status upon creation. It remains in this state until a
            project manager or team lead reviews it and decides on its next
            step. At this point, the issue is unverified and unassigned, simply
            waiting for someone to take action.
          </p>
        </section>
      </CourseContent>
    </>
  );
}

export default memo(IssueLifeCycle);
