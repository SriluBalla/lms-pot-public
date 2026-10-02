import CourseContent from "@components/Course/CourseContent";
import Heading from "@components/Course/Heading";
import Callout from "@components/Course/Callout";
import PrsnUttar from "@components/Course/PrsnUttar";
import { memo } from "react";

function RequirementMyth() {
  return (
    <>
      <Heading
        heading="The Requirement Myth"
        headingLevel="h2"
      />
      <CourseContent
        heading="'Hypothesis' in Theory, 'Carved in Stone' in Reality"
        colorClass="lite-blue-r"
        id="requirement-myth"
        imageSrc="images/lms/pot/mTrap/RequirementMyth.png"
        imagePosition="right"
        imageAlt="Writing test cases against unbuilt code based on static assumptions"
      >
        <p>
          In agile literature and corporate seminars, leadership often states: <i>&quot;A requirement is merely a hypothesis that needs to be explored and validated in the real world.&quot;</i>
        </p>
        <p>
          Yet inside active delivery pipelines, requirements are treated as <b>contractual specifications carved in stone</b>. Engineering leadership and product managers lean on concrete ticket descriptions to track sprint burndown, measure story velocity, and establish paper accountability.
        </p>
        <p>
          When an unpredicted failure emerges in production, the reflexive organizational response is not to investigate the software as an integrated whole, but to audit the paperwork: <i>&quot;Did the developer code what was specified? Did QA test what was written? Why didn't the PM document that edge case?&quot;</i>
        </p>
        <p>
          The fundamental reality is that <b>all requirements are inherently incomplete</b>. Even a comprehensive Product Requirement Document cannot anticipate cross-service latency, state collisions, session race conditions, or database index degradation. Authoring extensive test suites before observing running software documents assumptions rather than verifying reality.
        </p>
      </CourseContent>

      <Callout variant="tip">
        <strong>The Settled Threshold Axiom:</strong> <em>&quot;You cannot weigh a baby before it is born.&quot;</em> Comprehensive testing begins when working software is deployed to a testable environment. Engaging in requirement debates during code churn burns cognitive energy on transient features that will mutate before release.
      </Callout>

      <PrsnUttar
        heading="Requirement Myth"
        id="prsn-requirement-myth"
        qaPairs={[
          {
            question: "If requirements are incomplete by nature, how should engineering teams plan work?",
            answer:
              "Requirements should be treated as functional intents, not legal contracts. Teams must expect that discovering true system behavior happens during implementation and testing. When requirements are treated as living baselines rather than unalterable truths, teams stop blaming the spec and start investigating how the software actually behaves.",
          },
          {
            question: "Why shouldn't a tester get involved during mid-sprint code churn and PR review?",
            answer:
              "Because code is mutating hourly. Writing test cases or logging tickets against unstable pull requests leads to throwaway work on features whose state structures and APIs will change five times before merging. The Product Owner in Test preserves cognitive energy for when software is deployed, integrated, and tangible.",
          },
        ]}
      />
    </>
  );
}

export default memo(RequirementMyth);