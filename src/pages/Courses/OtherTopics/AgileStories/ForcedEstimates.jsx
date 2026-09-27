import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function ForcedEstimates() {
  return (
    <>
      <CourseContent
        heading="The Forced Estimates"
        id="forced-estimates"
      >
        <section aria-labelledby="forced-estimates">
          <h3>The Agile Concept: Respect for People and Estimate Integrity</h3>
          <p>
            Agile operates on the principle that the people closest to the work—the Developers—are the best and most accurate source of estimates for that work. Estimates reflect the <strong>team’s professional judgment</strong> of complexity, effort, and uncertainty.
          </p>
          <p>
            <strong>What Agile Intended:</strong> The principles of <strong>Respect</strong> and <strong>Self-Organization</strong> require that estimates are driven by the team, not dictated by external authority or management goals. Estimates are used for planning, not as externally mandated deadlines or targets.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/other-topics/agile-stories/CC-ForcedEstimates.png`}
        imageAlt="VP angrily changing a planning poker estimate on a board to a much lower number"
        heading="The Anti-Pattern: Estimates as Dictated Targets"
        colorClass="purple"
        id="estimates-as-dictated-targets"
      >
        <section aria-labelledby="estimates-as-dictated-targets">
          <h3>The Anti-Pattern: Estimates as Dictated Targets</h3>
          <p>
            Rakesh (VP) reviews the backlog and sees a feature that Jeff's team estimated at <strong>8 story points</strong> (a complex task). He finds this timeline unacceptable for his political promises.
          </p>
          <p>
            He declares, "That's too long; I need to tell the CEO it will be done next sprint." He then sends an email instructing Jeff's manager to ensure the team changes the estimate to <strong>3 points</strong>.
          </p>
          <p>
            The team is forced to adopt the new, unrealistic estimate, knowing they will fail to deliver the expected quality or functionality within the dictated timeframe. Their internal planning and credibility are destroyed.
          </p>

          <Callout type="warning" title="The Failure and Principles Betrayed">
            This scenario destroys the integrity of the planning process:
            <ul>
              <li>
                <strong>Principle Betrayed:</strong> The principle of <strong>Respect for People</strong> and the idea that the people doing the work make the best estimates are utterly dismissed.
              </li>
              <li>
                <strong>The Goal Lost:</strong> Estimates are made <strong>meaningless</strong>. They are converted from a team’s professional assessment into a <strong>management target</strong>, forcing the team into failure and causing massive morale loss.
              </li>
            </ul>
            When management substitutes its desired deadline for the team's professional estimate, the resulting commitment is worthless, and trust is irreversibly damaged.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Q&A: The Forced Estimates"
        id="forced-estimates-qacontent"
        qaPairs={[
          {
            question: "Why does forcing an estimate violate the concept of a self-organizing team?",
            answer:
              <>A self-organizing team controls its process and commitments. Forcing an estimate removes the team's control over its capacity and workload, making it an externally dictated, rather than internally committed, process.</>,
          },
          {
            question: "What is the team's suffering caused by forced estimates?",
            answer:
              <>The team loses all credibility and control over its own work. This leads to deep resentment, and the team will eventually disengage by passively accepting any unrealistic estimate, knowing they are being set up to fail.</>,
          },
          {
            question: "What should the team or Scrum Master do when management forces a low estimate?",
            answer:
              <>The team should acknowledge the new target date but <strong>refuse to change the original estimate</strong> (8 points). They should then transparently communicate the expected trade-offs to the PO and management: 'To hit that deadline, we must remove scope X, Y, and Z, which introduces risk A and B.'</>,
          },
          {
            question: "What is the correct relationship between a Story Point estimate and a deadline?",
            answer:
              <>The estimate informs the deadline (via velocity); the deadline does not dictate the estimate. The estimate is a measure of size; the deadline is a measure of time.</>,
          },
        ]}
      />
    </>
  );
}

export default memo(ForcedEstimates);