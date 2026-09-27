import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function FixScope() {
  return (
    <>
      <hr />

      <CourseContent
        imageSrc={`images/lms/issue/retest/ConfirmScope.png`}
        imageAlt="Confirming scope of a fix before retesting"
        heading="Confirm Fix Scope"
        headingLevel="h1"
        id="confirm-fix-scope"
      >
        <section aria-labelledby="confirm-fix-scope">
          <p>
            Before beginning any retest, pause to confirm the{" "}
            <strong>exact scope</strong> of the fix. This is more than checking
            which file changed — it means translating developer notes, PR (pull
            request) descriptions, and commit messages into a clear
            understanding of what has been altered and why. A scope check sets
            the tester’s compass: what should now behave differently, where side
            effects might occur, and what must stay untouched.
          </p>

          <p>
            For example, a bug fix to a checkout calculation may not only alter
            how totals are computed, but also ripple into related areas like
            discounts, tax application, or invoice generation. Similarly, fixes
            that involve <strong>data migrations or schema changes</strong> must
            be validated across both new records and existing legacy data to
            ensure consistency.
          </p>

          <p>
            Without this discipline, retesting risks drifting in two dangerous
            directions: <strong>too narrow</strong> (only confirming the symptom
            is gone, missing regressions in nearby features) or{" "}
            <strong>too broad</strong> (burning time retesting unrelated areas).
            Confirming scope anchors the effort where it truly matters.
          </p>

          <h4>Key actions include:</h4>
          <ul>
            <li>
              Review developer notes, PR descriptions, and commit messages for
              intent and detail.
            </li>
            <li>
              Write down the fix’s expected behavior in precise, testable terms.
            </li>
            <li>
              List ripple areas that could be affected — modules, screens,
              services, APIs, or data pipelines.
            </li>
            <li>
              Document migrations or data changes — schema updates, cleanup
              scripts, or backfills.
            </li>
            <li>
              Record what is explicitly not expected to change, to help spot
              regressions quickly.
            </li>
          </ul>

          <Callout type="tip" title="Good practice">
            Always document the fix scope in your retest notes. Writing down
            expected behavior, ripple areas, and unchanged zones creates a
            durable record and reduces ambiguity later.
          </Callout>

          <Callout type="warning" title="Why scope matters">
            A vague understanding of scope almost guarantees waste. Too narrow,
            and regressions slip through; too broad, and energy is lost chasing
            irrelevant paths. Scope confirmation focuses the retest on the zone
            of real impact.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Confirm Fix Scope"
        headingLevel="h2"
        id="confirm-fix-scope-qacontent"
        qaPairs={[
          {
            question: "What does confirming fix scope mean?",
            answer:
              "It means translating developer notes, PR descriptions, and commit messages into a clear understanding of what has been changed, why it was changed, and what parts of the system should remain unaffected.",
          },
          {
            question: "Why is scope confirmation critical before retest?",
            answer:
              "Without it, testing drifts into two extremes: too narrow (only checking the symptom and missing regressions) or too broad (wasting time on unrelated areas). Scope anchors the retest on meaningful impact.",
          },
          {
            question: "What should be captured when defining scope?",
            answer:
              "Expected behavior in precise, testable terms, ripple areas likely to be impacted, migration or data steps, and explicit notes on what is not expected to change.",
          },
          {
            question: "How does scope definition help with regressions?",
            answer:
              "By documenting 'unchanged' zones, testers know exactly where stability must be preserved. This makes it easier to spot regressions and defend results later.",
          },
          {
            question: "What are common artifacts to review for scope?",
            answer:
              "Developer notes, PR descriptions, commit messages, migration scripts, and database schema changes. These reveal both intended fixes and hidden side effects.",
          },
          {
            question: "What should retest notes include to reflect scope?",
            answer:
              "A written summary of the fix’s expected behavior, ripple areas checked, data or migration validations performed, and confirmation of unchanged zones.",
          },
        ]}
      />

      <CourseContent
        imageSrc={`images/lms/issue/retest/SMissedScope.png`}
        imageAlt="Story about missing scope in retesting"
        heading="Story: When Scope Wasn’t Confirmed"
        headingLevel="h2"
        colorClass="purple"
        id="story-scope-not-confirmed"
      >
        <p>
          An issue was filed for a checkout screen that displayed the wrong{" "}
          <strong>order total</strong> when a discount code was applied. The
          developer updated the calculation logic and marked the ticket{" "}
          <strong>Ready for Test</strong>, with a note that the “discount formula was
          fixed.”
        </p>
        <p>
          The tester confirmed the fix by applying a coupon and verifying that
          the total now matched expectations. The ticket was marked{" "}
          <strong>Fixed</strong>.
        </p>
        <p>
          Two days later, customer support began receiving complaints that{" "}
          <strong>taxes were no longer applied correctly</strong>. The
          developer’s change had unintentionally altered the tax calculation
          module, but this was never retested.
        </p>
        <p>
          Because the scope check wasn’t done, the tester never realized that
          tax and invoice generation were part of the same calculation pipeline.
          The result was refunds, customer frustration, and an emergency hotfix
          — all because only the narrow symptom was retested.
        </p>

        <Callout type="warning" title="Scope assumption is dangerous">
          Never assume the scope is “just what the ticket says.” Dig into the
          notes and PR to uncover what else could be impacted.
        </Callout>
        <Callout type="info" title="Lesson learned">
          Confirming scope isn’t optional. Without it, testers risk certifying a
          partial fix while ignoring ripple effects in dependent areas.{" "}
        </Callout>
      </CourseContent>
    </>
  );
}

export default memo(FixScope);
