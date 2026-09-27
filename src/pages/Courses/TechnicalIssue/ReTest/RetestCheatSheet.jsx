import PrintButton from "@components/Button/PrintButton";
import Callout from "@/components/Course/Callout";
import HeroTable from "@/components/Course/HeroTable";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function RetestCheatSheet() {
  return (
    <>
      <hr />

      <PrintButton
        target="#logs-files-cheatsheet"
        label="🖨 Print Logs & Files Checklist"
      />

      <article
        className="pcs-content"
        id="logs-files-cheatsheet"
        data-testid="retest-cheatsheet-root"
      >
        {/* Golden Rules */}
        <HeroTable
          heading="Golden Rules for Regression Handling"
          id="regression-golden-rules-table"
          data-testid="regression-golden-rules-table"
          colorClass="lite-blue-r"
          headers={["Rule", "Explanation"]}
          accessors={["rule", "explanation"]}
          rows={[
            {
              rule: "Evidence First",
              explanation:
                "Every outcome needs fresh, time-stamped artifacts (screenshots, logs, videos, queries). Old evidence does not prove today’s validation.",
            },
            {
              rule: "Never Decide Alone",
              explanation:
                "Escalate behavior changes to Product Owner (POT) for a product-level decision.",
            },
            {
              rule: "Stay Open if in Doubt",
              explanation:
                "Leaving a ticket Open signals instability and keeps visibility high until confidence is restored.",
            },
            {
              rule: "Link Issues",
              explanation:
                "Create and link separate tickets for regressions or side-effects to preserve the historical chain of context.",
            },
            {
              rule: "Environment Clarity",
              explanation:
                "Name exact environments and builds (QA, Stage, Prod; build labels/commit SHAs) that passed/failed.",
            },
            {
              rule: "Fix ≠ Stability",
              explanation:
                "Eliminating the original bug does not guarantee product stability. Check the blast radius.",
            },
            {
              rule: "Side-Effects Are First-Class",
              explanation:
                "Performance drops, logging floods, and UX quirks are issues — not comments. Track them formally.",
            },
            {
              rule: "Document Timing",
              explanation:
                "Record when the regression appeared (after which build/migration/release) to accelerate root cause.",
            },
            {
              rule: "Shared Accountability",
              explanation:
                "Testers surface proof; product and engineering decide impact and prioritization.",
            },
            {
              rule: "Close with Confidence",
              explanation:
                "Do not mark Fixed to hit a date. Stability and traceability outrank speed.",
            },
          ]}
        />

        {/* Retesting Cheatsheet */}
        <HeroTable
          heading="Retesting Cheatsheet"
          id="retest-checklist-table"
          data-testid="retest-checklist-table"
          colorClass="lite-blue-r"
          headers={["Step", "Key Actions"]}
          accessors={["step", "actions"]}
          rows={[
            {
              step: "Revisit the Ticket",
              actions: (
                <ul>
                  <li>Read description, attachments, and comments.</li>
                  <li>Review prior reproduction attempts.</li>
                  <li>Capture original failure conditions.</li>
                  <li>
                    Re-state why it mattered (revenue, data, compliance, trust).
                  </li>
                </ul>
              ),
            },
            {
              step: "Confirm Fix Scope",
              actions: (
                <ul>
                  <li>Parse dev notes, PRs, commits.</li>
                  <li>Define expected behavior precisely.</li>
                  <li>List affected modules/APIs/services.</li>
                  <li>Note schema changes/migrations.</li>
                  <li>Record what must not change.</li>
                </ul>
              ),
            },
            {
              step: "Reproduce to Refresh Memory",
              actions: (
                <ul>
                  <li>Recreate the bug in a pre-fix environment.</li>
                  <li>
                    If fix is already in QA, use Stage/Dev to see pre-fix
                    behavior.
                  </li>
                  <li>Capture pre-fix evidence for side-by-side comparison.</li>
                </ul>
              ),
            },
            {
              step: "Set Up the Right Environment",
              actions: (
                <ul>
                  <li>
                    Verify build/commit hash and target environment (Dev, QA,
                    Stage).
                  </li>
                  <li>Record feature toggles, configs, endpoints.</li>
                  <li>Check cache/CDN invalidation if relevant.</li>
                </ul>
              ),
            },
            {
              step: "Prepare Test Data",
              actions: (
                <ul>
                  <li>Use intentional data matching original conditions.</li>
                  <li>Record identifiers (users, orders, SKUs, coupons).</li>
                  <li>Validate time/role/locale constraints.</li>
                </ul>
              ),
            },
            {
              step: "Retest the Fix",
              actions: (
                <ul>
                  <li>Replay the original steps in the target environment.</li>
                  <li>Compare Actual vs Expected in testable terms.</li>
                  <li>
                    Capture proof (screens, video, API/DB logs) at the moment of
                    verification.
                  </li>
                </ul>
              ),
            },
            {
              step: "Blast Radius & Dependencies",
              actions: (
                <ul>
                  <li>Check upstream, downstream, and adjacent paths.</li>
                  <li>Run negative checks (what must not happen).</li>
                  <li>Leverage automation to widen coverage.</li>
                </ul>
              ),
            },
            {
              step: "Non-Functional Impacts",
              actions: (
                <ul>
                  <li>Performance: load times, latency, DB/query cost.</li>
                  <li>Accessibility: keyboard, focus, ARIA, contrast.</li>
                  <li>Analytics/Telemetry: fire once with correct props.</li>
                  <li>Security/Privacy: no secrets/PII in logs.</li>
                  <li>Monitoring: no error spikes/alert storms.</li>
                </ul>
              ),
            },
            {
              step: "Document Meticulously",
              actions: (
                <ul>
                  <li>
                    Record steps (even if unchanged), data IDs, and
                    environments.
                  </li>
                  <li>
                    Attach artifacts immediately; avoid retroactive uploads.
                  </li>
                  <li>Write for a reader months from now.</li>
                </ul>
              ),
            },
            {
              step: "Share and Progress",
              actions: (
                <ul>
                  <li>Attach artifacts to the ticket.</li>
                  <li>Link issues/PRs/commits both ways.</li>
                  <li>Notify owners/channels; note rollback requirements.</li>
                </ul>
              ),
            },
          ]}
        />

        {/* Non-Reporter Essentials */}
        <HeroTable
          heading="Non-Reporter Retesting Essentials"
          id="non-reporter-essentials"
          data-testid="non-reporter-essentials"
          colorClass="lite-blue-r"
          headers={["Focus Area", "Key Actions"]}
          accessors={["area", "actions"]}
          rows={[
            {
              area: "Why It Matters",
              actions: (
                <ul>
                  <li>Fresh perspective reduces bias.</li>
                  <li>Continuity when the original reporter is absent.</li>
                  <li>Stronger audit trail and compliance posture.</li>
                  <li>Lower release risk from weak documentation.</li>
                </ul>
              ),
            },
            {
              area: "Baseline Flow",
              actions: (
                <ul>
                  <li>
                    Revisit ticket: description, attachments, linked issues/PRs.
                  </li>
                  <li>Reproduce the original issue and confirm context.</li>
                  <li>Retest on the fixed build/environment.</li>
                  <li>Check dependent/regression areas.</li>
                  <li>Document artifacts, notes, and timestamps.</li>
                  <li>Update status, comments, and links.</li>
                </ul>
              ),
            },
            {
              area: "Extra Responsibilities",
              actions: (
                <ul>
                  <li>
                    <strong>Re-document:</strong> Write steps in your words;
                    replace vague data; attach fresh evidence.
                  </li>
                  <li>
                    <strong>Handle reporter status:</strong> Tag if available;
                    if not, state ownership clearly.
                  </li>
                  <li>
                    <strong>Take ownership:</strong> Mark Fixed only with
                    personal confidence — your validation = accountability.
                  </li>
                </ul>
              ),
            },
          ]}
        />

        {/* Handling Reporter Situations */}
        <HeroTable
          heading="Handling Reporter Situations"
          id="non-reporter-scenarios"
          data-testid="non-reporter-scenarios"
          headers={["Scenario", "What to Do", "Drawbacks"]}
          accessors={["scenario", "do", "drawbacks"]}
          rows={[
            {
              scenario: "Reporter Available",
              do: (
                <ul>
                  <li>Tag before retesting (“@Name I’m picking this up”).</li>
                  <li>Invite context; log confirmation as a comment.</li>
                  <li>Declare ownership on status change to Fixed.</li>
                </ul>
              ),
              drawbacks: (
                <ul>
                  <li>Skipping tag ⇒ later confusion about who validated.</li>
                  <li>Rubber-stamping without new evidence.</li>
                </ul>
              ),
            },
            {
              scenario: "Reporter Unavailable / Left / Busy",
              do: (
                <ul>
                  <li>Note unavailability in the ticket.</li>
                  <li>Re-document thoroughly; your record becomes primary.</li>
                  <li>
                    Attach artifacts proving the fix and surrounding checks.
                  </li>
                </ul>
              ),
              drawbacks: (
                <ul>
                  <li>Relying on old notes without cross-checking.</li>
                  <li>Thin evidence that will not stand months later.</li>
                </ul>
              ),
            },
            {
              scenario: "Reporter is Customer",
              do: (
                <ul>
                  <li>Treat your retest as the official confirmation.</li>
                  <li>Write results in clear, customer-friendly terms.</li>
                  <li>
                    Keep internal notes detailed (data, steps, build IDs).
                  </li>
                </ul>
              ),
              drawbacks: (
                <ul>
                  <li>Using jargon unclear to stakeholders.</li>
                  <li>Missing reproducible data ⇒ future disputes.</li>
                </ul>
              ),
            },
          ]}
        />

        <Callout
          type="tip"
          title="Second-Signature Mindset"
          data-testid="second-signature-callout"
        >
          Operate as a neutral “second signature.” If the reporter replies
          later, log their confirmation to strengthen the audit trail.
        </Callout>

        <Callout
          type="info"
          title="Shared Accountability"
          data-testid="shared-accountability-callout"
        >
          When you mark <strong>Fixed</strong> as a Non-Reporter, you own the
          validation outcome. Tagging the original reporter builds continuity,
          but accountability rests with your evidence.
        </Callout>

        {/* Segregated Teams — Cheatsheet */}
        <HeroTable
          heading="Segregated Teams Cheatsheet"
          id="segregated-teams-steps"
          data-testid="segregated-teams-steps"
          headers={["Step", "What You Do", "Why It Matters"]}
          accessors={["step", "do", "why"]}
          rows={[
            {
              step: "1) Read the Dev’s Docs",
              do: (
                <ul>
                  <li>
                    Scan PR, files touched, tests changed, comments, commits,
                    deploy notes.
                  </li>
                  <li>Note flags/toggles, migrations, rollout details.</li>
                </ul>
              ),
              why: "Dev notes are clues, not conclusions. Translate to user/business impact.",
            },
            {
              step: "2) Reconstruct the Scope",
              do: (
                <ul>
                  <li>Define expected behavior.</li>
                  <li>Map blast radius: upstream, downstream, adjacent.</li>
                  <li>List what must not change.</li>
                </ul>
              ),
              why: "Prevents narrow checks and over-testing unrelated areas.",
            },
            {
              step: "3) Validate the Path to the Fix",
              do: (
                <ul>
                  <li>Confirm how to reach the change (roles, data, flags).</li>
                  <li>Ask early if navigation/data is unclear.</li>
                </ul>
              ),
              why: "Saves guessing; ensures you’re testing the right thing.",
            },
            {
              step: "4) Align on the ‘Why’",
              do: (
                <ul>
                  <li>Classify the driver: crash, compliance, data, UX.</li>
                  <li>
                    Adjust depth accordingly (e.g., data → verify
                    reporting/exports).
                  </li>
                </ul>
              ),
              why: "Sharpens where to go deep vs shallow.",
            },
            {
              step: "5) Retest with Evidence (Docs ≠ Truth)",
              do: (
                <ul>
                  <li>Replay original steps; compare Expected vs Actual.</li>
                  <li>
                    Capture proof (screens, video, API/DB, logs; redact
                    sensitive data).
                  </li>
                  <li>Probe adjacent modules even if notes say “only X.”</li>
                </ul>
              ),
              why: "Actual behavior is the source of truth; evidence enables audits.",
            },
            {
              step: "6) Close the Loop",
              do: (
                <ul>
                  <li>Quote relevant PR/deploy lines in your notes.</li>
                  <li>Attach artifacts at the validation point.</li>
                  <li>State matches vs divergences clearly.</li>
                </ul>
              ),
              why: "Builds transparency and a durable trail across releases.",
            },
          ]}
        />

        <HeroTable
          heading="Translation Guide (Dev → Tester)"
          id="segregated-translation-guide"
          data-testid="segregated-translation-guide"
          colorClass="lite-green-r"
          headers={["Dev Artifact", "Tester Translation"]}
          accessors={["dev", "tester"]}
          rows={[
            {
              dev: "PR summary & commits",
              tester:
                "What changed and why → Which user flows must reflect this change?",
            },
            {
              dev: "Files touched",
              tester:
                "Surface area → UI/API/DB modules for blast-radius checks.",
            },
            {
              dev: "Tests added/modified",
              tester:
                "What dev considered critical → Double-check gaps and edges.",
            },
            {
              dev: "Comments/reviews",
              tester: "Reviewer risk notes → Targeted probes for weak points.",
            },
            {
              dev: "Deploy notes",
              tester:
                "Flags/configs/migrations/rollout → Environment reality to set up.",
            },
          ]}
        />

        <Callout
          type="tip"
          title="Mindset Shift"
          data-testid="segregated-mindset-callout"
        >
          Testers in segregated teams are translators and investigators. Treat
          every PR, commit, and deploy note as a clue to verify in reality.
        </Callout>

        {/* Set Status — Cheat Sheet */}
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
                    Provide side-by-side <strong>Old vs New</strong> evidence.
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
                    mismatch is suspected.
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
                  <li>
                    Discuss in scrum or escalate to product/release owners.
                  </li>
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
                    Require dual sign-off (Reporter + Non-Reporter / POT-dev
                    pairing).
                  </li>
                  <li>
                    Attach artifacts from both validation runs with environment
                    details.
                  </li>
                  <li>Move to Fixed only after all validators approve.</li>
                </ul>
              ),
            },
          ]}
        />

        <Callout
          type="tip"
          title="Golden Rules"
          data-testid="status-golden-rules"
        >
          <ul>
            <li>Status communicates stability and risk — not just a label.</li>
            <li>Attach fresh evidence before any status change.</li>
            <li>Link related issues to preserve context and traceability.</li>
            <li>
              Escalate behavior changes and high-risk findings; don’t close in
              isolation.
            </li>
          </ul>
        </Callout>
      </article>
    </>
  );
}

export default memo(RetestCheatSheet);
