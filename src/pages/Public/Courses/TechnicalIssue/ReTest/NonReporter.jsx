import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import HeroColumn from "@hero/HeroColumn";
import HeroTable from "@hero/HeroTable";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function NonReporter() {
  return (
    <>
      <hr />
      <CourseContent
        heading="Non-Reporter Retest Guide"
        headingLevel="h1"
        colorClass="head-color"
        id="non-reporter-head"
      ></CourseContent>

      <CourseContent
        imageSrc={`${BASE}images/lms/issue/retest/NonReporter.png`}
        imageAlt="Non-Reporter retesting a fix"
        id="non-reporter-retest"
      >
        <section aria-labelledby="non-reporter-retest">
          <h2>Why Non-Reporter Retests Matter</h2>
          <ul>
            <li>
              <strong>Fresh perspective:</strong> unbiased review can surface
              gaps the original reporter missed.
            </li>
            <li>
              <strong>Continuity:</strong> the original reporter may be
              unavailable (left the org, switched teams, vacation, workload);
              non-reporter retests prevent stalls.
            </li>
            <li>
              <strong>Audit strength:</strong> independent validation
              strengthens compliance and traceability.
            </li>
            <li>
              <strong>Risk reduction:</strong> guards against weak or incomplete
              original documentation before release.
            </li>
          </ul>
        </section>
      </CourseContent>

      <CourseContent id="non-reporter-more">
        <h2>Baseline Retest Flow</h2>
        <ol>
          <li>
            <strong>Revisit the ticket:</strong> description, attachments, and
            linked issues/PRs.
          </li>
          <li>
            <strong>Reproduce the original issue:</strong> confirm the failure
            and context.
          </li>
          <li>
            <strong>Retest on the fixed build/environment:</strong> verify the
            change.
          </li>
          <li>
            <strong>Check dependents:</strong> exercise upstream, downstream,
            and adjacent areas.
          </li>
          <li>
            <strong>Document thoroughly:</strong> fresh artifacts, notes,
            timestamps.
          </li>
          <li>
            <strong>Update the ticket:</strong> status, comments, evidence,
            links.
          </li>
        </ol>
      </CourseContent>

      <HeroColumn
        heading="Extra Responsibilities"
        colorClass="course-color"
        columns={[
          {
            title: "1️⃣ Re-Document in Your Own Words",
            colorClass: "purple-c",
            content: (
              <ul>
                <li>
                  Use the original steps as a base; independently verify each.
                </li>
                <li>
                  Replace vague steps (for example, “valid account”) with{" "}
                  <strong>specific</strong> data/roles.
                </li>
                <li>
                  Attach evidence from the current session (screenshots, logs,
                  videos).
                </li>
              </ul>
            ),
          },
          {
            title: "2️⃣ Handle Reporter Status",
            colorClass: "brown-c",
            content: (
              <p>
                Adapt the workflow based on whether the original reporter is
                available, unavailable, or a customer. (See scenarios table
                below.)
              </p>
            ),
          },
          {
            title: "3️⃣ Take Ownership",
            colorClass: "blue-c",
            content: (
              <ul>
                <li>
                  Mark <strong>Fixed</strong> only with personal confidence.
                </li>
                <li>
                  From that point, act as the escalation point for this
                  validation.
                </li>
                <li>Ensure evidence and comments reflect this confirmation.</li>
              </ul>
            ),
          },
        ]}
      />

      <HeroTable
        heading="How to Handle Different Reporter Situations"
        id="non-reporter-scenarios"
        colorClass="course-color"
        headers={["Scenario", "What to Do", "Common Drawbacks"]}
        accessors={["scenario", "action", "drawbacks"]}
        rows={[
          {
            scenario: <strong>Reporter is with the organization</strong>,
            action: (
              <ul>
                <li>
                  Tag the reporter before proceeding: “@Name picking up the
                  retest this sprint.”
                </li>
                <li>
                  Invite context; if they reply, log confirmation as a comment.
                </li>
                <li>State ownership transfer when marking Fixed.</li>
              </ul>
            ),
            drawbacks: (
              <ul>
                <li>
                  Skipping the tag leads to confusion about who validated.
                </li>
                <li>Rubber-stamping without independent evidence.</li>
              </ul>
            ),
          },
          {
            scenario: <strong>Reporter left / unavailable / too busy</strong>,
            action: (
              <ul>
                <li>Note unavailability explicitly in the ticket.</li>
                <li>
                  Re-document clearly; this record becomes the primary audit
                  trail.
                </li>
                <li>
                  Attach artifacts that fully prove the fix and surrounding
                  checks.
                </li>
              </ul>
            ),
            drawbacks: (
              <ul>
                <li>
                  Assuming original notes are sufficient without cross-checking.
                </li>
                <li>Thin evidence that will not stand months later.</li>
              </ul>
            ),
          },
          {
            scenario: <strong>Reporter is a customer</strong>,
            action: (
              <ul>
                <li>Treat this validation as the official confirmation.</li>
                <li>
                  Document in clear, customer-friendly terms for external comms.
                </li>
                <li>
                  Ensure internal notes capture exact data, steps, and build
                  IDs.
                </li>
              </ul>
            ),
            drawbacks: (
              <ul>
                <li>
                  Using jargon that cannot be explained to non-technical
                  stakeholders.
                </li>
                <li>
                  Missing reproducible data, leading to weak closes and
                  disputes.
                </li>
              </ul>
            ),
          },
        ]}
      />

      {/* Merged operational guidance (replacing DoDonts + ProTips) */}
      <CourseContent
        id="non-reporter-operational"
        heading="Operational Essentials"
        headingLevel="h3"
      >
        <ul>
          <li>
            Tag the original reporter when possible to maintain continuity.
          </li>
          <li>Add independent evidence even when reusing original steps.</li>
          <li>
            Declare ownership when setting status to Fixed and summarize what
            was validated.
          </li>
          <li>Do not mark Fixed without independent validation.</li>
          <li>
            Do not assume original steps cover everything; cross-check scope and
            data.
          </li>
          <li>
            Do not let tickets linger; tag, validate, or escalate promptly.
          </li>
        </ul>

        <Callout type="tip" title="Second-Signature Mindset">
          <ul>
            <li>Operate as a neutral “second signature.”</li>
            <li>
              If the reporter later replies, add their confirmation to
              strengthen the audit trail.
            </li>
            <li>
              Write for future readers; this record may be the only usable one
              months later.
            </li>
          </ul>
        </Callout>

        <Callout type="info" title="Shared Accountability">
          When a Non-Reporter sets an issue to <strong>Fixed</strong>, they
          become the accountable owner of that validation. Tagging the original
          reporter builds trust and continuity, but responsibility rests with
          the validator’s record and artifacts.
        </Callout>
      </CourseContent>

      <PrsnUttar
        heading="Non-Reporter Retest"
        headingLevel="h2"
        id="non-reporter-qacontent"
        qaPairs={[
          {
            question: "What is the goal of a Non-Reporter retest?",
            answer:
              "Provide an independent, reproducible validation of the fix, with fresh artifacts and clear notes that stand on their own.",
          },
          {
            question: "How should ownership be handled?",
            answer:
              "Announce ownership in the ticket when setting status to Fixed, and ensure evidence and comments reflect the validator’s confirmation.",
          },
          {
            question: "What should be re-documented?",
            answer:
              "Steps executed, exact data identifiers, environment/build details, and blast-radius checks—written in the validator’s own words.",
          },
          {
            question: "How to proceed if the original reporter is unavailable?",
            answer:
              "Note unavailability explicitly, re-document thoroughly, and attach comprehensive artifacts; this becomes the primary audit trail.",
          },
          {
            question: "What common pitfalls must be avoided?",
            answer:
              "Rubber-stamping without independent validation, relying solely on original notes, leaving tickets in limbo, and omitting traceable evidence.",
          },
          {
            question: "How does tagging the reporter help?",
            answer:
              "It maintains continuity, invites added context, and strengthens the audit trail if they confirm the outcome.",
          },
        ]}
      />
    </>
  );
}

export default memo(NonReporter);
