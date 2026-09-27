import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SignatureMindset() {
  return (
    <>
      <CourseContent
        imageSrc={`images/lms/issue/retest/Bug-SignOff.png`}
        imageAlt="Tester carefully validating a ticket before sign-off"
        heading="Retesting With Purpose"
        id="retest-introduction"
      >
        <section aria-labelledby="retest-introduction">
          <p>
            Retesting is not a box to tick. It is the moment where a product’s
            stability, credibility, and the tester’s accountability intersect. The
            same ticket can appear very different depending on the situation:
          </p>

          <ul>
            <li>
              Retesting a <strong>ticket filed by the same tester</strong> only a few hours earlier.
            </li>
            <li>
              Revisiting the same ticket <strong>six months later</strong>, with limited recall of the original failure.
            </li>
            <li>
              Validating <strong>a colleague’s ticket</strong> as a non-reporter.
            </li>
            <li>
              Working in <strong>segregated team setups</strong>, where developer notes are terse and fragmented.
            </li>
          </ul>

          <p>
            Each of these entry points carries different risks. Context may be
            fresh, fading, or absent. In every case, the responsibility is to
            rebuild clarity and validate with intention.
          </p>

          <p>
            Setting the <strong>Status</strong> of a ticket after retest is more than a clerical action.
            Sometimes the decision can be made independently. Sometimes quick team input is appropriate.
            In <strong>critical cases</strong>, the decision should never be made alone — multiple eyes and
            sign-offs are the path to confidence.
          </p>

          <p>
            Above all, avoid rushing to sign off. A “Fixed” without evidence is a hollow stamp that can
            collapse under audit, customer complaints, or regression fire drills. Validation must add value,
            carry meaning, and serve as a durable record others can trust.
          </p>

          <Callout type="warning" title="Final Reminder">
            Avoid hurrying to close tickets — the sign-off becomes part of the permanent record.
            Retesting should strengthen the product’s reliability and the team’s credibility. Treat it with
            the purpose it deserves.
          </Callout>
        </section>
      </CourseContent>

      <CourseContent heading="The Signature Mindset" id="signature-mindset">
        <section aria-labelledby="signature-mindset">
          <p>
            Re-testing isn’t a formality. It is a <strong>signature</strong>.
          </p>

          <p>
            When an issue is closed, it is not just a status change — it is a
            <strong> signature on the product’s quality</strong>.
          </p>

          <ul>
            <li>
              <strong>Ownership</strong> — The fix is explicitly vouched for.
            </li>
            <li>
              <strong>Integrity</strong> — If it is not fixed, it will not be marked as fixed.
            </li>
            <li>
              <strong>Clarity</strong> — Re-test notes make the actions and outcomes obvious.
            </li>
            <li>
              <strong>Legacy</strong> — Six months from now, the record should stand on its own without further explanation.
            </li>
          </ul>

          <p>
            Closing is not rubber-stamping; it is <strong>certifying</strong>.
            Each sign-off carries the weight of reputation — and should be treated with that gravity.
          </p>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Ownership Mindset"
        headingLevel="h2"
        id="ownership-mindset"
        qaPairs={[
          {
            question: "What does ownership look like during retest?",
            answer:
              "Treat the retest outcome as a signature. Confirm scope, prerequisites, and environments; execute the exact steps; and record evidence that others can verify without additional context.",
          },
          {
            question: "What evidence should be attached?",
            answer:
              "Before/after screenshots or a short clip, exact input data, relevant logs, build or release identifiers, environment/browser details, and links to related tickets or PRs.",
          },
          {
            question: "When is a second sign-off required?",
            answer:
              "For high-risk, user-visible, or compliance-sensitive fixes; when the reproduction path spans multiple systems; or when changes alter core flows or calculations.",
          },
          {
            question: "How should uncertainty be handled?",
            answer:
              "Pause status changes. Capture findings clearly, mark the ticket with a concise question or suggested result, and request input from the owning engineer or product lead.",
          },
          {
            question: "How are partial fixes recorded?",
            answer:
              "Document what is resolved and what remains with precise steps and data. If the user outcome is still impacted, avoid ‘Fixed’; prefer ‘In Progress’ or ‘Blocked’ with rationale.",
          },
          {
            question: "What belongs in re-test notes?",
            answer:
              "Exact steps executed, test data used, environment/build, observed results versus expected, evidence links, and any edge cases verified to guard against regressions.",
          },
        ]}
      />
    </>
  );
}

export default memo(SignatureMindset);
