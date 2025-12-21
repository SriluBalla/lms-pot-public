import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function IssueAssignStage() {
  return (
    <>
      <CourseContent
        heading="📂 Open to Dev"
        headingLevel="h1"
        id="issue-open-to-dev"
        data-testid="issue-open-to-dev"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/lifecycle/IssueOpen.png`}
        imageAlt="Open for DEV in the issue life cycle"
      >
        <section
          aria-labelledby="issue-open-to-dev"
          data-testid="issue-open-to-dev-section"
        >
          <p>
            The <strong>"Open to Dev"</strong> stage is the critical transition
            where a triaged and prioritized issue is formally handed over to a
            developer for resolution. This is a crucial step that moves the
            issue from a general task on the backlog to an actionable item for a
            specific individual or team.
          </p>

          <p>
            <strong>The Decision-Making Process</strong>
            <br />
            The assignment is typically made by a team lead, project manager, or
            product owner during the triage meeting. They consider several
            factors to ensure the best possible match for the task.
          </p>

          <ul data-testid="open-to-dev-decision-factors">
            <li>
              <strong>Skills and Experience:</strong> An issue is assigned to a
              developer with the specific skills required for the fix (e.g., a
              backend issue goes to a backend developer).
            </li>
            <li>
              <strong>Current Workload:</strong> The developer&apos;s current
              workload is assessed to prevent burnout and ensure a timely fix. A
              high-priority issue may override existing work.
            </li>
            <li>
              <strong>Domain Knowledge:</strong> An issue related to a specific
              product area is often assigned to a developer with deep knowledge
              of that area. This reduces the time needed for investigation and
              reproduction.
            </li>
            <li>
              <strong>Availability:</strong> The assignee must be available to
              work on the issue in the current sprint or release cycle.
            </li>
          </ul>

          <Callout
            type="tip"
            title="Decision Factors"
            data-testid="open-to-dev-decision-callout"
          >
            <p aria-label="Open to Dev decision factors quick recap">
              👥 Skills & Experience → 📊 Current Workload → 🧠 Domain Knowledge
              → ⏰ Availability → ✅ Assign owner
            </p>
          </Callout>

          <p>
            <strong>The Goal</strong>
            <br />
            The primary goal of the <strong>"Open to Dev"</strong> stage is to
            clearly define ownership and accountability. When an issue is opened
            for development, there&apos;s no ambiguity about who is responsible
            for the investigation and fix. This is a formal signal that work has
            officially begun.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        heading="👩‍💻 In Progress / In Development"
        headingLevel="h1"
        id="issue-in-progress"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/lifecycle/InDev.png`}
        imageAlt="In Progress stage where a developer is actively resolving an assigned issue"
        data-testid="issue-in-progress"
      >
        <section
          aria-labelledby="issue-in-progress"
          data-testid="issue-in-progress-section"
        >
          {/* Intro (kept intact) */}
          <p>
            This stage is the core of the issue life cycle, where the actual
            work to resolve the defect takes place. Once an issue is assigned
            and its status is updated to <strong>In Progress</strong> or{" "}
            <strong>In Development</strong>, the developer takes ownership and
            begins their investigation.
          </p>

          <p>
            <strong>The Three Phases</strong>
          </p>

          <p>
            <strong>Investigation and Reproduction:</strong> The developer's
            first task is to reproduce the issue on their local machine. They
            follow the steps provided in the original issue report. If they
            can't reproduce it, they'll often ask the reporter for more
            information or a live demonstration. This step is critical because a
            developer can't fix a problem they can't see.
          </p>

          <p>
            <strong>Debugging and Root Cause Analysis:</strong> Once the issue
            is reproduced, the developer's detective work begins. They dive into
            the codebase to find the source of the bug. Using debugging tools
            and their knowledge of the system, they trace the code's execution
            to identify the exact line or block of code causing the incorrect
            behavior. This is often the most time-consuming part of the process,
            as the cause isn't always obvious.
          </p>

          <p>
            <strong>Implementation of the Fix:</strong> With the root cause
            identified, the developer implements a solution. This could involve
            writing new code, refactoring existing code, or simply correcting a
            logical error or typo. The goal is not just to fix the immediate
            problem but to do so in a way that is clean, efficient, and doesn't
            introduce new issues. The developer will also write unit tests to
            confirm their fix and prevent the bug from reappearing in the
            future.
          </p>

          {/* Helpful additions */}
          <Callout
            type="tip"
            title="Developer Workflow (at a glance)"
            data-testid="in-progress-workflow-callout"
          >
            <p aria-label="Developer workflow quick recap">
              🧪 Reproduce → 🧭 Trace & isolate → 🛠️ Implement fix → ✅ Unit
              tests → 🔁 Self-retest → 📦 Commit & open PR
            </p>
          </Callout>

          <Callout
            type="tip"
            title="Definition of Done before marking Fixed / Ready for Retest"
            data-testid="in-progress-dod-callout"
          >
            <ul aria-label="DoD checklist before Fixed">
              <li>Reproduction proven and documented on the ticket.</li>
              <li>Root cause described in 1–3 sentences (plain language).</li>
              <li>
                Unit tests added/updated; run locally and pass. Consider
                component/integration tests if relevant.
              </li>
              <li>
                Side-effects assessed (feature flags, migrations, configs,
                performance, security).
              </li>
              <li>
                Self-retest with the reporter’s exact data and environment.
              </li>
              <li>
                Logs/telemetry checked for residual errors or new warnings.
              </li>
              <li>
                PR linked to the ticket with concise summary and risk notes.
              </li>
            </ul>
          </Callout>
        </section>
      </CourseContent>

      <CourseContent
        heading="✅ Fixed / Ready for Retest"
        headingLevel="h1"
        id="issue-fixed-ready"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/lifecycle/IssueReady.png`}
        imageAlt="Code marked fixed and deployed to test environment for QA retest"
        data-testid="issue-fixed-ready"
      >
        <section
          aria-labelledby="issue-fixed-ready"
          data-testid="issue-fixed-ready-section"
        >
          <p>
            This stage is the culmination of the development effort. Once the
            developer has investigated, debugged, and implemented a fix, they
            update the issue&apos;s status. This is a formal declaration that
            the problem has been resolved from the development perspective.
          </p>

          <p>
            <strong>Key Actions</strong>
          </p>
          <ul data-testid="fixed-key-actions">
            <li>
              <strong>Code Check-in:</strong> The developer commits their
              changes to the version control system. This is a critical step
              that makes the new, corrected code available to the rest of the
              team.
            </li>
            <li>
              <strong>Status Update:</strong> The developer changes the
              issue&apos;s status to &quot;Fixed&quot; or &quot;Ready for
              Retest.&quot; This signals that their work is complete and the
              issue is ready for the next phase.
            </li>
            <li>
              <strong>Deployment to the Correct Environment:</strong> The
              corrected code is deployed to a specific testing environment. This
              is a separate, isolated location from the live production server.
              It allows the QA team to test the fix without affecting the real
              application or its users. This is a vital step in preventing bugs
              from making it to the live version of the software.
            </li>
          </ul>

          <p>
            Once these actions are complete, the developer&apos;s responsibility
            for the issue is temporarily concluded. It is now in a holding
            state, waiting for the QA team to take over and verify the fix.
          </p>

          <Callout
            type="tip"
            title="Developer “Fixed” Checklist"
            data-testid="fixed-ready-dev-checklist"
          >
            <ul aria-label="Developer fixed checklist">
              <li>
                PR linked to the ticket with a concise summary of the root cause
                and fix.
              </li>
              <li>
                All unit tests pass locally and in CI; relevant tests updated or
                added.
              </li>
              <li>
                Build is green; artifact/version noted on the ticket (commit
                hash or build number).
              </li>
              <li>
                Feature flags, migrations, and configs documented with expected
                states.
              </li>
              <li>
                Fix smoke-tested in the target environment using reporter’s
                data/steps.
              </li>
              <li>
                Logs/telemetry checked for lingering errors or new warnings
                around the fix.
              </li>
              <li>
                Rollback/mitigation path identified if the change must be
                reverted.
              </li>
            </ul>
          </Callout>

          <Callout
            type="tip"
            title="QA Retest Hand-off Info"
            data-testid="fixed-ready-qa-handoff"
          >
            <ul aria-label="QA retest hand-off">
              <li>Exact environment URL and build/version to validate.</li>
              <li>
                Test data or seed state to use; any credentials or feature flags
                to toggle.
              </li>
              <li>
                Short verify steps and what success looks like (expected
                result).
              </li>
              <li>Areas at risk for regression to sanity-check.</li>
              <li>
                Links to relevant logs/dashboards for quick evidence gathering.
              </li>
            </ul>
            <p aria-label="Fixed to retest flow recap">
              🔧 Dev fix → ✅ CI green → 🚚 Deployed to TEST → 🏷️ Marked
              Fixed/Ready → 🔍 QA retest
            </p>
          </Callout>
        </section>
      </CourseContent>

      <CourseContent
        heading="🔍 ReTest & Report"
        headingLevel="h1"
        id="retest-report-brief"
        data-testid="retest-report-brief"
        colorClass="best-practices"
      >
        <section
          aria-labelledby="retest-report-brief"
          data-testid="retest-report-brief-section"
        >
          <p>
            After a fix is deployed, the tester re-executes the original steps
            with the same data and environment to confirm behavior. Capture
            clear evidence (before/after screenshots or video, logs,
            build/version, environment) and record the result. If it passes,
            mark
            <strong> Verified</strong> and note any side effects; if it fails,
            add concise reproduction proof and reopen. See the detailed flow in{" "}
            <a href="#/issue-retest-report">ReTest &amp; Report</a>.
          </p>
        </section>
      </CourseContent>
    </>
  );
}

export default memo(IssueAssignStage);
