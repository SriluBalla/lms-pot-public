import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function BlastRadiusDependencies() {
  return (
    <>
      <hr />

      <CourseContent
        imageSrc={`images/lms/issue/retest/BlastRadius.png`}
        imageAlt="Blast radius and dependency checks around a fix"
        heading="Blast Radius & Dependencies"
        headingLevel="h1"
        id="retest-blast-radius"
      >
        <section aria-labelledby="retest-blast-radius">
          <p>
            Even when a fix is stable, there is a surrounding zone of risk.
            Software rarely changes in isolation — it can ripple into{" "}
            <strong>upstream dependencies</strong>
            (features this fix relies on), <strong>
              downstream consumers
            </strong>{" "}
            (features that rely on it), or{" "}
            <strong>adjacent functionality</strong> sharing the same code paths,
            database tables, or UI components. This broader zone is the{" "}
            <strong>blast radius</strong>.
          </p>

          <p>
            Confirming only that the original symptom is gone can miss where
            regressions are most likely to appear. For example, a search-filter
            fix might also affect sorting (shared UI), pagination (shared
            backend query), or saved views (reused filter logic). Exercising
            these areas deliberately transforms retesting from narrow validation
            into holistic product protection.
          </p>

          <h4>What to exercise deliberately:</h4>
          <ul>
            <li>
              <strong>Upstream:</strong> Test the features this change depends
              on.
              <strong> Example:</strong> Login depends on account services,
              password reset, or SSO.
            </li>
            <li>
              <strong>Downstream:</strong> Test the features that depend on this
              change.
              <strong> Example:</strong> After login, validate profile,
              checkout, and session handling.
            </li>
            <li>
              <strong>Adjacent:</strong> Exercise features sharing code, data,
              or UI components.
              <strong> Example:</strong> A change in add-to-cart may affect
              wishlist, promotions, or inventory counts.
            </li>
            <li>
              <strong>Negative checks:</strong> Confirm what must not happen
              (for example, discounts not applied twice).
            </li>
            <li>
              <strong>Automation:</strong> Run targeted suites covering impacted
              paths to widen coverage quickly.
            </li>
          </ul>

          <Callout type="tip" title="Test the blast radius">
            Most regressions do not appear on the exact fix line — they surface
            in surrounding paths. Targeted blast-radius checks reduce surprise
            production incidents.
          </Callout>

          <Callout type="warning" title="Traceability for regressions">
            If a regression is discovered, file a separate, linked issue. Avoid
            burying new failures as comments under the original ticket; separate
            tracking preserves accountability and clarity.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Blast Radius & Dependencies"
        headingLevel="h2"
        id="retest-blast-radius-qacontent"
        qaPairs={[
          {
            question: "What is the blast radius of a fix?",
            answer:
              "The set of upstream, downstream, and adjacent areas that can be affected by the change, including shared components, queries, and data models.",
          },
          {
            question: "Why test upstream and downstream paths?",
            answer:
              "Upstream dependencies can invalidate the fix’s assumptions; downstream consumers can exhibit new failures if inputs or contracts changed.",
          },
          {
            question: "Which adjacent areas deserve attention?",
            answer:
              "Any feature sharing UI components, API endpoints, database tables, caching layers, or business rules with the changed code.",
          },
          {
            question: "How should regressions be recorded?",
            answer:
              "Create separate, linked issues with clear steps, data, and evidence. This maintains traceability and prevents confusion in the original ticket.",
          },
          {
            question: "How can automation help here?",
            answer:
              "Run focused suites that cover affected modules and contracts to quickly expand coverage and detect knock-on effects.",
          },
          {
            question: "What negative checks are useful?",
            answer:
              "Assertions that prohibited outcomes do not happen (for example, duplicate discounts, double submissions, stale cache results, or permission bypasses).",
          },
        ]}
      />

      <CourseContent
        imageSrc={`images/lms/issue/retest/SBlastRadius.png`}
        imageAlt="Story about a login fix causing downstream checkout issues"
        heading="Story: The Login Ripple Effect"
        headingLevel="h2"
        colorClass="purple"
        id="story-blast-radius"
      >
        <p>
          A defect was reported in the login flow: users couldn’t authenticate
          after a password reset. The developer patched the login service and
          moved the ticket to <strong>Ready for Test</strong>. The tester
          confirmed the login worked and marked the ticket{" "}
          <strong>Fixed</strong>.
        </p>
        <p>
          Within a week, customers began reporting failures in checkout sessions
          — carts were being cleared unexpectedly after login. Investigation
          showed that the login patch changed how session tokens were refreshed,
          which directly impacted checkout (a{" "}
          <strong>downstream dependency</strong>).
        </p>
        <Callout type="warning" title="Lesson learned">
          Testing only the “fix” is not enough. Every change has upstream,
          downstream, and adjacent ripple effects — and they must be validated
          before closure.
        </Callout>
      </CourseContent>
    </>
  );
}

export default memo(BlastRadiusDependencies);
