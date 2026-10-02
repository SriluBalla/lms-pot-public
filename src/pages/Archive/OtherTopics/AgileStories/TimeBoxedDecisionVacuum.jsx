import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function TimeBoxedDecisionVacuum() {
  return (
    <>
      <CourseContent
        heading="The Time-Boxed Decision Vacuum"
        id="time-boxed-decision-vacuum"
      >
        <section aria-labelledby="time-boxed-decision-vacuum">
          <h3>The Agile Concept: Timeboxes as Guides for Focus</h3>
          <p>
            Timeboxes in Scrum (e.g., Sprint Planning, Sprint Review) are <strong>maximum durations</strong> designed to ensure events are efficient and stay focused on a single goal. However, they are not intended to be artificial deadlines that prevent necessary work from being done.
          </p>
          <p>
            <strong>What Agile Intended:</strong> The goal of Sprint Planning is for the Developers to confidently commit to a Sprint Goal and create a plan (Sprint Backlog) to achieve it. This is supported by the principle of <strong>Simplicity</strong>—"the art of maximizing the amount of work not done." Completing necessary design up front maximizes simplicity and minimizes wasted effort later.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/other-topics/agile-stories/CC-TimeBoxedDecision.png`}
        imageAlt="Scrum Master insisting on a fixed time limit during a critical design discussion"
        heading="The Anti-Pattern: Process Rigidity Over Value"
        colorClass="purple"
        id="process-rigidity-over-value"
      >
        <section aria-labelledby="process-rigidity-over-value">
          <h3>The Anti-Pattern: Process Rigidity Over Value</h3>
          <p>
            During Sprint Planning, the team hits a complex technical dependency that affects the most important item in the backlog. They realize they need approximately <strong>two hours of focused design discussion</strong> to figure out a viable solution.
          </p>
          <p>
            However, Ben (Scrum Master) insists they must strictly <strong>time-box the planning session to one hour</strong>, citing a rigid interpretation of the "Agile rule." The team is forced to postpone the critical design decision, and they start the sprint without a clear, architecturally sound plan for the most complex story.
          </p>
          <p>
            The lack of upfront clarity leads to days of subsequent development time being wasted on implementing <strong>half-baked ideas</strong>, frequent code reversals, and unexpected roadblocks, proving that the rigid one-hour save cost the team days of wasted effort.
          </p>

          <Callout type="warning" title="The Failure and Principles Betrayed">
            This scenario treats the guide as a dictator:
            <ul>
              <li>
                <strong>Principle Betrayed:</strong> The principle of <strong>Simplicity</strong> is ignored. The rule (timebox) was prioritized over the reason (effective planning).
              </li>
              <li>
                <strong>The Goal Lost:</strong> The rigid adherence to a timebox forces the team to waste days of subsequent development time working on incomplete ideas. They chose to waste time later to <strong>'save' time now</strong>.
              </li>
            </ul>
            Agile timeboxes are <strong>guides, not deadlines</strong>. When they prevent the team from completing critical preparatory work, they become an impediment to flow.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Q&A: The Decision Vacuum"
        id="decision-vacuum-qacontent"
        qaPairs={[
          {
            question: "What is the key misinterpretation of timeboxes in this scenario?",
            answer:
              <>The timebox is misinterpreted as a hard, non-negotiable deadline, rather than a maximum duration. The team should have agreed to either extend the planning by an hour or schedule an immediate follow-up design meeting.</>,
          },
          {
            question: "Why is upfront design time essential, even in an iterative approach?",
            answer:
              <>It supports the principle of <strong>Simplicity</strong>. Spending two hours designing upfront can prevent days of rework later. Good design enhances agility; skipping it adds risk and waste.</>,
          },
          {
            question: "What specific suffering is caused by the rigid timebox?",
            answer:
              <>The team suffers from <strong>reduced quality, wasted development days</strong>, and demoralization, as they know they are working on a faulty foundation and will have to backtrack later.</>,
          },
          {
            question: "What should the Scrum Master have done if the team needed more time?",
            answer:
              <>Ben should have asked the team if the complexity was threatening the Sprint Goal. If yes, he should have facilitated a quick discussion to either shorten the scope or agree to a short, immediate design meeting (Timebox Extension) with only the relevant developers.</>,
          },
        ]}
      />
    </>
  );
}

export default memo(TimeBoxedDecisionVacuum);