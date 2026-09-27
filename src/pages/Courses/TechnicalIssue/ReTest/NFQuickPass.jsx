import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function NonFunctionalQuickPass() {
  return (
    <>
      <hr />

      <CourseContent
        imageSrc={`images/lms/issue/retest/NonFunctional.png`}
        imageAlt="Quick non-functional validation after a fix"
        heading="Non-Functional Impacts – Quick Pass"
        headingLevel="h1"
        id="retest-nonfunctional-quickpass"
      >
        <section aria-labelledby="retest-nonfunctional-quickpass">
          <p>
            A fix is not complete if it only solves the functional symptom but
            quietly introduces hidden non-functional problems. A screen may now
            load correctly but take seconds longer; an element may render fine
            but fail accessibility checks; a process may succeed functionally
            but double-count analytics or leak sensitive data. These issues are
            just as damaging as the original bug — sometimes more so, because
            they affect business trust, compliance, and long-term
            maintainability.
          </p>

          <p>
            Too often, testers focus narrowly on functionality, assuming
            performance, accessibility, telemetry, and security will “work
            themselves out.” In reality, those dimensions are fragile and can
            break with even the smallest fix. A quick but deliberate scan across
            these areas ensures the product is not only correct but also
            reliable, usable, and compliant.
          </p>

          <h4>Areas to Validate:</h4>
          <ul>
            <li>
              <strong>Performance:</strong> Page load times, API latency,
              database query cost. Example: A fix introduces a second database
              call, adding 2 seconds to checkout.
            </li>
            <li>
              <strong>Accessibility (a11y):</strong> Keyboard navigation, focus
              order, ARIA labels, color contrast. Example: After a fix, a modal
              traps focus and prevents keyboard users from leaving it.
            </li>
            <li>
              <strong>Analytics / Telemetry:</strong> Events fire once, with
              correct properties and in the right state. Example: “Add to cart”
              fires twice, inflating metrics.
            </li>
            <li>
              <strong>Security / Privacy:</strong> Sensitive data (PII) is
              redacted; logs contain no secrets or tokens.
            </li>
            <li>
              <strong>Monitoring / Alerts:</strong> Logs remain clean; no new
              error spikes or alert storms. Example: A fix works but generates
              200 harmless exceptions per hour, flooding monitoring systems.
            </li>
          </ul>

          <Callout type="tip" title="Integrate non-functional checks">
            Performance, accessibility, telemetry, and privacy are not optional
            extras — they are part of the fix. Record evidence (timings, a11y
            tool output, log snippets) alongside functional proof.
          </Callout>

          <Callout type="danger" title="Compliance matters as much as function">
            A feature that “works” but violates performance budgets, inflates
            analytics, or exposes PII is not a valid fix. Non-functional
            regressions carry business and compliance risk equal to functional
            failures.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Non-Functional Validation"
        headingLevel="h2"
        id="retest-nonfunctional-qacontent"
        qaPairs={[
          {
            question: "Why include non-functional checks in retesting?",
            answer:
              "Because a fix that resolves the symptom but degrades performance, accessibility, analytics, or security introduces new risks just as serious as the original issue.",
          },
          {
            question: "Which areas should be validated quickly?",
            answer:
              "Performance (latency, query cost), accessibility (navigation, ARIA labels), analytics/telemetry (event accuracy), security/privacy (PII redaction), and monitoring/alerts (no error floods).",
          },
          {
            question: "What evidence should accompany non-functional checks?",
            answer:
              "Timings, a11y tool outputs, log or query snippets, screenshots of analytics events, and monitoring dashboards at the time of retest.",
          },
          {
            question: "What mistakes should be avoided?",
            answer:
              "Closing tickets based on functional success alone, ignoring telemetry or analytics, and treating accessibility or privacy as “later” issues instead of compliance obligations.",
          },
          {
            question: "How do non-functional failures impact credibility?",
            answer:
              "They erode customer trust, skew business metrics, create compliance liabilities, and generate ongoing operational noise even if the functional bug appears fixed.",
          },
        ]}
      />

      <CourseContent
        imageSrc={`images/lms/issue/retest/SNonFunctional.png`}
        imageAlt="Story about a silent performance regression"
        heading="Story: The Silent Performance Regression"
        headingLevel="h2"
        colorClass="purple"
        id="story-nonfunctional"
      >
        <p>
          A bug was reported in a checkout button that sometimes failed to
          submit. Developers fixed the button’s click handler and moved the
          ticket to <em>Ready for Test</em>. The tester confirmed the button now
          worked, captured a screenshot, and marked the ticket{" "}
          <strong>Fixed</strong>. No performance checks were run.
        </p>
        <p>
          Two weeks after release, customer complaints started: checkout was
          taking nearly 10 seconds to complete. The fix had introduced an extra
          database join that slowed down the API. The functional bug was solved,
          but the performance regression caused more customer frustration than
          the original issue.
        </p>

        <Callout type="info" title="Lesson learned">
          Non-functional checks are not “nice to have.” A functional pass with
          hidden performance or compliance issues is still a failure.
        </Callout>
      </CourseContent>
    </>
  );
}

export default memo(NonFunctionalQuickPass);
