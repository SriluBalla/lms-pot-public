import Callout from "@/components/Course/Callout";
import CourseContent from "@/components/Course/CourseContent";
import PrsnUttar from "@/components/Course/PrsnUttar";
import { memo } from "react";
const BASE = import.meta.env.BASE_URL;

function ActionSteps() {
  return (
    <>
      <CourseContent
        heading="The POT Hierarchy of Steps"
        id="steps-hierarchy"
      >
        <section>
          <p>
            To keep Check Cases "lite" and executable, we distinguish between
            <strong> Navigation</strong> and <strong>Actions</strong>.
          </p>
          <ul>
            <li>
              <strong>Navigation :</strong> Skimmable breadcrumbs to reach
              the test point.
              <br /><em>Example: • Navigate to Settings &gt; Profile =&gt; Page loads.</em>
            </li>
            <li>
              <strong>Actions :</strong> The atomic heart of the test where
              the logic is validated.
              <br /><em>Example: 1. Click button Update =&gt; DB Record persists.</em>
            </li>
          </ul>
        </section>
      </CourseContent>

      <CourseContent
        heading="👣 Action Steps & Expected Results"
        headingLevel="h1"
        colorClass="head-color"
        id="integrated-steps-head"
      > </CourseContent>
      <CourseContent
        id="integrated-steps-head"
      >
        <p>
          In the POT framework, we move away from "to-do lists" and toward
          <strong> Functional Contracts</strong>. Action Steps and Expected Results
          are the heartbeat of a Check Case—they are inseparable. Every action must
          trigger an observable system response. If an action has no result, it is noise.
        </p>
      </CourseContent>

      <CourseContent
        heading="Action Steps"
        imageSrc={`images/lms/checkcase/steps/ActionSteps.png`}
        imageAlt="Steps involved in executing a check case"
        id="check-steps"
      >
        <section>
          <p>
            A clear name defines the identity of a check case, but the <strong> Action Steps </strong>
            define the executable path. These steps act as the definitive guide for anyone—human
            or machine—to execute a check case. Clear, concise steps
            ensure that the product is measured against a consistent yardstick every time.
          </p>

          <h3>Best Practices for Writing Action Steps</h3>
          <ul>
            <li>
              <strong>Keep steps atomic and precise:</strong> describe each
              action exactly as it appears on the screen, using the actual
              labels for buttons, links, or fields.
            </li>
            <li>
              <strong>Avoid vague language:</strong> replace generic instructions
              like "Submit the form" with specific actions: “Click the <strong>button</strong> <strong>Save</strong>.”
            </li>
            <li>
              <strong>Eliminate Tribal Knowledge:</strong> use exact names for
              interface elements so a person who has never seen the page can
              follow the path successfully.
            </li>
            <li>
              <strong>Focus on the "What" and "How":</strong> Describe the
              user's movement through the product logic, not the technical
              implementation.
            </li>
          </ul>

          <Callout type="tip" title="Single Action Focus" compact>
            Each step should represent a single interaction. This makes the
            Check Case easier to debug, easier to automate, and easier for
            the team to follow during a walkthrough.
          </Callout>
        </section>
      </CourseContent>

      <CourseContent
        heading="🚫 Examples of Poor Action Steps"
        id="bad-check-steps"
        colorClass="red"
      >
        <section>
          <p>
            Poorly written action steps lead to inconsistent results and "flaky"
            manual execution. Here are common examples of what to avoid:
          </p>
          <ol>
            <li>
              Check the application numbers area and make sure they are correct.
            </li>
            <li>
              Go to the board and verify the icon rendering.
            </li>
            <li>Test the search bar for special characters.</li>
            <li>
              Try using URLs with spaces.
            </li>
            <li>
              Test the password change feature with old passwords.
            </li>
            <li>
              Remove a user's access and check their group status.
            </li>
            <li>
              Verify that the portal sync job is working.
            </li>
            <li>
              Verify that frequencies are submitted correctly for schedules.
            </li>
            <li>
              Ensure configuration attributes can be added to the system.
            </li>
            <li>
              Filter the departments and look for results.
            </li>
          </ol>
          <p>
            These are <strong>intentions</strong>, not <strong>actions</strong>.
            Without clear, repeatable steps, the "Source of Truth" remains
            trapped in the reporter's head.
          </p>
        </section>
      </CourseContent>

      <CourseContent
        heading="The Foundation of Product Knowledge"
        headingLevel="h3"
        id="foundation-action-steps"
      >
        <p>
          As a <strong>Product Owner in Test</strong>, your action steps are
          the foundation of product mastery. While writing detailed steps may
          seem redundant during active development, they are critical for
          long-term maintenance.
        </p>

        <p>
          In a complex ecosystem with multiple products and moving parts,
          relying on memory is a risk. Detailed steps allow you to pivot
          between different product modules without losing time "re-learning"
          how a feature works.
        </p>

        <p>
          Furthermore, well-written action steps are the <strong>blueprint for
            automation</strong>. An automation engineer should be able to take
          your Check Case and write a Playwright or Selenium script without
          asking a single clarifying question.
        </p>
      </CourseContent>

      <CourseContent
        colorClass="green"
        heading="✅ Recommended Action Steps"
        id="recommended-check-steps"
      >
        <section id="check-steps-guidance">
          <h3>Steps — Make Them Executable</h3>

          <p>
            <strong>
              When documenting a Check Case, provide the exact actions taken
              to reach the verification point.
            </strong>{" "}
            The logic should be simple, linear, and devoid of guesswork.
          </p>

          <p>
            <strong>Standard Formatting:</strong> A Check Case typically
            separates the "Action" from the "Expected Result." This creates a
            clear "Cause and Effect" relationship that is easy to audit.
          </p>

          <h4>Example (Executable Path)</h4>
          <ol>
            <li>
              Go to <em>page</em> <strong>Profile</strong>
            </li>
            <li>
              Type in <em>field</em> <strong>First Name</strong> = <code>"Srilu"</code>.
            </li>
            <li>
              Click <em>button</em> <strong>Save</strong>.
            </li>
            <li>
              Select from <em>ddl</em> <strong>Month</strong> = <em>option</em> <strong>January</strong>
            </li>
            <li>
              From section On/OFF, select <em>radio button</em> <strong>OFF</strong>
            </li>
          </ol>
        </section>

        <section>
          <ul>
            <li>
              <strong>Use Precise Labels:</strong> Refer to UI elements by their
              exact display names (e.g., <strong>button</strong> <strong>Submit Data</strong>).
            </li>
            <li>
              <strong>Identify the Actor:</strong> Specify if the steps must
              be performed by an <code>Admin</code>, <code>Agent</code>, or <code>Guest</code>.
            </li>
            <li>
              <strong>Define the State:</strong> If a step requires the user to
              be in a specific state (e.g., "Logged in with empty cart"),
              state it clearly.
            </li>
            <li>
              <strong>Keep Data Inline:</strong> Small data points (IDs, names)
              should be part of the step; complex data should be linked.
            </li>
          </ul>

          <Callout
            type="tip"
            title="POT Pro Tip"
            compact
            listItems={[
              "🧰 Provide SQL queries in the 'Setup' section so the environment is ready.",
              "🧭 Use Breadcrumbs for navigation (e.g., Settings → Users → Permissions).",
              "⏱️ Avoid 'Wait' steps; instead, use 'Wait until [Element] is visible'.",
            ]}
          />

          <Callout type="note" title="Linear Logic ✅" compact>
            Action steps should follow the "Happy Path" or a specific "Failure Path."
            Avoid "If/Else" logic in your steps; if there are two paths, create
            two Check Cases.
          </Callout>
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Action Steps & Hierarchy FAQ"
        id="qa-action-steps"
        qaPairs={[
          {
            question: "What is the difference between Navigation and Action steps?",
            answer:
              "Navigation steps are skimmable 'setup noise' (bulleted breadcrumbs) used to reach the test point. Action steps are the 'atomic heart' of the test (numbered interactions) where the actual product logic and truth are validated."
          },
          {
            question: "Why should I avoid 'If/Else' logic in my action steps?",
            answer:
              "Check Cases are functional contracts, not exploration logs. A contract must be linear and predictable. If a feature has two different paths (e.g., Guest vs. Registered User), you should create two separate Check Cases."
          },
          {
            question: "What does it mean for a step to be 'Atomic'?",
            answer:
              "An atomic step represents a single interaction—one click, one type, or one selection. This makes the check easier to debug, more precise for automation engineers to script, and eliminates any ambiguity for the executor."
          },
          {
            question: "How do well-written action steps eliminate 'Tribal Knowledge'?",
            answer:
              "By using exact UI labels (e.g., 'Click button Save') instead of generic instructions (e.g., 'Submit the form'), you ensure that anyone—even a person who has never seen the application—can execute the check with 100% accuracy."
          },
          {
            question: "Why do we use the 'Type-First' nomenclature in steps?",
            answer:
              "Leading with the element type (e.g., 'button', 'ddl', 'radio button') identifies the 'What' before the 'Label'. This structure acts as a direct blueprint for automation, identifying the Page Object type immediately."
          }
        ]}
      />

    </>
  );
}

export default memo(ActionSteps);