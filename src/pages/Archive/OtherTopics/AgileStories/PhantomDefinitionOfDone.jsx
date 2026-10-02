import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function PhantomDefinitionOfDone() {
  return (
    <>
      <CourseContent
        heading="The Phantom Definition of Done (DoD)"
        id="phantom-definition-of-done"
      >
        <section aria-labelledby="phantom-definition-of-done">
          <h3>The Agile Concept: The Definition of Done (DoD)</h3>
          <p>
            The <strong>Definition of Done (DoD)</strong> is a formal description of the state of the Increment when it meets the quality measures required for the product. It creates transparency by providing everyone with a shared understanding of what completed work means.
          </p>
          <p>
            <strong>What Agile Intended:</strong> The DoD serves as the team's vital <strong>quality gate</strong>. If a feature does not meet every item in the DoD (e.g., code review, unit test coverage, security scan), it cannot be claimed as "Done." Adhering to the DoD defends the core value of <strong>Working Software</strong> over simply rushing to meet a deadline.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/other-topics/agile-stories/CC-PhantomDoD.png`}
        imageAlt="Compromising Quality Standards"
        heading="The Anti-Pattern: Compromising Quality Standards"
        colorClass="purple"
        id="compromising-quality-standards"
      >
        <section aria-labelledby="compromising-quality-standards">
          <h3>The Anti-Pattern: Compromising Quality Standards</h3>
          <p>
            The team's formal Definition of Done explicitly states that all tickets must have <strong>automated unit test coverage</strong> to be considered complete. However, a highly visible, revenue-critical widget feature is delayed because a bug was found just before release.
          </p>
          <p>
            Rakesh (VP) bypasses the Product Owner and sends a directive directly to the Scrum Master, Ben, telling him to "strike the unit tests requirement for this single ticket and ship it now." Ben, afraid of Rakesh's retaliation, complies without consulting the Developers or Srivani (QA Lead).
          </p>
          <p>
            Srivani later discovers the compromise. She realizes that the "quality standards" she fought to uphold are <strong>meaningless</strong> when challenged by management, rendering her role a ceremonial rubber stamp that must yield to political pressure.
          </p>

          <Callout type="warning" title="The Failure and Principles Betrayed">
            This scenario replaces quality with fraud:
            <ul>
              <li>
                <strong>Value Betrayed:</strong> The value of <strong>Working Software</strong> is replaced by a fraudulent claim of completion.
              </li>
              <li>
                <strong>The Goal Lost:</strong> By compromising the DoD, the team loses its most vital quality gate, allowing bad habits and <strong>Technical Debt</strong> to creep into the code base.
              </li>
            </ul>
            Allowing exceptions to the DoD signals to the team that quality is negotiable and secondary to management deadlines, leading to deep cynicism about all stated standards.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Q&A: The Phantom DoD"
        id="phantom-dod-qacontent"
        qaPairs={[
          {
            question: "Why is compromising the DoD for *one* ticket so destructive?",
            answer:
              "It sets a dangerous precedent. It communicates to the entire organization that the DoD is only followed when convenient, effectively making all quality standards optional when under pressure.",
          },
          {
            question: "Who should own and enforce the Definition of Done?",
            answer:
              "The entire Scrum Team (Developers, Scrum Master, and Product Owner) should own the DoD. It is a commitment that management should respect and not unilaterally veto.",
          },
          {
            question: "What is the primary suffering Srivani (QA) experiences?",
            answer:
              "Srivani's role is undermined. She loses professional integrity because the standards she defends are deemed worthless under pressure, reducing her to a ceremonial function.",
          },
          {
            question: "What should Ben (the Scrum Master) have done in response to Rakesh's email?",
            answer:
              "Ben should have protected the team by refusing the order, citing the DoD, and escalating the risk to the Product Owner (Annie). He should have clearly communicated that shipping incomplete work introduces unacceptable risk.",
          },
        ]}
      />
    </>
  );
}

export default memo(PhantomDefinitionOfDone);