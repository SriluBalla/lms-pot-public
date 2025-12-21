import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function IssueVerifiedReady() {
  return (
    <>
      <CourseContent
        heading="✅ Verified / Ready for Environment"
        headingLevel="h1"
        id="issue-verified-ready"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/lifecycle/ReadyForEnv.png`}
        imageAlt="Verified stage ready for promotion to next environment"
        data-testid="issue-verified-ready"
      >
        <section
          aria-labelledby="issue-verified-ready"
          data-testid="issue-verified-ready-section"
        >
          <p>
            This stage signifies the successful completion of the retest and the
            final confirmation from the Quality Assurance (QA) team. It is a
            critical checkpoint before the fix is released to a broader
            audience.
          </p>

          <p>
            <strong>The Three-Part Process</strong>
          </p>
          <ol data-testid="verified-three-part-process">
            <li>
              <strong>Confirmation of the Fix:</strong> The QA team confirms
              that the original issue is completely resolved and the application
              is behaving as expected.
            </li>
            <li>
              <strong>No Regressions Found:</strong> The QA team performs
              regression testing to ensure that the fix hasn&apos;t introduced
              any new bugs or negatively impacted other parts of the
              application.
            </li>
            <li>
              <strong>Promotion to the Next Environment:</strong> The issue is
              then promoted to the next stage in the deployment pipeline. This
              often involves moving the issue from a developer&apos;s local
              environment to a shared testing environment like Staging or User
              Acceptance Testing (UAT).
            </li>
          </ol>

          <p>
            <strong>Deciding When to Close an Issue</strong>
          </p>
          <ul data-testid="verified-close-decision">
            <li>
              <strong>Close Immediately:</strong> An issue can be closed
              immediately if it was limited to the features currently in
              development and has not impacted other environments, especially
              production. In this case, once the fix is verified, there is no
              need to promote it further.
            </li>
            <li>
              <strong>Promote for Further Testing:</strong> For issues that were
              discovered in an environment beyond the development stage (e.g.,
              UAT or production), the fix must be promoted and re-verified in
              those environments before it can be closed. This is a crucial step
              to ensure the fix is successful in the environment where the bug
              was originally found.
            </li>
          </ul>

          <p>
            <strong>Recommended Naming Conventions</strong>
          </p>
          <ul data-testid="verified-status-names">
            <li>
              <strong>Ready for QA:</strong> The developer is finished with the
              fix and it&apos;s ready for initial testing.
            </li>
            <li>
              <strong>Testing in QA:</strong> The issue is being actively tested
              in the Quality Assurance environment.
            </li>
            <li>
              <strong>Ready for UAT:</strong> The fix has passed QA and is ready
              for User Acceptance Testing.
            </li>
            <li>
              <strong>Testing in UAT:</strong> The issue is being actively
              tested by stakeholders or end-users in the User Acceptance Testing
              environment.
            </li>
            <li>
              <strong>Ready for Production:</strong> The issue has been verified
              in all pre-production environments and is ready for deployment to
              the live server.
            </li>
          </ul>

          {/* Callout 1: QA Verification Checklist */}
          <Callout
            type="tip"
            title="QA Verification Checklist"
            data-testid="verified-qa-checklist"
          >
            <ul aria-label="QA verification checklist">
              <li>
                Confirm fix using the reporter’s exact steps, data, and
                environment.
              </li>
              <li>
                Run targeted regression on impacted modules and adjacent flows.
              </li>
              <li>
                Capture evidence (before/after screenshots or video, logs,
                build/version).
              </li>
              <li>Note risk areas and sanity-check them post-fix.</li>
              <li>
                Update ticket with environment, build number, and a concise
                verify note.
              </li>
            </ul>
          </Callout>

          {/* Callout 2: Promotion Flow Recap */}
          <Callout
            type="tip"
            title="Promotion Flow Recap"
            data-testid="verified-promotion-recap"
          >
            <p aria-label="Promotion flow emoji recap">
              🧪 QA Verified → 👥 UAT (as needed) → 🚀 Ready for Production → ✅
              Close when verified where the defect originated
            </p>
          </Callout>
        </section>
      </CourseContent>

      <CourseContent
        heading="🚀 In Production / Closed"
        headingLevel="h1"
        id="issue-in-production-closed"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/lifecycle/InProd.png`}
        imageAlt="Fix validated in production and issue closed"
        data-testid="issue-in-production-closed"
      >
        <section
          aria-labelledby="issue-in-production-closed"
          data-testid="issue-in-production-closed-section"
        >
          <p>
            This is the final, definitive stage in the issue life cycle. When a
            ticket&apos;s status is changed to <strong>In Production</strong>{" "}
            and then <strong>Closed</strong>, it&apos;s a formal declaration
            that the issue is no longer a problem. This isn&apos;t just a simple
            status update; it represents a major milestone in the issue&apos;s
            journey, confirming that the fix has been deployed to the live
            environment and validated in the hands of end-users or stakeholders.
          </p>

          <p>
            <strong>The Final Steps</strong>
          </p>
          <ol data-testid="prod-final-steps">
            <li>
              <strong>Deployment:</strong> The validated fix is deployed to the
              production environment. This is a crucial step that makes the
              solution available to all users of the software.
            </li>
            <li>
              <strong>Final Verification:</strong> A final check is performed in
              the production environment. This is often a quick smoke test by a
              QA engineer or even the product owner to confirm the fix is live
              and working as intended. This step is critical because sometimes,
              unexpected issues can arise during deployment.
            </li>
            <li>
              <strong>Formal Closure:</strong> Once the fix is verified in
              production, the issue is officially <strong>closed</strong>. All
              stakeholders, from the original reporter to the developer, are
              notified. The issue is now archived and will not be re-opened
              unless the problem resurfaces.
            </li>
          </ol>

          <p>
            The <strong>Closed</strong> status is a crucial part of the issue
            life cycle because it provides a sense of finality and completeness.
            It signifies that the team has successfully addressed the problem,
            the fix is live, and the issue is resolved.
          </p>

          <Callout
            type="tip"
            title="Go-Live & Close Checklist"
            data-testid="prod-close-checklist"
          >
            <ul aria-label="Go-live and close checklist">
              <li>
                Production build/version recorded on the ticket; commit hash
                linked.
              </li>
              <li>Feature flags/configs confirmed in the intended state.</li>
              <li>
                Smoke test scenarios executed in production and evidence
                attached.
              </li>
              <li>Key user flows sanity-checked for obvious regressions.</li>
              <li>
                Stakeholders notified; change ticket or release notes updated.
              </li>
            </ul>
          </Callout>

          <Callout
            type="danger"
            title="Do Not Close Yet If…"
            data-testid="prod-do-not-close"
          >
            <ul aria-label="Conditions that block closure">
              <li>
                Production verification has not been performed or documented.
              </li>
              <li>
                Monitors/alerts show new errors or elevated rates post-release.
              </li>
              <li>
                Feature flag is still off or partial rollouts are pending.
              </li>
              <li>Hotfix or rollback decision is under consideration.</li>
              <li>
                Impacted stakeholders have not validated critical user journeys.
              </li>
            </ul>
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="In Production / Closed — Q&A"
        headingLevel="h2"
        id="issue-in-production-closed-qa"
        data-testid="issue-in-production-closed-qa"
        qaPairs={[
          {
            question: "Who performs the final production verification?",
            answer:
              "Typically QA or the product owner, sometimes with support from engineering. The verifier should attach brief evidence and note the production build/version.",
          },
          {
            question: "What must be documented before closing?",
            answer:
              "Environment and build/version, verification steps and outcomes, any flags/config states, and a short note affirming no regressions observed.",
          },
          {
            question:
              "When is it acceptable to close immediately after deployment?",
            answer:
              "When smoke checks pass in production, monitors remain healthy, and stakeholders confirm the fix in the context where the defect was found.",
          },
          {
            question: "What happens if a related issue appears post-closure?",
            answer:
              "Create a new linked ticket or reopen with evidence, capture telemetry, and follow incident/change management as required.",
          },
          {
            question: "How do we prevent premature closure?",
            answer:
              "Use a closure checklist, require production build/version and evidence, and enforce sign-off by an accountable owner.",
          },
        ]}
      />

      <CourseContent
        heading="🔄 Reopened"
        headingLevel="h1"
        id="issue-reopened"
        imageSrc={`${
          import.meta.env.BASE_URL
        }images/lms/issue/lifecycle/ReOpen.png`}
        imageAlt="Reopened stage when a previously fixed issue fails and returns to development"
        data-testid="issue-reopened"
      >
        <section
          aria-labelledby="issue-reopened"
          data-testid="issue-reopened-section"
        >
          <p>
            The <strong>"Reopened"</strong> stage is a crucial part of the issue
            life cycle that demonstrates a team's commitment to fully resolving
            problems. An issue is marked as "Reopened" when a previous fix has
            failed. While it's a step teams strive to avoid, it is a necessary
            part of the process and happens on rare occasions.
          </p>

          <hr aria-hidden="true" />

          <p>
            <strong>Why Issues Get Reopened</strong>
          </p>
          <p>
            The reopening of an issue is a formal signal that a problem, once
            thought to be resolved, still exists or has re-emerged. The reasons
            for this can vary:
          </p>
          <ul data-testid="reopened-reasons">
            <li>
              <strong>Incomplete Fix:</strong> The most common reason is that
              the developer only addressed a symptom, not the root cause. This
              leaves the underlying problem unresolved, and it resurfaces later.
            </li>
            <li>
              <strong>Regressions:</strong> The implemented fix may have solved
              the original issue but introduced a new, unintended defect in
              another part of the software.
            </li>
            <li>
              <strong>Environmental Failures:</strong> The fix might have worked
              perfectly in a development or testing environment but failed after
              being deployed to a higher environment, like production, due to
              differences in configuration or data.
            </li>
            <li>
              <strong>Insufficient Verification:</strong> The issue was not
              tested thoroughly, and the underlying problem was missed during
              the initial verification.
            </li>
          </ul>

          <p>
            <strong>The Reopening Process</strong>
          </p>
          <p>
            When a tester or stakeholder finds that a supposedly "Fixed" issue
            still exists, they change its status back to{" "}
            <strong>"Reopened."</strong> This action is always accompanied by a
            detailed explanation, including new evidence (screenshots, logs,
            etc.) and clear steps to reproduce the issue in its current state.
            The ticket is then sent back to the developer, re-entering the "In
            Progress" stage of the life cycle. The issue then continues to cycle
            between development and testing until a final, validated fix is
            deployed. This process ensures accountability and maintains high
            quality standards.
          </p>

          <Callout
            type="tip"
            title="Reopen Evidence Checklist"
            data-testid="reopened-evidence-checklist"
          >
            <ul aria-label="Reopen evidence checklist">
              <li>
                Fresh steps to reproduce with current environment and
                build/version.
              </li>
              <li>
                Time-stamped screenshots/video and relevant log or telemetry
                excerpts.
              </li>
              <li>
                Expected vs actual result stated clearly; note if behavior
                changed.
              </li>
              <li>
                Scope notes: modules affected, user roles, data used, feature
                flags.
              </li>
              <li>
                Link to prior fix/PR and any related tickets or incidents.
              </li>
            </ul>
          </Callout>

          <Callout
            type="danger"
            title="Avoid Ping-Pong"
            data-testid="reopened-avoid-pingpong"
          >
            <ul aria-label="Anti-patterns to avoid on Reopened issues">
              <li>
                Do not reopen without new evidence tied to the current build.
              </li>
              <li>
                Do not remove the prior context—append; don’t overwrite history.
              </li>
              <li>
                Do not reassign without an owner—set clear ownership and next
                action before leaving the ticket.
              </li>
              <li>
                Add a brief root-cause hypothesis if behavior changed since last
                fix.
              </li>
            </ul>
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Reopened — Q&A"
        headingLevel="h2"
        id="issue-reopened-qa"
        data-testid="issue-reopened-qa"
        qaPairs={[
          {
            question: "When should an issue be marked Reopened?",
            answer:
              "When the defect reproduces again on the target build/environment after being marked Fixed/Verified, or when production validation fails.",
          },
          {
            question: "What must be included when reopening?",
            answer:
              "Fresh reproduction steps, environment and build/version, new artifacts (screenshots/video/logs), and a short explanation of what changed.",
          },
          {
            question: "Should I create a new ticket or reopen the old one?",
            answer:
              "Reopen if it is the same defect or same user-visible symptom tied to the prior fix. Create a new ticket if it is a distinct problem and link both.",
          },
          {
            question: "How can teams reduce reopen rates?",
            answer:
              "Strengthen verification, add automated tests around the fix, document root cause clearly, and validate across representative environments and data.",
          },
          {
            question: "What status follows Reopened?",
            answer:
              "Typically Open/Ready for Dev, then In Progress, and back through Fixed → Retest → Verified → Closed once the corrected fix is validated.",
          },
        ]}
      />
    </>
  );
}

export default memo(IssueVerifiedReady);
