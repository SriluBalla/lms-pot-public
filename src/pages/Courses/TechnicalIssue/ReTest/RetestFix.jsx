import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function RetestFix() {
  return (
    <>
      <hr />

      <CourseContent
        imageSrc={`images/lms/issue/retest/RetestFix.png`}
        imageAlt="Retesting the fix"
        heading="Retest the Fix"
        headingLevel="h1"
        id="retest-the-fix"
      >
        <section aria-labelledby="retest-the-fix">
          <p>
            Once the fix is deployed, the tester must replay the original
            reproduction steps in the target environment. This is the core of
            retesting: confirming whether the failure still occurs or has truly
            been eliminated. The focus is not only on observing behavior, but
            also on recording proof that the issue has been resolved.
          </p>

          <p>
            A fix that “seems to work” without evidence is nothing more than
            opinion. Six months later, no one will remember what was tested,
            what data was used, or why the ticket was marked fixed. By capturing
            proof — screenshots, short videos, API requests/responses, database
            queries, or logs (with sensitive data redacted) — the tester creates
            a durable record. This transforms a pass/fail decision into a
            verifiable artifact, allowing future reviewers, auditors, or new
            team members to trust the sign-off without question.
          </p>

          <h4>Key actions include:</h4>
          <ul>
            <li>
              Run the original reproduction steps in the target environment.
            </li>
            <li>Pair each expected result with an actual observed result.</li>
            <li>
              Compare actual vs. expected behavior in concrete, testable terms.
            </li>
            <li>
              Capture artifacts directly from the environment: screenshots,
              short videos/GIFs, API request/response logs, or DB queries (with
              sensitive data redacted).
            </li>
            <li>
              Use multiple forms of evidence where practical (for example,
              screenshot + log + query).
            </li>
            <li>
              Attach artifacts at the moment of verification, not as
              afterthoughts.
            </li>
          </ul>

          <Callout type="danger" title="Evidence or it didn’t happen">
            A pass without evidence is just an opinion. Attaching artifacts
            makes the sign-off durable and protects credibility long after the
            fix has shipped.
          </Callout>

          <Callout type="warning" title="Avoid vague evidence">
            Screenshots without timestamps, URLs, or context do not stand on
            their own. Evidence must be specific, tied to the environment, and
            reproducible.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Verification Mindset"
        headingLevel="h2"
        id="retest-fix-qacontent"
        qaPairs={[
          {
            question: "What is the core purpose of retesting?",
            answer:
              "To replay the original reproduction steps in the target environment and confirm whether the failure still occurs or has been eliminated.",
          },
          {
            question: "Why is evidence required for every fix?",
            answer:
              "Without artifacts, validation becomes subjective. Evidence makes the result reproducible and builds trust with future reviewers, auditors, and teammates.",
          },
          {
            question: "What forms of proof are recommended?",
            answer:
              "Screenshots, short videos/GIFs, API request/response logs, database queries, or system logs with sensitive data redacted.",
          },
          {
            question: "When should artifacts be captured?",
            answer:
              "At the exact moment of verification. Capturing later from memory or generic environments risks missing crucial details.",
          },
          {
            question: "What mistakes should be avoided?",
            answer:
              "Relying on memory or vague ticket text, marking a fix without attaching artifacts, or providing evidence that lacks timestamps, URLs, or context.",
          },
        ]}
      />

      <CourseContent
        imageSrc={`images/lms/issue/retest/SRetestFix.png`}
        imageAlt="Story about a vanishing bug with no evidence"
        heading="Story: The Vanishing Bug"
        headingLevel="h2"
        colorClass="purple"
        id="story-retest-the-fix"
      >
        <p>
          A defect was reported in a report export feature: downloading CSVs
          produced corrupted files. The developer patched the encoding logic and
          moved the ticket to <strong>Ready for Test</strong>.
        </p>
        <p>
          The tester re-ran the export, saw the CSV open fine, and marked the
          ticket <strong>Fixed</strong> — but did not attach any evidence.
        </p>
        <p>
          Two releases later, another tester reviewed the ticket during a
          related regression cycle. They noticed there was no attached artifact,
          and no details on which data or environment had been tested. They
          couldn’t confirm whether the current bug was a regression or a
          never-fixed issue. Developers had to re-investigate from scratch,
          delaying the release.
        </p>

        <Callout type="info" title="Lesson learned">
          Without artifacts, every retest risks becoming invisible. Evidence
          doesn’t just prove the fix today — it preserves confidence tomorrow.
        </Callout>
      </CourseContent>
    </>
  );
}

export default memo(RetestFix);
