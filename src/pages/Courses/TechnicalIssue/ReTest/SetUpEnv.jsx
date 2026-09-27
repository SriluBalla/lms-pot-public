import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function SetUpEnv() {
  return (
    <>
      <hr />

      <CourseContent
  imageSrc={`images/lms/issue/retest/RightEnv.png`}
  imageAlt="Setting up the correct environment before retesting"
  heading="Set Up the Right Environment"
  headingLevel="h1"
  id="retest-right-environment"
>
  <section aria-labelledby="retest-right-environment">
    <p>
      Retesting in the wrong environment is one of the fastest ways to
      invalidate results. Even if the steps are correct and the data is
      precise, testing against the wrong build or configuration can make a
      passing fix look broken — or worse, a broken fix look correct. That’s
      why every retest begins with environment verification.
    </p>

    <p>
      Verification means confirming where the fix is supposed to be available
      (Dev, QA, Stage) and what build or commit it is tied to. Modern systems
      often use feature toggles, configuration flags, canary rollouts, or
      blue/green deployments. These must be documented in the retest notes so
      validation can be reproduced exactly. A forgotten flag or stale cache is
      often the difference between “not fixed” and “works as designed.”
    </p>

    <h4>Key actions include:</h4>
    <ul>
      <li>Ensure the fix is being tested on the correct build or commit hash.</li>
      <li>Confirm the target environment (Dev, QA, Stage).</li>
      <li>Capture environment identifiers such as build number, branch, or deployment ID.</li>
      <li>Record feature toggles and configuration states in the retest notes.</li>
      <li>Check cache/CDN invalidation and rollout flags (canary, blue/green).</li>
      <li>Avoid testing too early — confirm the fix has been deployed before beginning.</li>
      <li>Do not assume Stage and QA have identical configs — always verify.</li>
    </ul>

    <Callout type="danger" title="Wrong environment = false failures">
      Incorrect environment setup is a leading cause of false failures.
      Every invalid “Not Fixed” wastes developer time and erodes trust
      between teams. Environment checks are a guardrail against this waste.
    </Callout>
  </section>
</CourseContent>

<PrsnUttar
  heading="Environment Verification"
  headingLevel="h2"
  id="environment-verification-qacontent"
  qaPairs={[
    {
      question: "Why is environment verification critical?",
      answer:
        "Testing in the wrong environment produces false failures or false passes. Correct setup ensures results are valid and reproducible."
    },
    {
      question: "What identifiers should always be recorded?",
      answer:
        "Build number, commit hash, branch name, deployment ID, and any feature toggle or configuration state tied to the fix."
    },
    {
      question: "What mistakes commonly cause false failures?",
      answer:
        "Testing before the fix is deployed, failing to clear cache/CDN, overlooking rollout flags, or assuming Stage and QA are configured identically."
    },
    {
      question: "How do feature toggles and rollouts affect retesting?",
      answer:
        "Toggles, canary rollouts, and blue/green deployments control availability. Recording their state ensures results match the intended setup."
    },
    {
      question: "How can verification notes help future audits?",
      answer:
        "Documenting environment details creates a reproducible trail for others, proving the retest was run against the intended build and configuration."
    }
  ]}
/>


      <CourseContent
        imageSrc={`images/lms/issue/retest/SRightEnv.png`}
        imageAlt="Story about testing the wrong build"
        heading="Story: Testing the Wrong Build"
        headingLevel="h2"
        colorClass="purple"
        id="story-right-environment"
      >
        <p>
          A critical issue was reported in invoice generation where totals
          occasionally mismatched line items. The developer fixed the
          calculation and merged it under build <strong>2025.09.07-114</strong>.
        </p>
        <p>
          The tester, eager to verify, jumped into env - QA and ran tests against
          build <strong>2025.09.07-109</strong>. The bug still reproduced, so
          the ticket was marked <strong>Not Fixed</strong> and sent back to
          development. Developers spent half a day re-checking code that was
          already corrected.
        </p>
        <p>
          Only later did the release engineer point out that env - QA had not yet been
          updated to the correct build. The fix had been sitting in Stage all
          along. The confusion led to wasted hours, unnecessary tension, and a
          delay in release.
        </p>

        <Callout type="info" title="Lesson learned">
          Always confirm the exact build/commit and environment before
          retesting. A mismatch turns good fixes into false negatives.
        </Callout>
      </CourseContent>
    </>
  );
}

export default memo(SetUpEnv);
