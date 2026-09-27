import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function RefreshMemory() {
  return (
    <>
      <hr />

      <CourseContent
        imageSrc={`images/lms/issue/retest/RefreshMemory.png`}
        imageAlt="Reproducing the issue to refresh memory before retesting"
        heading="Reproduce to Refresh Memory"
        headingLevel="h1"
        id="retest-refresh-memory"
      >
        <section aria-labelledby="retest-refresh-memory">
          <p>
            Memory in product work fades faster than most people realize.
            Details of error states, edge conditions, or specific data setups
            are easily forgotten once the issue has moved from “urgent” to “in
            progress.” Reproducing the issue in its original form anchors the
            tester in reality. It re-establishes the before state that the fix
            is supposed to correct.
          </p>

          <p>
            If the fix has already been deployed to env - QA, avoid assuming the
            old behavior is gone forever. Use Stage or Dev, or any environment
            where the pre-fix behavior still exists, to recreate the original
            bug. This keeps recollection sharp and avoids relying solely on
            ticket text, which is often incomplete. Reproducing the bug again
            builds confidence that the fix is being validated against a known,
            living problem — not just a theoretical description.
          </p>

          <h4>Key actions include:</h4>
          <ul>
            <li>
              Reproduce the original bug in the environment where it was first
              observed.
            </li>
            <li>
              If the fix is already in env - QA, reproduce it in Stage or Dev
              where the old behavior still exists.
            </li>
            <li>
              Capture evidence of the pre-fix failure (screenshot, log, or
              video) to pair with the post-fix result.
            </li>
            <li>
              Keep notes on environment setup differences (Dev vs QA vs Stage)
              to avoid confusion.
            </li>
          </ul>

          <Callout type="warning" title="Why it matters">
            A fresh mental model of the failing path reduces confirmation bias
            and ensures validation is anchored to the actual defect, not an
            incomplete memory.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Reproduce to Refresh Memory"
        headingLevel="h2"
        id="refresh-memory-qacontent"
        qaPairs={[
          {
            question: "Why reproduce the bug before validating the fix?",
            answer:
              "Reproduction rebuilds context and prevents reliance on vague ticket descriptions. It ensures validation is performed against a living issue rather than a theoretical summary.",
          },
          {
            question: "Which environment should be used for reproduction?",
            answer:
              "Prefer the environment where the bug was originally observed. If the fix is already in QA, use Stage or Dev where the pre-fix behavior still exists.",
          },
          {
            question: "What evidence should be collected during reproduction?",
            answer:
              "Screenshots, logs, or short videos of the pre-fix failure, paired later with the post-fix results for side-by-side validation.",
          },
          {
            question: "What risks arise if reproduction is skipped?",
            answer:
              "Confirmation bias may creep in, symptoms may be misunderstood, and intermittent or timing-based issues could be overlooked.",
          },
          {
            question: "How do environment differences affect retesting?",
            answer:
              "Differences in setup (Dev vs QA vs Stage) can hide or exaggerate failures. Documenting them ensures test results are reproducible and defensible.",
          },
        ]}
      />

      <CourseContent
        imageSrc={`images/lms/issue/retest/SRefreshMemory.png`}
        imageAlt="Story about missing the original failure during retest"
        heading="Story: The Missed Failure"
        headingLevel="h2"
        colorClass="purple"
        id="story-refresh-memory"
      >
        <p>
          A bug was reported where session timeouts were not logging users out
          after 30 minutes of inactivity. When retesting, the tester skipped
          re-validating the original failure. They simply logged into evn - QA
          (where the fix was already deployed) and confirmed that sessions were
          ending correctly.
        </p>
        <p>
          In production, however, users reported that if they had an open tab
          with an active WebSocket connection, the session still didn’t expire.
          This nuance had been part of the original failure but was forgotten
          because the tester never replayed the bug in a pre-fix environment.
        </p>

        <Callout type="info" title="Lesson learned">
          Reproducing the failure first ensures testers validate all aspects of
          the bug, not just the surface-level symptom.
        </Callout>
      </CourseContent>
    </>
  );
}

export default memo(RefreshMemory);
