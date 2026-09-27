import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import HeroColumn from "@/components/Course/Columns";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function TerminologyEvolution() {
  return (
    <>
      <CourseContent
        heading="Terminology Evolution: Testing vs. Checking"
        headingLevel="h1"
        id="testing-vs-checking-intro"
      >
        <section
          aria-labelledby="testing-vs-checking-intro"
          data-testid="section--testing-vs-checking-intro"
        >
          <p>
            The confusion between **Testing** and **Checking** is a primary factor contributing to the flawed QA landscape. Using the wrong term for an activity leads to incorrect expectations, tool misuse, and quality decay. The POT role requires precise language to drive meaningful quality conversations.
          </p>
        </section>
      </CourseContent>

      <HeroColumn
        colorClass="blue"
        heading="Testing (Exploration) vs. Checking (Validation)"
        qa={
          <>
            <b>Testing (The Human Activity)</b>
            <p>
              Testing is about understanding **HOW** something works. It is an intellectual, exploratory process performed by humans that extends beyond the requirement scope.
            </p>
            <ul>
              <li><strong>Goal:</strong> Discovery and learning.</li>
              <li><strong>Outcome:</strong> Uncovers dependencies, logic flaws, UI/UX issues, and inconsistencies.</li>
              <li><strong>Scope:</strong> Can extend beyond the defined requirements.</li>
            </ul>
          </>
        }
        pot={
          <>
            <b>Checking (The Pass/Fail Activity)</b>
            <p>
              Checking is about verifying that the application meets a known, expected state. It is a mechanical, Pass/Fail process based on reliable and repeatable steps.
            </p>
            <ul>
              <li><strong>Goal:</strong> Validation and verification.</li>
              <li><strong>Outcome:</strong> Confirms the application's stability and adherence to known requirements.</li>
              <li><strong>Scope:</strong> Strictly confined to predetermined criteria.</li>
            </ul>
          </>
        }
      />

      <CourseContent
        heading="Automated Checking: A Clarification"
        headingLevel="h2"
        id="automated-checking"
      >
        <section aria-labelledby="automated-checking">
          <p>
            Automation is a powerful tool, but it only executes tasks as instructed by a human. Automation cannot perform testing on its own; it can only **check** for the specific state of the system the code was written for.
          </p>
          <p>
            Therefore, all automated processes—Unit Tests, Integration Tests, End-to-End Tests—should be accurately referred to as **Automated Checking**.
          </p>
        </section>

        <Callout type="warning" title="The Automation Blind Spot" compact>
          Organizations that over-rely on Automated Checking, mistaking it for comprehensive Testing, create a blind spot where issues outside of the pre-scripted validation (such as unexpected user flows or emergent property bugs) remain undiscovered.
        </Callout>
      </CourseContent>

      <CourseContent
        heading="The Role of Check Cases (Preview)"
        headingLevel="h2"
        id="check-case-preview"
      >
        <section aria-labelledby="check-case-preview">
          <p>
            Testing is what reveals how a feature works. Once this understanding is achieved, reliable and repeatable steps can be established. These documented steps, which help verify the application's state in a Pass/Fail manner, will be the **Check Cases**.
          </p>
          <p>
            <em>(A dedicated course on the Check Case Philosophy will detail the documentation standards for this crucial component.)</em>
          </p>
        </section>
      </CourseContent>
    </>
  );
}

export default memo(TerminologyEvolution);