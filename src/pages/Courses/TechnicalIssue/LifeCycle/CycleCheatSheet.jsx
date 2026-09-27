import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function IssueLifeCycleCheatSheet() {
  return (
    <>
      <hr />

      <PrintButton
        target="#issue-lifecycle-cheatsheet"
        label="🖨 Print Issue Life Cycle Cheat Sheet"
      />

      <article
        className="pcs-content"
        id="issue-lifecycle-cheatsheet"
        data-testid="issue-lifecycle-cheatsheet-root"
      >
        <CourseContent
          heading="Issue LifeCycle CheatSheet"
          headingLevel="h1"
          id="issue-lifecycle-cheatsheet-intro"
          data-testid="issue-lifecycle-cheatsheet-intro"
        >
          <section
            aria-labelledby="issue-lifecycle-cheatsheet-intro"
            data-testid="issue-lifecycle-cheatsheet-intro-section"
          >
            <p>
              The issue life cycle provides a clear, standardized framework for
              managing defects in software development. By moving an issue
              through a defined set of stages—from its initial reporting in the
              New status to its final resolution as Closed—teams ensure that no
              problem is overlooked. This systematic approach enhances
              communication, clarifies accountability, and allows teams to
              prioritize work based on business impact. While the specific names
              of stages may vary, the core principles of discovery, triage,
              development, and verification remain constant. Ultimately, a
              well-defined issue life cycle is essential for maintaining product
              quality, improving development efficiency, and building reliable
              software.
            </p>
          </section>
        </CourseContent>
        {/* Flow recap */}
        <Callout type="tip" title="Flow (at a glance)" data-testid="ilc-flow">
          <p aria-label="Issue lifecycle flow">
            🆕 New → 📝 Triaged → 📂 Open to Dev → 👩‍💻 In Progress → ✅ Fixed /
            Ready for Retest → 🔍 ReTest → ✅ Verified / Ready for Environment →
            🚀 Closed (In Production) → 🔄 Reopened
          </p>
        </Callout>

        {/* Core Stages Table */}
        <HeroTable
          heading="Core Life Cycle Stages"
          id="ilc-core-stages"
          data-testid="ilc-core-stages"
          colorClass="check-list"
          headers={["Status", "Description", "Key Actions"]}
          accessors={["status", "desc", "actions"]}
          rows={[
            {
              status: "New",
              desc: "An issue has been discovered and logged for the first time. It is unverified and unassigned.",
              actions:
                "Reporter: Clear title, problem statement, steps, expected vs actual, environment; attach evidence; add module/labels; set rough severity/priority if known.",
            },
            {
              status: "Triaged",
              desc: "The issue is reviewed by a team to determine its validity, severity, and priority.",
              actions:
                "PM/Leads/QA/Support: Confirm reproducible; classify severity (impact) and priority (urgency); pick outcome; record decision note; set owner/next step and target environment.",
            },
            {
              status: "Open to Dev",
              desc: "The issue has been validated and assigned to a specific developer or team for a fix.",
              actions:
                "Lead/PM: Assign based on skills, workload, domain knowledge, availability. Dev: accept ownership; clarify acceptance criteria and constraints; confirm target branch/env.",
            },
            {
              status: "In Progress",
              desc: "The assigned developer is actively working on the issue.",
              actions:
                "Developer: Reproduce locally; debug and root-cause; implement fix; add/adjust unit and component tests; self-retest with reporter’s data; open PR and link ticket.",
            },
            {
              status: "Fixed / Ready for Retest",
              desc: "The developer has implemented a fix and deployed the code to a testing environment.",
              actions:
                "Developer: Commit/merge; note build/version and environment URL; update status; list verify notes and risk areas; ensure logging/flags/migrations documented.",
            },
            {
              status: "ReTest",
              desc: "The QA team re-executes the steps to validate the fix and checks for any new regressions.",
              actions:
                "QA: Re-run steps with same data/env; capture before/after evidence; sanity-check adjacent flows; note build/version; decide Pass/Fail and document result.",
            },
            {
              status: "Verified / Ready for Environment",
              desc: "The fix has been successfully validated by QA. It is now ready to be promoted to higher environments.",
              actions:
                "QA/PO: Confirm no regressions; choose promotion path (QA → UAT → Prod). If the bug never existed beyond lower envs, consider closing here with rationale.",
            },
            {
              status: "Closed",
              desc: "The fix has been validated in the final environment (e.g., Production) and the issue is officially resolved.",
              actions:
                "QA/Stakeholder: Smoke-check in production; confirm flags/configs; attach evidence and build/version; notify stakeholders; archive/close.",
            },
          ]}
        />

        {/* Triage Decisions */}
        <Callout
          type="tip"
          title="Triage Decisions"
          data-testid="ilc-triage-decisions"
        >
          <ul>
            <li>
              <strong>Rejected</strong>: Not a valid defect (user error,
              intended behavior). Add a short decision note.
            </li>
            <li>
              <strong>Won&apos;t Fix</strong>: Valid, but cost/risk outweighs
              benefit or imminent redesign. Document rationale and any
              mitigations.
            </li>
            <li>
              <strong>Duplicate</strong>: Link to the primary ticket; migrate
              unique details; close the duplicate to consolidate knowledge.
            </li>
            <li>
              <strong>Deferred</strong>: Valid but not for current release. Add
              labels and a revisit date or criteria.
            </li>
          </ul>
        </Callout>

        {/* Reopen Guidance */}
        <Callout
          type="warning"
          title="Reopening an Issue"
          data-testid="ilc-reopened"
        >
          <p>
            <strong>Reopened</strong>: Use when the failure reproduces again
            after Fixed/Verified or fails in a higher environment. Include fresh
            steps, environment, build/version, and new artifacts. Set a clear
            owner and next action to avoid ping-pong.
          </p>
        </Callout>

        {/* Evidence & Exit Criteria Table */}
        <HeroTable
          heading="Evidence & Exit Criteria (by Stage)"
          id="ilc-evidence-exit"
          data-testid="ilc-evidence-exit"
          colorClass="best-practices"
          headers={["Stage", "Required Evidence", "Exit Criteria"]}
          accessors={["stage", "evidence", "exit"]}
          rows={[
            {
              stage: "New",
              evidence:
                "Screenshots/video, logs, steps, environment, data used, expected vs actual",
              exit: "Ticket is complete enough to attempt reproduction",
            },
            {
              stage: "Triaged",
              evidence: "Repro attempt notes; severity/priority rationale",
              exit: "Outcome chosen; owner set; decision note recorded",
            },
            {
              stage: "Open to Dev",
              evidence: "Acceptance criteria, target env/branch",
              exit: "Developer accepts; work tracked on PR/branch",
            },
            {
              stage: "In Progress",
              evidence:
                "Root-cause summary; PR link; tests updated; local proof",
              exit: "Fix implemented and self-verified by dev",
            },
            {
              stage: "Fixed / Ready",
              evidence:
                "Commit/build, environment URL, verify notes, flags/configs",
              exit: "Deployed to test env; status updated",
            },
            {
              stage: "ReTest",
              evidence: "Before/after evidence; build/version; pass/fail note",
              exit: "Pass → Verified; Fail → Reopened",
            },
            {
              stage: "Verified",
              evidence: "Regression notes; promotion decision",
              exit: "Promote to next env or Close (per scope)",
            },
            {
              stage: "Closed",
              evidence: "Production build/version; smoke-check proof",
              exit: "Ticket closed; stakeholders notified",
            },
            {
              stage: "Reopened",
              evidence: "Fresh artifacts tied to current build",
              exit: "Owner and next step set; returns to Open/In Progress",
            },
          ]}
        />

        {/* Naming tips + Fields to update */}
        <Callout type="tip" title="Status Naming Tips" data-testid="ilc-naming">
          <p>
            Keep statuses explicit and environment-aware:{" "}
            <strong>
              Ready for QA → Testing in QA → Ready for UAT → Testing in UAT →
              Ready for Production → In Production → Closed
            </strong>
            . Use consistent labels to support dashboards and audits.
          </p>
        </Callout>

        <Callout
          type="tip"
          title="Fields to Update on Every Status Change"
          data-testid="ilc-fields-update"
        >
          <ul>
            <li>Status &amp; Owner</li>
            <li>Severity &amp; Priority</li>
            <li>Environment(s) &amp; Build/Version</li>
            <li>Labels/Module</li>
            <li>Decision note (1–2 lines)</li>
            <li>Evidence links (screens, video, logs)</li>
          </ul>
        </Callout>
      </article>
    </>
  );
}

export default memo(IssueLifeCycleCheatSheet);
