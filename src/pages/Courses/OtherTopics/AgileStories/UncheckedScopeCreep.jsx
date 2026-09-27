import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function UncheckedScopeCreep() {
  return (
    <>
      <CourseContent
        heading="The Unchecked Scope Creep"
        id="unchecked-scope-creep"
      >
        <section aria-labelledby="unchecked-scope-creep">
          <h3>The Agile Concept: Sustainable Pace</h3>
          <p>
            Agile emphasizes a predictable, steady rate of progress that can be maintained indefinitely. The sprint commitment is a promise the team makes to itself about what it can realistically accomplish without burning out.
          </p>
          <p>
            <strong>What Agile Intended:</strong> The principle is: <strong>"Agile processes promote sustainable development. The sponsors, developers, and users should be able to maintain a constant pace indefinitely."</strong> This requires the team and the Product Owner (PO) to have the courage to <strong>say no</strong> to unscheduled, in-flight changes that threaten the sprint commitment.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/other-topics/agile-stories/CC-UncheckedScopeCreep.png`}
        imageAlt="Product Owner under a pile of heavy new feature requests during a sprint"
        heading="The Anti-Pattern: The Lie of the Sprint Commitment"
        colorClass="purple"
        id="lie-of-the-sprint-commitment"
      >
        <section aria-labelledby="lie-of-the-sprint-commitment">
          <h3>The Anti-Pattern: The Lie of the Sprint Commitment</h3>
          <p>
             Annie (PO) struggles under constant pressure from the Sales team, who keeps promising <strong>new features to clients as part of closing deals</strong>. Annie is too insecure to push back and challenge the Sales team’s commitments or involve them in the prioritization process.
          </p>
          <p>
            Every week, Annie quietly adds <strong>high-priority, unscheduled tasks</strong> (spill-over from Sales) into the current sprint, forcing the Development Team to constantly work late to meet the original commitment *plus* the new, unanticipated additions.
          </p>
          <p>
            The team is perpetually exhausted, and the development process is characterized by chaos, forced overtime, and a complete lack of predictability.
          </p>

          <Callout type="warning" title="The Failure and Principles Betrayed">
            This scenario destroys predictability and team health:
            <ul>
              <li>
                <strong>Principle Betrayed:</strong> This violates the principle of <strong>Sustainable Pace</strong>. The sprint commitment is turned into a lie.
              </li>
              <li>
                <strong>The Goal Lost:</strong> The team's productivity drops, and they experience <strong>developer burnout</strong> because their capacity is constantly over-committed and their commitments are routinely undermined by external pressure.
              </li>
            </ul>
            The PO must protect the Development Team's focus and capacity. Allowing unchecked scope creep turns the sprint into a variable-scope, variable-time nightmare.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Q&A: Unchecked Scope Creep"
        id="unchecked-scope-creep-qacontent"
        qaPairs={[
          {
            question: "How should a healthy Agile team respond to a new, urgent request during a sprint?",
            answer:
              <>The team must insist that to add a new item, an item of equal or greater effort must be <strong>removed</strong> from the current sprint to maintain the commitment. This is known as 'swapping' or 'out-of-band work management.'</>,
          },
          {
            question: "What is the key responsibility Annie (PO) failed to uphold?",
            answer:
              <>She failed to uphold her responsibility as a <strong>gatekeeper and protector</strong> of the Development Team's sprint commitment. She must have the courage to push back on external stakeholders and insist on the correct process.</>,
          },
          {
            question: "How does this failure impact the team’s estimates and reliability?",
            answer:
              <>The team quickly learns that their estimates and commitments are meaningless, leading them to either stop providing honest estimates or inflate their estimates significantly to create a buffer against unpredictable scope creep.</>,
          },
          {
            question: "What is the difference between welcoming change and accepting scope creep?",
            answer:
              <>Welcoming change means adjusting the long-term plan and future scope based on new learning. Accepting scope creep means <strong>illegitimately changing the committed scope</strong> of the current, in-flight sprint without removing anything.</>,
          },
        ]}
      />
    </>
  );
}

export default memo(UncheckedScopeCreep);