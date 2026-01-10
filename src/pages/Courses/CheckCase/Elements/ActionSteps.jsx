import Callout from "@hero/Callout";
import CourseContent from "@hero/CourseContent";
import PrsnUttar from "@hero/PrsnUttar";
import { memo } from "react";

const BASE = import.meta.env.BASE_URL;

function ActionSteps() {
  return (
    <>
      <hr />
      <CourseContent
        heading="👣 Check Case Action Steps"
        headingLevel="h1"
        colorClass="head-color"
        id="check-steps-head"
      ></CourseContent>

      <CourseContent
        imageSrc={`images/lms/check-case/elements/ActionSteps.png`}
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
          As a <strong>Product Owner in Test™</strong>, your action steps are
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

      <CourseContent
        imageSrc={`images/lms/check-case/elements/CheckTemplate.png`}
        imageAlt="Example Check Case template"
        colorClass="yellow"
        heading="📝 Template"
        headingLevel="h1"
        id="check-case-template"
      >
        <section>
          <p>
            Using a consistent template ensures that all Check Cases in your
            library look and feel the same, regardless of who authored them.
          </p>

          <h3>Template Structure</h3>
          <ul>
            <li>
              <strong>Setup:</strong> [URL], [User Role], [Database State]
            </li>
            <li>
              <strong>Step 1:</strong> Navigate to <code>"/path"</code>
            </li>
            <li>
              <strong>Step 2:</strong> Interact with <strong>[Element]</strong>
            </li>
            <li>
              <strong>Step 3:</strong> Input <code>[Data]</code>
            </li>
          </ul>

          <h3>Common Action Patterns</h3>
          <ul>
            <li>
              Type in <strong>field</strong> <strong>[Name]</strong> = <code>[Value]</code>
            </li>
            <li>
              Select <strong>option</strong> <strong>[Value]</strong> from <strong>dropdown</strong> <strong>[Name]</strong>
            </li>
            <li>
              Click <strong>button</strong> <strong>[Name]</strong>
            </li>
            <li>
              Toggle <strong>checkbox</strong> <strong>[Name]</strong> to <code>Checked</code>
            </li>
          </ul>

          <Callout
            type="tip"
            title="Final Check"
            compact
            listItems={[
              "📎 Is every step a single action?",
              "🔗 Are the UI labels 100% accurate to the current build?",
              "🧭 Is the 'Setup' clearly defined so the test is repeatable?",
            ]}
          />
        </section>
      </CourseContent>

      <PrsnUttar
        heading="Check Case Action Steps"
        id="check-steps-qa"
        qaPairs={[
          {
            question: "Why should I avoid 'If/Else' logic in steps?",
            answer:
              "Steps should be deterministic. If a test has branching logic, it becomes difficult to automate and hard to follow. It is better to have two separate, linear Check Cases.",
          },
          {
            question: "How detailed should the navigation steps be?",
            answer:
              "Provide enough detail so a newcomer can follow. Use breadcrumbs like 'Menu > Settings' rather than just saying 'Go to Settings'.",
          },
          {
            question: "What if the UI labels change frequently?",
            answer:
              "As a POT, you are the guardian of the documentation. When labels change, the Check Case must be updated to maintain its status as the 'Source of Truth'.",
          },
          {
            question: "Do Action Steps help with Automation?",
            answer:
              "Absolutely. Clear action steps using exact UI labels allow an Automation Engineer to identify locators and write scripts significantly faster.",
          },
          {
            question: "Should I include 'Wait' steps for loading spinners?",
            answer:
              "Avoid generic 'wait 5 seconds'. Instead, describe the observable state: 'Wait until the loading spinner disappears' or 'Wait until the Save button is enabled'.",
          },
        ]}
      />
    </>
  );
}

export default memo(ActionSteps);