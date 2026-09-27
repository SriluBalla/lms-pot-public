import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function AbsentStakeholder() {
  return (
    <>
      <CourseContent
        heading="The Absent Stakeholder"
        id="absent-stakeholder"
      >
        <section aria-labelledby="absent-stakeholder">
          <h3>The Agile Concept: Continuous Feedback</h3>
          <p>
            Agile requires continuous and rapid feedback loops to minimize risk and maximize the chances of building the right product. The <strong>Sprint Review</strong> is the formal event where the team gathers critical feedback from stakeholders on the latest working software.
          </p>
          <p>
            <strong>What Agile Intended:</strong> The core value is <strong>Customer Collaboration over Contract Negotiation</strong>. Stakeholders should be engaged as <strong>Agile Partners</strong>—collaborating throughout the sprint—not just appearing at the end as <strong>Gatekeepers</strong> to inspect and reject the final product. Delayed feedback is the most expensive kind of feedback.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/other-topics/agile-stories/CC-AbsentStakeholder.png`}
        imageAlt="A key stakeholder only showing up at the end of a long sprint to reject the feature"
        heading="The Anti-Pattern: The Gatekeeper Mentality"
        colorClass="purple"
        id="gatekeeper-mentality"
      >
        <section aria-labelledby="gatekeeper-mentality">
          <h3>The Anti-Pattern: The Gatekeeper Mentality</h3>
          <p>
            A new compliance feature for the Legal department is being developed. Despite the Agile principle that they must collaborate daily or weekly, the key Legal stakeholder only shows up for the final <strong>Sprint Review, four weeks late</strong> (the feature took two sprints to complete).
          </p>
          <p>
            She instantly rejects the feature, saying, "<strong>This doesn't meet our regulatory standard,</strong>" and forces a total redesign. The issue was a small, easily fixable workflow problem that could have been caught in the first week.
          </p>
          <p>
            Because the key partner was absent, the team's entire effort for four weeks is wasted. This results in the most expensive form of rework possible, severely damaging the team's morale and the credibility of the Agile process.
          </p>

          <Callout type="warning" title="The Failure and Principles Betrayed">
            This scenario demonstrates the high cost of delayed feedback:
            <ul>
              <li>
                <strong>Value Betrayed:</strong> The core value of <strong>Customer Collaboration</strong> is entirely absent.
              </li>
              <li>
                <strong>The Goal Lost:</strong> The critical stakeholder viewed her job as a traditional <strong>Gatekeeper</strong> (inspecting a finished product) instead of an <strong>Agile Partner</strong> (providing continuous guidance). The delay in feedback leads to 100% waste of the team's effort.
              </li>
            </ul>
            Lack of stakeholder engagement turns the Sprint Review into a final exam rather than a progress check, forcing catastrophic, last-minute changes.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Q&A: The Absent Stakeholder"
        id="absent-stakeholder-qacontent"
        qaPairs={[
          {
            question: "What is the primary Agile mechanism for preventing this failure?",
            answer:
              <>The <strong>Sprint Review</strong> and frequent Backlog Refinement sessions. These events force interaction and integration of feedback on the working software every sprint, preventing months of wasted effort.</>,
          },
          {
            question: "Why is feedback 4 weeks late so much more expensive than 1 week late?",
            answer:
              <>The cost of change is exponential over time. If the flaw had been caught in the first week, only a small portion of code would need modification. By week four, the flaw is built into the entire integrated feature, requiring massive rework.</>,
          },
          {
            question: "What is the key role shift required from the Legal Stakeholder?",
            answer:
              <>She needs to shift from a risk-averse <strong>Gatekeeper</strong> role (final sign-off) to a <strong>Collaborative Partner</strong> role (providing regulatory requirements and checking small increments every few days).</>,
          },
          {
            question: "What is the suffering of the Development Team in this scenario?",
            answer:
              <>The team's entire effort is nullified. This results in severe demoralization and a loss of commitment to future sprints, as they feel their work is meaningless if it can be summarily rejected after delivery.</>,
          },
        ]}
      />
    </>
  );
}

export default memo(AbsentStakeholder);