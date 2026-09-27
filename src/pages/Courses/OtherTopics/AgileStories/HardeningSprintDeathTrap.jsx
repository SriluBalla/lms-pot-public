import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function HardeningSprintDeathTrap() {
  return (
    <>
      <CourseContent
        heading="The 'Hardening Sprint' Death Trap"
        id="hardening-sprint-death-trap"
      >
        <section aria-labelledby="hardening-sprint-death-trap">
          <h3>The Agile Concept: Continuous Attention to Quality</h3>
          <p>
            Agile requires quality to be built into the product incrementally and continuously. This is achieved through frequent testing, continuous integration, and adhering to a high-quality <strong>Definition of Done (DoD)</strong> for every small feature.
          </p>
          <p>
            <strong>What Agile Intended:</strong> The goal is to always have "Potentially Shippable" software at the end of every sprint. The principle <strong>"Continuous attention to technical excellence and good design enhances agility"</strong> prevents the build-up of technical debt, making adaptation and changes cheaper and faster in the long run.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        imageSrc={`images/lms/other-topics/agile-stories/CC-HardeningSprint.png`}
        imageAlt="Team fighting a fire in an emergency meeting just before a launch deadline"
        heading="The Anti-Pattern: Deferring Quality"
        colorClass="purple"
        id="deferring-quality"
      >
        <section aria-labelledby="deferring-quality">
          <h3>The Anti-Pattern: Deferring Quality</h3>
          <p>
            The deadline for a new app launch is fixed by Rakesh (VP). He pushes Annie (PO) to accept an optimistic plan that <strong>deliberately defers</strong> all non-feature critical work—security patches, complex data migration scripts, and full end-to-end testing—into a single, two-week "<strong>Hardening Sprint</strong>" scheduled just before the launch date.
          </p>
          <p>
            When the hardening sprint arrives, the QA team is immediately overwhelmed. They find <strong>thousands of integration bugs</strong> because complex pieces of the application, which were developed separately, were never integrated or tested properly until the last moment. The promised two weeks turns into six weeks of catastrophic panic and firefighting, and the launch date is still missed.
          </p>

          <Callout type="warning" title="The Failure and Principles Betrayed">
            This scenario prioritizes short-term speed over long-term stability:
            <ul>
              <li>
                <strong>Principle Betrayed:</strong> The principle <strong>"Continuous attention to technical excellence and good design enhances agility"</strong> is abandoned for short-term output.
              </li>
              <li>
                <strong>The Goal Lost:</strong> The resulting <strong>Technical Debt</strong> is so severe that the team’s development velocity drops to zero during the recovery phase, proving that the rushed effort was ultimately slower.
              </li>
            </ul>
            Deferring essential, non-visible work guarantees failure and burnout, as quality issues are always magnified when discovered late.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Q&A: The Hardening Sprint"
        id="hardening-sprint-qacontent"
        qaPairs={[
          {
            question: "Why is a dedicated 'Hardening Sprint' an Agile anti-pattern?",
            answer:
              "It violates the rule that quality should be continuous. It forces all high-risk, non-feature work (integration, security, bug fixes) to be batched and executed at the very end, ensuring any failure will delay the entire project.",
          },
          {
            question: "What is the relationship between this failure and Technical Debt?",
            answer:
              "Technical Debt is the inevitable result. It is the cost of deferring necessary maintenance. When this debt is addressed late, it requires compound interest—in this case, six weeks of panic instead of two weeks of work.",
          },
          {
            question: "How should the work deferred to the Hardening Sprint have been handled?",
            answer:
              "It should have been built-in and prioritized incrementally. For example, security patches and migration scripts should be integrated into the Definition of Done (DoD) for the related stories throughout the project lifecycle.",
          },
          {
            question: "What is the ultimate suffering experienced by Jeff and her developers?",
            answer:
              "They are forced into constant context-switching between new feature work and catastrophic firefighting, leading directly to reduced code quality, burnout, and a complete loss of predictable pace.",
          },
        ]}
      />
    </>
  );
}

export default memo(HardeningSprintDeathTrap);